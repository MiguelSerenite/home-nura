import { beforeEach, expect, it, vi } from 'vitest'
import { editorialAmazonOffer, editorialAmazonOffers } from '@/lib/amazon-creators/editorial'
import { britishComparison } from '@/lib/blog/comparison-choices'
import { EDITORIAL_PRICE_PATHS } from '@/lib/amazon-creators/editorial-cohort'

const { connection, prices } = vi.hoisted(() => ({ connection: vi.fn(), prices: vi.fn() }))
vi.mock('next/server', () => ({ connection }))
vi.mock('@/lib/amazon-creators/client', () => ({
  christmasAmazonPrices: prices,
  christmasPriceMarket: (lang: string) => lang === 'fr' || lang === 'it' ? lang : null,
}))

const PATH = '/fr/blog/sonnette-video-sans-abonnement'
const NAME = 'Eufy Video Doorbell E340'
const SEARCH = 'https://www.amazon.fr/s?k=Eufy+Video+Doorbell+E340&tag=homenuraen05-21'
const DETAIL = 'https://www.amazon.fr/eufy/dp/B0CF8RPX5M?tag=homenuraen05-21&linkCode=ogi'
const OFFER = { href: DETAIL, checkedAt: '2026-12-07T10:00:00Z', title: 'Eufy sonnette E340', amount: 99, displayAmount: '99 €' }

beforeEach(() => {
  prices.mockReset()
  connection.mockClear()
})

it('only enables request-time reads for the explicit pages, including two buying guides', async () => {
  expect(new Set(EDITORIAL_PRICE_PATHS).size).toBe(21)
  expect(EDITORIAL_PRICE_PATHS.filter((path) => path.includes('/guides/'))).toHaveLength(2)
  await editorialAmazonOffers('/en/blog/sonnette-video-sans-abonnement', 'en', [{ name: NAME, url: SEARCH }])
  await editorialAmazonOffers('/fr/blog/unrelated', 'fr', [{ name: NAME, url: SEARCH }])
  expect(connection).not.toHaveBeenCalled()
  expect(prices).not.toHaveBeenCalled()
})

it('replaces search only with the verified link for the same model', async () => {
  prices.mockResolvedValue({ B0CF8RPX5M: OFFER })
  const result = await editorialAmazonOffers(PATH, 'fr', [{ name: NAME, url: SEARCH }])
  expect(connection).toHaveBeenCalledOnce()
  expect(prices).toHaveBeenCalledWith('fr', [expect.stringContaining('/dp/B0CF8RPX5M?tag=homenuraen05-21')])
  expect(editorialAmazonOffer(result, NAME, SEARCH)).toMatchObject({ href: DETAIL, asin: 'B0CF8RPX5M', market: 'fr', checkedAt: OFFER.checkedAt })
})

it.each([
  { ...OFFER, title: 'Eufy sonnette E340 Bundle' },
  { ...OFFER, title: 'Eufy sonnette E330' },
  { ...OFFER, href: DETAIL.replace('amazon.fr', 'amazon.it') },
  { ...OFFER, href: DETAIL.replace('homenuraen05-21', 'other-21') },
])('leaves the search intact when the store, tag or exact variant cannot be confirmed (%j)', async (unconfirmed) => {
  prices.mockResolvedValue({ B0CF8RPX5M: unconfirmed })
  const result = await editorialAmazonOffers(PATH, 'fr', [{ name: NAME, url: SEARCH }])
  expect(editorialAmazonOffer(result, NAME, SEARCH)).toBeUndefined()
})

it('accepts the exact Aqara G4 in the French store and rejects a different generation', async () => {
  const name = 'Aqara Video Doorbell G4'
  const href = DETAIL.replace('B0CF8RPX5M', 'B0BPHTL7MG')
  const model = { name, url: SEARCH }
  prices.mockResolvedValueOnce({ B0BPHTL7MG: { ...OFFER, href, title: 'Aqara G410 avec carillon' } })
  expect(editorialAmazonOffer(await editorialAmazonOffers(PATH, 'fr', [model]), name, SEARCH)).toBeUndefined()
  prices.mockResolvedValueOnce({ B0BPHTL7MG: { ...OFFER, href, title: 'Aqara Sonnette Vidéo G4 avec Carillon' } })
  expect(editorialAmazonOffer(await editorialAmazonOffers(PATH, 'fr', [model]), name, SEARCH)?.asin).toBe('B0BPHTL7MG')
})

it('preserves the Reolink distinction between the battery doorbell and a bundle or wired variant', async () => {
  const name = 'Reolink Battery Doorbell'
  const href = DETAIL.replace('B0CF8RPX5M', 'B0CYGVPLLT')
  const model = { name, url: SEARCH }
  for (const title of ['Reolink Video Doorbell WiFi, filaire', 'Reolink Battery Doorbell + Home Hub']) {
    prices.mockResolvedValueOnce({ B0CYGVPLLT: { ...OFFER, href, title } })
    expect(editorialAmazonOffer(await editorialAmazonOffers(PATH, 'fr', [model]), name, SEARCH)).toBeUndefined()
  }
  prices.mockResolvedValueOnce({ B0CYGVPLLT: { ...OFFER, href, title: 'Reolink Caméra Sonnette 2K sans Fil avec Batterie' } })
  expect(editorialAmazonOffer(await editorialAmazonOffers(PATH, 'fr', [model]), name, SEARCH)?.href).toBe(href)
})

it('uses a named UK variant and an eligible link only inside the UK cohort', async () => {
  const name = 'Ninja Foodi FlexDrawer 10.4L Dual Zone'
  const original = 'https://www.amazon.fr/dp/B0CFL49C1J?tag=homenuraen05-21'
  const model = { name, url: original }
  const offer = { ...OFFER, href: 'https://www.amazon.co.uk/dp/B0C9JD2B4D?tag=homenurauk-21', displayAmount: '£99' }
  const guide = '/en/guides/airfryers'
  for (const title of ['Ninja AF500EU', 'Liners compatible with Ninja AF500UK', undefined]) {
    prices.mockResolvedValueOnce({ B0C9JD2B4D: { ...offer, title } })
    expect(editorialAmazonOffer(await editorialAmazonOffers(guide, 'en', [model]), name, original)).toBeUndefined()
  }
  prices.mockResolvedValueOnce({ B0C9JD2B4D: { ...offer, title: 'Ninja Foodi FlexDrawer AF500UK' } })
  expect(editorialAmazonOffer(await editorialAmazonOffers(guide, 'en', [model]), name, original)).toMatchObject({
    href: offer.href, market: 'en', ukModel: 'Ninja AF500UK', displayAmount: '£99',
  })
  expect(prices).toHaveBeenLastCalledWith('en', [offer.href])
  expect((await editorialAmazonOffers('/en/blog/other', 'en', [model])).size).toBe(0)
})

it.each([
  ['Ninja AF400UK', 'B09BZR9JFG'],
  ['Ninja AF500UK', 'B0C9JD2B4D'],
])('only shows a verified UK price for the exact %s in the comparison', async (name, asin) => {
  const slug = 'ninja-vs-philips-quel-choisir'
  const pick = britishComparison(slug)!.picks.find(p => p.model === name)!
  const url = pick.url!
  const lookup = async () => editorialAmazonOffer(
    await editorialAmazonOffers('/en/blog/' + slug, 'en', [{ name, url }]), name, url,
  )
  expect(url).toContain('/dp/' + asin)
  for (const title of [name.replace('UK', 'EU'), 'Liners for ' + name]) {
    prices.mockResolvedValueOnce({ [asin]: { ...OFFER, title, href: url } })
    expect(await lookup()).toBeUndefined()
  }
  prices.mockResolvedValueOnce({ [asin]: { ...OFFER, title: name, href: url, displayAmount: '£99' } })
  expect(await lookup()).toMatchObject({ asin, ukModel: name, href: url, displayAmount: '£99' })
})
