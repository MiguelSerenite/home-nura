import { beforeEach, expect, it, vi } from 'vitest'
import { editorialAmazonOffer, editorialAmazonOffers } from '@/lib/amazon-creators/editorial'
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

it('only enables request-time reads for the twenty explicit pages, including two buying guides', async () => {
  expect(new Set(EDITORIAL_PRICE_PATHS).size).toBe(20)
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
