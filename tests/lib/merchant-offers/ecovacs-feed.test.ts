import { expect, it } from 'vitest'
import { parseEcovacsPrices } from '@/lib/merchant-offers/ecovacs-feed'
import { favourEcovacs } from '@/lib/merchant-offers/ecovacs-price'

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

it('only puts ECOVACS first when a fresh comparable Amazon France price supports it', () => {
  const date = '2026-12-08T08:30:00Z'
  const price = { amount: 129.99, checkedAt: date }
  const offer = { displayAmount: '129,99 €', checkedAt: date, market: 'fr' }
  expect(favourEcovacs(price, offer, now)).toBe(true)
  expect(favourEcovacs(price, { ...offer, displayAmount: '129,50 €' }, now)).toBe(false)
  expect(favourEcovacs(price, { ...offer, market: 'it' }, now)).toBe(false)
  expect(favourEcovacs(price, offer, now + 3600000)).toBe(false)
})
