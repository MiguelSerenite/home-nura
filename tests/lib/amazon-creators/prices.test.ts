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
  { availability: { type: 'IN_STOCK', minOrderQuantity: 2 } },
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
    const values = new Map<string, { value: unknown; expires: number }>()
    cache.get.mockReset().mockImplementation(async (key: string) => {
      const row = values.get(key)
      return row && row.expires > Date.now() ? row.value : undefined
    })
    cache.set.mockReset().mockImplementation(async (key: string, value: unknown, { ttl }: { ttl: number }) => {
      values.set(key, { value, expires: Date.now() + ttl * 1000 })
    })
    vi.stubEnv('AMAZON_CREATORS_CREDENTIAL_ID', 'fixture-id')
    vi.stubEnv('AMAZON_CREATORS_CREDENTIAL_SECRET', 'fixture-secret')
    vi.stubEnv('AMAZON_CREATORS_CREDENTIAL_VERSION', '3.2')
  })
  afterEach(() => {
    vi.restoreAllMocks()
    vi.unstubAllEnvs()
    vi.unstubAllGlobals()
    vi.useRealTimers()
  })

  it('selects FR and IT for request-time handling even when build credentials are absent', async () => {
    vi.stubEnv('AMAZON_CREATORS_CREDENTIAL_SECRET', '')
    const request = vi.fn()
    vi.stubGlobal('fetch', request)
    const log = vi.spyOn(console, 'info').mockImplementation(() => {})
    const { christmasPriceMarket, christmasAmazonPrices } = await import('@/lib/amazon-creators/client')
    expect(christmasPriceMarket('fr')).toBe('fr')
    expect(christmasPriceMarket('it')).toBe('it')
    expect(christmasPriceMarket('es')).toBeNull()
    expect(christmasPriceMarket('en')).toBeNull()
    expect(await christmasAmazonPrices('fr', [FR_LINK])).toEqual({})
    expect(await christmasAmazonPrices('it', [IT_LINK])).toEqual({})
    expect(log.mock.calls).toEqual([['[amazon-creators] configuration', 'absent']])
    expect(request).not.toHaveBeenCalled()
    expect(cache.get).not.toHaveBeenCalled()
  })

  it('reports an invalid credential version without logging its value', async () => {
    vi.stubEnv('AMAZON_CREATORS_CREDENTIAL_VERSION', 'invalid-fixture')
    const request = vi.fn()
    vi.stubGlobal('fetch', request)
    const log = vi.spyOn(console, 'info').mockImplementation(() => {})
    const { christmasAmazonPrices } = await import('@/lib/amazon-creators/client')
    expect(await christmasAmazonPrices('fr', [FR_LINK])).toEqual({})
    expect(log.mock.calls).toEqual([['[amazon-creators] configuration', 'invalid_version']])
    expect(request).not.toHaveBeenCalled()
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
    expect(cache.set).toHaveBeenCalledWith('asin:it:homenurait-21:B000000000', first.B000000000, { ttl: 3600 })
  })

  it('diagnoses a failed token request without reading the raw error body', async () => {
    const response = new Response('private-fixture', { status: 401 })
    const body = vi.spyOn(response, 'json')
    vi.stubGlobal('fetch', vi.fn(async () => response))
    const log = vi.spyOn(console, 'info').mockImplementation(() => {})
    const { christmasAmazonPrices } = await import('@/lib/amazon-creators/client')
    expect(await christmasAmazonPrices('fr', [FR_LINK])).toEqual({})
    expect(log.mock.calls).toEqual([
      ['[amazon-creators] configuration', 'configured'],
      ['[amazon-creators] token HTTP', 401],
    ])
    expect(body).not.toHaveBeenCalled()
    expect(cache.set).toHaveBeenCalledWith(`miss:fr:homenuraen05-21:${ASIN}`, true, { ttl: 60 })
  })

  it('logs only HTTP codes for GetItems and keeps prices hidden on rejection', async () => {
    const response = new Response('private-fixture', { status: 403 })
    const body = vi.spyOn(response, 'json')
    vi.stubGlobal('fetch', vi.fn()
      .mockResolvedValueOnce(Response.json({ access_token: 'fixture-token', expires_in: 3600 }))
      .mockResolvedValueOnce(response))
    const log = vi.spyOn(console, 'info').mockImplementation(() => {})
    const { christmasAmazonPrices } = await import('@/lib/amazon-creators/client')
    expect(await christmasAmazonPrices('fr', [FR_LINK])).toEqual({})
    expect(log.mock.calls).toEqual([
      ['[amazon-creators] configuration', 'configured'],
      ['[amazon-creators] token HTTP', 200],
      [expect.stringMatching(/^\[amazon-creators\] getItems market=fr hour=\S+ calls=1 http200=0 http429=0 status=403$/)],
    ])
    expect(body).not.toHaveBeenCalled()
    expect(cache.set).toHaveBeenCalledWith(`miss:fr:homenuraen05-21:${ASIN}`, true, { ttl: 60 })
  })

  it('shares offers across pages and skips the rest of the batch on 429', async () => {
    vi.useFakeTimers()
    vi.setSystemTime(new Date(NOW))
    const initial = Date.now()
    const warmOffer = { href: FR_LINK, amount: 149.23, displayAmount: '149,23 €', checkedAt: NOW }
    await cache.set(`asin:fr:homenuraen05-21:${ASIN}`, warmOffer, { ttl: 3600 })
    const fetchAmazon = vi.fn(async (_url: string, init?: RequestInit) => {
      const body = JSON.parse(String(init?.body))
      if (body.grant_type) return Response.json({ access_token: 'fixture-token', expires_in: 3600 })
      if (body.marketplace === 'www.amazon.it') return Response.json({ itemsResult: { items: [item(ASIN, IT_LINK)] } })
      return new Response('private-fixture', { status: 429 })
    })
    vi.stubGlobal('fetch', fetchAmazon)
    const log = vi.spyOn(console, 'info').mockImplementation(() => {})
    const { christmasAmazonPrices } = await import('@/lib/amazon-creators/client')
    const links = Array.from({ length: 11 }, (_, i) => FR_LINK.replace(ASIN, `B${String(i).padStart(9, '0')}`))
    expect(await christmasAmazonPrices('fr', [FR_LINK, ...links])).toEqual({ [ASIN]: warmOffer })
    expect(fetchAmazon).toHaveBeenCalledTimes(2)
    expect(log).toHaveBeenCalledWith('[amazon-creators] getItems market=fr hour=2026-12-07T10:00Z calls=1 http200=0 http429=1 status=429')
    expect(await christmasAmazonPrices('fr', [FR_LINK, links[0]])).toEqual({ [ASIN]: warmOffer })
    expect(fetchAmazon).toHaveBeenCalledTimes(2)

    const italian = christmasAmazonPrices('it', [IT_LINK])
    await vi.advanceTimersByTimeAsync(1050)
    expect(await italian).toHaveProperty(ASIN)
    expect(fetchAmazon).toHaveBeenCalledTimes(3)

    vi.setSystemTime(initial + 5 * 60 * 1000)
    // A cold runtime instance honors the previous five-minute regional state.
    vi.resetModules()
    const coldRuntime = await import('@/lib/amazon-creators/client')
    expect(await coldRuntime.christmasAmazonPrices('fr', [FR_LINK, links[1]])).toEqual({ [ASIN]: warmOffer })
    expect(cache.set).toHaveBeenCalledWith('quota:fr', { delay: 600_000, until: initial + 900_000 }, { ttl: 4200 })
    expect(fetchAmazon).toHaveBeenCalledTimes(5)
    vi.setSystemTime(initial + 14 * 60 * 1000)
    expect(await coldRuntime.christmasAmazonPrices('fr', [FR_LINK, links[2]])).toEqual({ [ASIN]: warmOffer })
    expect(fetchAmazon).toHaveBeenCalledTimes(5)
    vi.setSystemTime(initial + 3600 * 1000)
    expect(await coldRuntime.christmasAmazonPrices('fr', [FR_LINK])).toEqual({})
  })

  it('honors a longer Retry-After and rate-limit codes returned with HTTP 200', async () => {
    vi.useFakeTimers()
    vi.setSystemTime(new Date(NOW))
    const initial = Date.now()
    const fetchAmazon = vi.fn()
      .mockResolvedValueOnce(Response.json({ access_token: 'fixture-token', expires_in: 3600 }))
      .mockResolvedValueOnce(new Response('private-fixture', { status: 503, headers: { 'Retry-After': '480' } }))
      .mockResolvedValueOnce(Response.json({ errors: [{ code: 'TooManyRequests', message: 'private-fixture' }] }))
    vi.stubGlobal('fetch', fetchAmazon)
    const { christmasAmazonPrices } = await import('@/lib/amazon-creators/client')
    expect(await christmasAmazonPrices('fr', [FR_LINK])).toEqual({})
    expect(cache.set).toHaveBeenCalledWith('quota:fr', { delay: 300_000, until: initial + 480_000 }, { ttl: 4080 })
    vi.setSystemTime(initial + 479_999)
    expect(await christmasAmazonPrices('fr', [FR_LINK])).toEqual({})
    expect(fetchAmazon).toHaveBeenCalledTimes(2)
    vi.setSystemTime(initial + 480_000)
    expect(await christmasAmazonPrices('fr', [FR_LINK])).toEqual({})
    expect(cache.set).toHaveBeenCalledWith('quota:fr', { delay: 600_000, until: initial + 1_080_000 }, { ttl: 4200 })
    expect(fetchAmazon).toHaveBeenCalledTimes(3)
  })
})

it('accepts GBP only for an API link with the UK tracking tag and UK marketplace', () => {
  const ukLink = `https://www.amazon.co.uk/dp/${ASIN}?tag=homenurauk-21`
  const pounds = { ...OFFER, price: { money: { ...OFFER.price.money, currency: 'GBP', displayAmount: '£149.23' } } }
  const parse = (link: string, listing: typeof OFFER) =>
    parseAmazonPrices({ itemsResult: { items: [item(ASIN, link, [listing])] } }, 'en', [ASIN], NOW)
  expect(parse(ukLink, pounds)[ASIN]).toMatchObject({ href: ukLink, displayAmount: '£149.23', checkedAt: NOW })
  expect(parse(ukLink, OFFER)).toEqual({})
  expect(parse(ukLink.replace('homenurauk-21', 'other-21'), pounds)).toEqual({})
  expect(parse(ukLink.replace('amazon.co.uk', 'amazon.fr'), pounds)).toEqual({})
})
