import AffiliateLink from './AffiliateLink'
import AmazonDisclosure from './AmazonDisclosure'
import type { CategoryPick } from '@/lib/catalog/category-guides'
import type { ClickSurface } from '@/lib/affiliate-click'
import type { NorthAmericanMarket } from '@/lib/market-models'

/** One verified local recommendation, placed near the reader's immediate decision. */
export default function RegionalFirstOffer({ pick, market, advice, surface }: {
  pick: CategoryPick
  market: NorthAmericanMarket
  advice: string
  surface: ClickSurface
}) {
  if (!pick.url) return null
  return (
    <div data-regional-first-offer className="mt-4 mx-auto max-w-xl rounded-xl border border-brand-100 bg-brand-50 p-3 text-left">
      <p className="text-sm text-slate-700">{advice}</p>
      <p className="mt-1 text-sm font-bold text-slate-900">{pick.model}</p>
      <AffiliateLink href={pick.url} asin="" productName={pick.model} lang="en" placement="quick_answer"
        location="article_quick_answer" surface={surface} ariaLabel={'View ' + pick.model + ' on Amazon'}
        className="mt-2 inline-flex min-h-11 items-center rounded-full bg-brand-600 px-4 text-sm font-bold text-white">
        View on Amazon →
      </AffiliateLink>
      <AmazonDisclosure lang={market} className="mt-2 text-xs text-slate-600" />
    </div>
  )
}
