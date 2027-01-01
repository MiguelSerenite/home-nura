import { afterEach, expect, it, vi } from 'vitest'
import { brandFeedPrices } from '@/lib/merchant-offers/ecovacs-feed'
import { EMMA_MATTRESSES } from '@/lib/merchant-offers/emma-it'

const path = EMMA_MATTRESSES[0].path
const recent = '2027-01-01 08:07:48'
const oldFile = 'Wed, 30 Dec 2026 13:11:00 GMT'

afterEach(() => {
  vi.useRealTimers()
  vi.unstubAllEnvs()
  vi.unstubAllGlobals()
  vi.restoreAllMocks()
})

function emmaPrices(modified: string, imported = recent, updated = '') {
  vi.useFakeTimers()
  vi.setSystemTime(new Date('2027-01-01T09:04:33Z'))
  vi.stubEnv('AWIN_DATAFEED_KEY', 'example')
  vi.spyOn(console, 'info').mockImplementation(() => {})
  const list = 'Advertiser ID,Feed ID,Last Imported\n21198,117336,' + imported
  const csv = 'merchant_deep_link,search_price,currency,in_stock,last_updated\n' +
    'https://www.emma-materasso.it' + path + ',199.99,EUR,1,' + updated
  vi.stubGlobal('fetch', vi.fn()
    .mockResolvedValueOnce(new Response(list))
    .mockResolvedValueOnce(new Response(csv, { headers: { 'Last-Modified': modified } })))
  return brandFeedPrices('21198')
}

it('does not refresh an old Emma file through a new directory import', async () => {
  expect(await emmaPrices(oldFile)).toEqual({})
})

it('rejects a file aged exactly 24h even with a more recent row', async () => {
  expect(await emmaPrices('Thu, 31 Dec 2026 09:04:33 GMT', recent, recent)).toEqual({})
})

it('keeps the oldest evidence even when all dates are fresh', async () => {
  expect(await emmaPrices('Fri, 01 Jan 2027 02:00:00 GMT', recent, recent)).toEqual({
    [path]: { amount: 199.99, checkedAt: '2027-01-01T02:00:00.000Z' },
  })
})

it('does not allow a newer file and row to mask an expired import', async () => {
  expect(await emmaPrices('Fri, 01 Jan 2027 02:00:00 GMT', '2026-12-30 13:11:00', recent)).toEqual({})
})

it('rejects future-dated rows even if the file is fresh', async () => {
  expect(await emmaPrices('Fri, 01 Jan 2027 02:00:00 GMT', recent, '2027-01-02 01:00:00')).toEqual({})
})
