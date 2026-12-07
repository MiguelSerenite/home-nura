import type { ReactNode } from 'react'
import AffiliateLink from './AffiliateLink'
import AmazonDisclosure from './AmazonDisclosure'
import type { RegionalArticleOffer } from '@/lib/blog/regional-article-offers'
import type { ClickPlacement, ClickSurface } from '@/lib/affiliate-click'
import type { NorthAmericanMarket } from '@/lib/market-models'

const COUNTRY_LABEL = { us: 'the US', ca: 'Canada' }

export type RegionalArticleOfferGroups = ReadonlyArray<{
  market: NorthAmericanMarket
  offers: readonly RegionalArticleOffer[]
}>

/** The same cached HTML reaches everyone. CSS reads the country set by the existing head script. */
export default function RegionalArticleOffers({
  groups, children, placement, surface,
}: {
  groups?: RegionalArticleOfferGroups
  children: ReactNode
  placement: ClickPlacement
  surface: ClickSurface
}) {
  if (!groups) return children
  return (
    <>
      {children && <div data-north-america-default>{children}</div>}
      {groups.filter(({ offers }) => offers.length > 0).map(({ market, offers }) => (
        <div key={market} data-north-america-only={market.toUpperCase()} data-buy-block
          className="not-prose my-4 rounded-xl border border-brand-100 bg-brand-50 p-4">
          <p className="mb-2 text-sm font-bold text-slate-900">Models to look for in {COUNTRY_LABEL[market]}</p>
          <ul className="space-y-2">
            {offers.map(({ name, url }, index) => (
              <li key={name} className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-sm font-semibold text-slate-900">{name}</span>
                <AffiliateLink
                  href={url} asin="" productName={name} position={index + 1} lang="en" placement={placement}
                  location={placement === 'quick_answer' ? 'article_quick_answer' : surface === 'bottom' ? 'article_bottom' : 'article_inline'}
                  surface={surface} ariaLabel={'View ' + name + ' on Amazon'}
                  className="inline-flex min-h-11 items-center rounded-full bg-brand-600 px-4 text-sm font-bold text-white hover:bg-brand-700"
                >View on Amazon →</AffiliateLink>
              </li>
            ))}
          </ul>
          <AmazonDisclosure lang={market} className="mt-2 text-xs text-slate-600" />
        </div>
      ))}
    </>
  )
}
