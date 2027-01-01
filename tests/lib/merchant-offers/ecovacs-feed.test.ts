import { expect, it } from 'vitest'
import { parseEcovacsPrices } from '@/lib/merchant-offers/ecovacs-feed'
import { eligibleMerchantEpc, expectedEpc } from '@/lib/merchant-offers/priority'

const path = '/fr/shop/winbot-window-cleaning-robot/winbot-mini'
const url = 'https://www.ecovacs.com' + path
const now = Date.parse('2026-12-08T09:00:00Z')
const header = 'merchant_deep_link,search_price,currency,in_stock,last_updated'

it('only publishes dated in-stock EUR prices for the exact official French product', () => {
  const dated = '2026-12-08T08:30:00Z'
  expect(parseEcovacsPrices([header, [url, '129.99', 'EUR', '1', dated].join(',')].join('\n'), now))
    .toEqual({ [path]: { amount: 129.99, checkedAt: '2026-12-08T08:30:00.000Z' } })
  expect(parseEcovacsPrices([header,
    [url, '129.99', 'EUR', '0', dated].join(','),
    [url, '129.99', 'GBP', '1', dated].join(','),
    [url, '129.99', 'EUR', '1', '2026-12-01T10:00:00Z'].join(','),
    [url + '-pro', '129.99', 'EUR', '1', dated].join(','),
  ].join('\n'), now)).toEqual({})
})

it('uses measured 30-day EPC first, then network EPC, and expires priority at 24 hours', () => {
  const date = '2026-12-08T08:30:00Z'
  expect(eligibleMerchantEpc('131716', date, now)).toBe(0)
  expect(eligibleMerchantEpc('103269', date, now)).toBeGreaterThan(expectedEpc('amazon', now))
  expect(eligibleMerchantEpc('103269', date, Date.parse(date) + 86400000)).toBe(0)
  expect(eligibleMerchantEpc('131716', undefined, now)).toBe(0)
  expect(eligibleMerchantEpc('unknown', date, now)).toBe(0)
  expect(expectedEpc('131716', now, [{ programme: '131716', through: date, clicks: 20, approvedEur: 1 }])).toBe(0.05)
})

it('uses the exact feed import time for undated products and respects older explicit product timestamps', () => {
  const csv = (date: string) => [header, [url, '129.99', 'EUR', '1', date].join(',')].join('\n')
  expect(parseEcovacsPrices(csv(''), now, '2026-12-07 10:01:16')).toEqual({
    [path]: { amount: 129.99, checkedAt: '2026-12-07T10:01:16.000Z' },
  })
  expect(parseEcovacsPrices(csv(''), now, '2026-12-01 10:01:16')).toEqual({})
  expect(parseEcovacsPrices(csv('2026-12-01 10:01:16'), now, '2026-12-07 10:01:16')).toEqual({})
})
