import { describe, it, expect } from 'vitest'
import { renderToStaticMarkup } from 'react-dom/server'
import { createElement } from 'react'
import { amazonMarket, amazonMarketModelUrl } from '@/lib/amazon'
import { CLICK_SURFACES } from '@/lib/affiliate-click'
import { FLOOR_CARE_GUIDES, FLOOR_CARE_MARKETS } from '@/lib/floor-care/config'
import { getFloorCareMarket } from '@/lib/floor-care/data'
import { pickAmazonUrl, pickName } from '@/lib/floor-care/picks'
import PickCards from '@/components/floor-care/PickCards'
import ComparisonSection from '@/components/floor-care/ComparisonSection'

const TAGS = { us: 'homenuraus-21', ca: 'homenuraca-21' } as const

describe('amazonMarketModelUrl', () => {
  it('uses the local shop for local ASINs and omits unavailable or European models', () => {
    expect(amazonMarketModelUrl({ model: 'Shark StainStriker PX201', asin: 'B0C9H1ZRH4' }, 'us'))
      .toBe('https://www.amazon.com/dp/B0C9H1ZRH4?tag=homenuraus-21')
    expect(amazonMarketModelUrl({ model: 'BISSELL Little Green Max Pet 3860B', asin: 'B0D11TKT2Z' }, 'ca'))
      .toBe('https://www.amazon.ca/dp/B0D11TKT2Z?tag=homenuraca-21')
    expect(amazonMarketModelUrl({ model: 'Shark CarpetXpert EX201', asin: null }, 'us')).toBe('')
    expect(amazonMarketModelUrl({ model: 'Ninja SL401', asin: 'B0CZPJ1HFP' }, 'ca')).toBe('')
    expect(amazonMarketModelUrl({ model: 'Fryer 220–240 V', asin: 'B0C9H1ZRH4' }, 'ca')).toBe('')
  })
})

describe.each(FLOOR_CARE_MARKETS)('floor-care Amazon links, %s', (market) => {
  const data = getFloorCareMarket(market)
  const picks = FLOOR_CARE_GUIDES.flatMap((guide) => data[guide].picks)

  it('link verified local ASINs with the market tracking ID', () => {
    for (const pick of picks.filter((p) => p.asin !== null)) {
      const url = new URL(pickAmazonUrl(pick, market)!)
      expect(url.origin, pickName(pick)).toBe(amazonMarket(market).baseUrl)
      expect(url.pathname, pickName(pick)).toBe('/dp/' + pick.asin)
      expect(url.searchParams.get('tag'), pickName(pick)).toBe(TAGS[market])
    }
  })

  it('offer no Amazon link for a model not listed on the market’s store', () => {
    for (const pick of picks.filter((p) => p.asin === null)) expect(pickAmazonUrl(pick, market), pickName(pick)).toBeNull()
  })

  it('render sponsored links, the store-neutral CTA, Amazon’s disclosure and no price or Amazon image', () => {
    for (const guide of ['dry', 'hardfloor', 'textile'] as const) {
      const html = renderToStaticMarkup(
        createElement('div', null,
          createElement(PickCards, { market, guide, picks: data[guide].picks, buyLabel: 'View on Amazon' }),
          createElement(ComparisonSection, { data: data[guide], buyLabel: 'View on Amazon' }),
        ),
      )
      const amazonLinks = [...html.matchAll(/<a [^>]*href="(https:\/\/www\.amazon\.(?:com|ca)[^"]+)"[^>]*>/g)]
      for (const [tag] of amazonLinks) expect(tag).toMatch(/rel="sponsored nofollow noopener noreferrer"/)
      if (amazonLinks.length > 0) {
        expect(html, guide).toContain('data-amazon-disclosure')
        expect(html, guide).toContain('As an Amazon Associate I earn from qualifying purchases.')
        expect(html, guide).toContain('View on Amazon')
      }
      expect(html, guide).not.toMatch(/\$\s?\d|\d\s?\$|<img[^>]+amazon/i)
    }
  })
})

describe('click tracking', () => {
  it('has its own surface for the first-party beacon', () => {
    expect(CLICK_SURFACES).toContain('floor_care')
  })
})
