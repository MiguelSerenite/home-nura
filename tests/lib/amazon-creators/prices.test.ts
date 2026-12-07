import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { amazonPriceAsin, freshAmazonPrices, parseAmazonPrices, PRICE_MAX_AGE_SECONDS } from '@/lib/amazon-creators/price'

const cache = vi.hoisted(() => ({ get: vi.fn(), set: vi.fn() }))
vi.mock('@vercel/functions', () => ({ getCache: () => cache }))

const NOW = '2026-12-07T10:00:00.000Z'
const ASIN = 'B09N3VQBMX'
const FR_LINK = `https://www.amazon.fr/dp/${ASIN}?tag=homenuraen05-21`
const IT_LINK = `https://www.amazon.it/dp/${ASIN}?tag=homenurait-21`
const OFFER = {
  isBuyBoxWinner: true,
  condition: { value: 'New' },
  availability: { type: 'IN_STOCK' },
  price: { money: { amount: 149.23, currency: 'EUR', displayAmount: '149,23 €' } },
}
function item(asin: string, href: string, listings = [OFFER]) {
  return { asin, detailPageURL: href, offersV2: { listings } }
}

it('takes only an exact direct product link in the right market with the Home Nura tag', () => {
  expect(amazonPriceAsin(IT_LINK, 'it')).toBe(ASIN)
  expect(amazonPriceAsin(FR_LINK, 'it')).toBeUndefined()
  expect(amazonPriceAsin('https://www.amazon.fr/s?k=OL750EU&tag=homenuraen05-21', 'fr')).toBeUndefined()
  expect(amazonPriceAsin(FR_LINK.replace('homenuraen05-21', 'another-21'), 'fr')).toBeUndefined()
})

it('validates the exact ASIN, uses the API-formatted amount and retains every API link parameter', () => {
  const detail = `https://www.amazon.it/Ninja/dp/${ASIN}?tag=homenurait-21&linkCode=ogi&th=1&psc=1&language=it_IT`
  const titled = { ...item(ASIN, detail), itemInfo: { title: { displayValue: 'Ninja OL750EU' } } }
  const response = { itemsResult: { items: [item('B000000000', detail), titled] } }
  expect(parseAmazonPrices(response, 'it', [ASIN], NOW)).toEqual({
    [ASIN]: { displayAmount: '149,23 €', amount: 149.23, title: 'Ninja OL750EU', href: detail, checkedAt: NOW },
  })
})

it.each([
  { violatesMAP: true },
  { isBuyBoxWinner: false },
  { type: 'SUBSCRIBEAND_SAVE' },
  { dealDetails: { accessType: 'PRIME_EXCLUSIVE' } },
  { availability: { type: 'OUTOFSTOCK' } },
  { condition: { value: 'Used' } },
  { price: { money: { amount: 149.23, currency: 'USD', displayAmount: '$149.23' } } },
])('never shows an ineligible offer (%j)', (override) => {
  const result = { itemsResult: { items: [item(ASIN, FR_LINK, [{ ...OFFER, ...override }])] } }
  expect(parseAmazonPrices(result, 'fr', [ASIN], NOW)).toEqual({})
})

it('rejects expired, malformed and future timestamps even if a cache returns them', () => {
  const aPrice = { href: FR_LINK, displayAmount: '149,23 €', amount: 149.23, checkedAt: NOW }
  expect(freshAmazonPrices({ [ASIN]: aPrice }, Date.parse(NOW) + PRICE_MAX_AGE_SECONDS * 1000)).toEqual({})
  expect(freshAmazonPrices({ [ASIN]: aPrice }, Date.parse(NOW) - 1)).toEqual({})
  expect(freshAmazonPrices({ [ASIN]: { ...aPrice, checkedAt: 'bad' } }, Date.parse(NOW))).toEqual({})
})

describe('Creators API prices for Christmas', () => {
  beforeEach(() => {
    vi.resetModules()
    cache.get.mockReset().mockResolvedValue(undefined)
    cache.set.mockReset().mockResolvedValue(undefined)
    vi.stubEnv('AMAZON_CREATORS_CREDENTIAL_ID', 'fixture-id')
    vi.stubEnv('AMAZON_CREATORS_CREDENTIAL_SECRET', 'fixture-secret')
    vi.stubEnv('AMAZON_CREATORS_CREDENTIAL_VERSION', '3.2')
  })
  afterEach(() => {
    vi.unstubAllEnvs()
    vi.unstubAllGlobals()
    vi.useRealTimers()
  })

  it('is inactive with an incomplete configuration or outside France and Italy', async () => {
    vi.stubEnv('AMAZON_CREATORS_CREDENTIAL_SECRET', '')
    const request = vi.fn()
    vi.stubGlobal('fetch', request)
    const { christmasPriceMarket, christmasAmazonPrices } = await import('@/lib/amazon-creators/client')
    expect(christmasPriceMarket('fr')).toBeNull()
    expect(christmasPriceMarket('es')).toBeNull()
    expect(await christmasAmazonPrices('fr', [FR_LINK])).toEqual({})
    expect(request).not.toHaveBeenCalled()
    expect(cache.get).not.toHaveBeenCalled()
  })

  it('uses the European token endpoint, the local tag, batches ten ASINs, and coalesces equal lookups', async () => {
    vi.useFakeTimers()
    vi.setSystemTime(new Date(NOW))
    const request = vi.fn(async (_url: string, init?: RequestInit) => {
      const payload = JSON.parse(String(init?.body))
      if (payload.grant_type) return Response.json({ access_token: 'fixture-token', expires_in: 3600 })
      return Response.json({ itemsResult: { items: payload.itemIds.map((id: string) =>
        item(id, `https://www.amazon.it/dp/${id}?tag=homenurait-21&linkCode=ogi`),
      ) } })
    })
    vi.stubGlobal('fetch', request)
    const { christmasPriceMarket, christmasAmazonPrices } = await import('@/lib/amazon-creators/client')
    expect(christmasPriceMarket('it')).toBe('it')
    expect(christmasPriceMarket('us')).toBeNull()
    const links = Array.from({ length: 11 }, (_, i) => IT_LINK.replace(ASIN, `B${String(i).padStart(9, '0')}`))
    const both = Promise.all([christmasAmazonPrices('it', links), christmasAmazonPrices('it', [...links].reverse())])
    await vi.advanceTimersByTimeAsync(2300)
    const [first, second] = await both
    expect(Object.keys(first)).toHaveLength(11)
    expect(second).toEqual(first)
    expect(request.mock.calls[0][0]).toBe('https://api.amazon.co.uk/auth/o2/token')
    expect(request.mock.calls.slice(1).map(([, init]) => JSON.parse(String(init?.body)).itemIds.length)).toEqual([10, 1])
    expect(JSON.parse(String(request.mock.calls[1][1]?.body))).toMatchObject({ marketplace: 'www.amazon.it', partnerTag: 'homenurait-21' })
    expect(request.mock.calls[1][1]?.headers).toMatchObject({ 'x-marketplace': 'www.amazon.it' })
    expect(cache.set).toHaveBeenCalledWith(expect.stringContaining('it:homenurait-21'), first, { ttl: PRICE_MAX_AGE_SECONDS })
  })

  it('keeps prices hidden after API rejection and caps repeated requests during outages', async () => {
    vi.stubGlobal('fetch', vi.fn(async () => new Response(null, { status: 429 })))
    const { christmasAmazonPrices } = await import('@/lib/amazon-creators/client')
    expect(await christmasAmazonPrices('fr', [FR_LINK])).toEqual({})
    expect(cache.set).toHaveBeenCalledWith(expect.stringContaining('fr:homenuraen05-21'), {}, { ttl: 60 })
  })
})
