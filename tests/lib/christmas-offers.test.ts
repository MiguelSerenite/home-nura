import { describe, expect, it } from 'vitest'
import { amazonProductUrl, amazonSearchUrl } from '@/lib/amazon'
import type { AmazonPrice } from '@/lib/amazon-creators/price'
import { christmasBudgetPicks, christmasPriceLinks, christmasRecipientPrice } from '@/lib/gift-guides/christmas-offers'

const now = Date.parse('2026-12-07T10:00:00Z')
const bulbAsin = 'B0CKXSYYH2'
const bulb = { model: 'TP-Link Tapo L535E', url: amazonSearchUrl('TP-Link Tapo L535E', 'it') }
const bulbPrice: AmazonPrice = {
  href: amazonProductUrl(bulbAsin, 'it'), checkedAt: new Date(now).toISOString(),
  amount: 12, displayAmount: '12,00 €', title: 'Tapo L535E Matter E27',
}

describe('Christmas exact offers', () => {
  it('queues an exact candidate and upgrades only when GetItems confirms its model and market', () => {
    expect(christmasPriceLinks([bulb], 'it')).toContain(bulbPrice.href)
    expect(christmasRecipientPrice(bulb, 'it', { [bulbAsin]: bulbPrice }, true))
      .toEqual({ price: bulbPrice, status: 'verified-asin' })
    expect(christmasRecipientPrice(bulb, 'it', {}, true)).toEqual({ status: 'candidate-without-eligible-price' })
    for (const bad of [
      { title: 'Tapo L530E Matter E27' }, { title: 'Tapo L535E Matter E27 (2 pezzi)' },
      { href: amazonProductUrl(bulbAsin, 'fr') },
    ]) {
      expect(christmasRecipientPrice(bulb, 'it', { [bulbAsin]: { ...bulbPrice, ...bad } }, true))
        .toEqual({ status: 'variant-unconfirmed' })
    }
  })

  it('uses the first eligible budget, excludes stale offers and does not repeat one ASIN', () => {
    const models = [
      ['B000000001', 19.99], ['B000000002', 20], ['B000000003', 30],
      ['B000000004', 50], ['B000000005', 100], ['B000000006', 32],
    ] as const
    const picks = models.map(([asin]) => ({ model: asin, url: amazonProductUrl(asin, 'it') }))
    const prices = Object.fromEntries(models.map(([asin, amount], index) => [
      asin, {
        ...bulbPrice, href: picks[index].url, amount, displayAmount: amount + ' €',
        checkedAt: index === 5 ? new Date(now - 60 * 60 * 1000).toISOString() : bulbPrice.checkedAt,
      },
    ]))
    expect(christmasBudgetPicks(picks, [picks[0]], 'it', prices, now)
      .map((group) => group.map(({ model }) => model))).toEqual([
      ['B000000001'], ['B000000002'], ['B000000003'], ['B000000004'],
    ])
  })
})
