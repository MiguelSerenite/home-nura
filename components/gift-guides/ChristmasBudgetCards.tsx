import { Suspense, type ReactNode } from 'react'
import ChristmasProductCards from '@/components/gift-guides/ChristmasProductCards'
import { CHRISTMAS_BUDGET_CAPS, christmasBudgetPicks } from '@/lib/gift-guides/christmas-offers'
import { verifiedSmallGiftOffers } from '@/lib/gift-guides/secret-santa-offers'
import type { AmazonPrice, ChristmasPriceMarket } from '@/lib/amazon-creators/price'
import type { CategoryPick } from '@/lib/catalog/category-guides'
import type { ChristmasGiftGuide } from '@/lib/gift-guides/copy/christmas-gifts'

type Budgets = ChristmasGiftGuide['budgets']
const note = {
  fr: 'Chaque article figure dans la première tranche que son prix Amazon vérifié permet d’atteindre. Vérifiez le total avec la livraison et les accessoires.',
  it: 'Ogni articolo compare nella prima fascia compatibile con il prezzo Amazon verificato. Controlla il totale con la consegna e gli accessori.',
} as const

function BudgetList({ budgets, market, cards }: {
  budgets: Budgets
  market: ChristmasPriceMarket | null
  cards?: readonly ReactNode[]
}) {
  return (
    <dl className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
      {budgets.map(({ label, idea }, index) => (
        <div key={label} data-gift-budget-cap={market ? CHRISTMAS_BUDGET_CAPS[index] : undefined}
          className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
          <dt className="font-bold text-slate-900">{label}</dt>
          <dd className="mt-1 text-sm leading-relaxed text-slate-700">
            <p>{idea}</p>
            {cards?.[index]}
          </dd>
        </div>
      ))}
    </dl>
  )
}

async function VerifiedBudgets({ budgets, picks, market, prices }: {
  budgets: Budgets
  picks: readonly CategoryPick[]
  market: ChristmasPriceMarket
  prices: Promise<Record<string, AmazonPrice>>
}) {
  const verified = await prices
  const byBudget = christmasBudgetPicks(picks, verifiedSmallGiftOffers(market, verified), market, verified)
  return (
    <BudgetList budgets={budgets} market={market} cards={byBudget.map((products, index) => (
      <ChristmasProductCards key={CHRISTMAS_BUDGET_CAPS[index]} picks={products} lang={market}
        priceMarket={market} prices={verified} offers={{}} start={picks.length + index * 3} amazonOnly />
    ))} />
  )
}

export default function ChristmasBudgetCards({ budgets, picks, market, prices }: {
  budgets: Budgets
  picks: readonly CategoryPick[]
  market: ChristmasPriceMarket | null
  prices?: Promise<Record<string, AmazonPrice>>
}) {
  if (!market || !prices) return <BudgetList budgets={budgets} market={market} />
  return (
    <>
      <p className="mb-4 text-sm text-slate-600">{note[market]}</p>
      <Suspense fallback={<BudgetList budgets={budgets} market={market} />}>
        <VerifiedBudgets budgets={budgets} picks={picks} market={market} prices={prices} />
      </Suspense>
    </>
  )
}
