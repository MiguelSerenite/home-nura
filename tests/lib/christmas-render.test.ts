import { createElement, type ReactNode } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { afterEach, expect, it, vi } from 'vitest'
import ChristmasProductCards from '@/components/gift-guides/ChristmasProductCards'
import { amazonProductUrl } from '@/lib/amazon'
import { PRICE_MAX_AGE_SECONDS } from '@/lib/amazon-creators/price'

vi.mock('@/components/AffiliateLink', () => ({
  default: ({ href, children }: { href: string; children: ReactNode }) => createElement('a', { href }, children),
}))
vi.mock('@/components/BrandOfferLink', () => ({
  default: ({ children }: { children: ReactNode }) => children,
}))

afterEach(() => vi.restoreAllMocks())

it('shows only fresh dated offers when winter cards render on 26 December', () => {
  const now = Date.parse('2026-12-25T23:01:00Z')
  vi.spyOn(Date, 'now').mockReturnValue(now)
  const freshAsin = 'B000000001'
  const expiredAsin = 'B000000002'
  const fresh = amazonProductUrl(freshAsin, 'fr')
  const expired = amazonProductUrl(expiredAsin, 'fr')
  const checkedAt = new Date(now - 60_000).toISOString()
  const html = renderToStaticMarkup(createElement(ChristmasProductCards, {
    picks: [{ model: 'Fresh model', url: fresh }, { model: 'Expired model', url: expired }],
    lang: 'fr', offers: {}, start: 0, priceMarket: 'fr',
    prices: {
      [freshAsin]: { href: fresh, checkedAt, amount: 25, displayAmount: '25,00 €' },
      [expiredAsin]: { href: expired, checkedAt: new Date(now - PRICE_MAX_AGE_SECONDS * 1000).toISOString(), amount: 30, displayAmount: '30,00 €' },
    },
  }))
  expect(html).toContain(checkedAt)
  expect(html).toContain('25,00 €')
  expect(html).not.toContain('30,00 €')
  expect(html).toContain(expired)
  expect(html).toContain('data-amazon-disclosure')
  expect(html.match(/data-amazon-verified-price/g)).toHaveLength(1)
})
