import { purchaseHeading } from '@/lib/merchant-offers/copy-heading'
import type { CoolblueOffers } from '@/lib/merchant-offers/types'
import type { DatedAmazonOffer } from '@/lib/amazon-creators/price'
import AmazonDisclosure from '@/components/AmazonDisclosure'
import ComparisonTableFrame, { NoLink, TableBuyButton, type TableRow } from '@/components/answer-first/ComparisonTableFrame'
import { marketPickUrl } from '@/lib/market-pages/picks'
import type { MarketPage, MarketPagePick } from '@/lib/market-pages/types'
import { MARKET_PAGE_UI } from '@/lib/market-pages/ui'
import { findPick, pickId, pickName } from '@/lib/pick-names'

function BuyButton({ page, pick, position, buyLabel, offer, coolblue }: { coolblue?: CoolblueOffers; page: MarketPage; pick: MarketPagePick; position: number; buyLabel: string; offer?: DatedAmazonOffer }) {
  return (
    <TableBuyButton
      amazonOffer={offer}
      coolblue={coolblue?.[pickName(pick)]}
      href={offer?.href ?? marketPickUrl(pick, page.locale)}
      asin={offer?.asin ?? pick.asin ?? ''}
      name={pickName(pick)}
      position={position}
      lang={page.locale}
      label={buyLabel}
      placement="market_page"
      surface="market_page"
    />
  )
}

/**
 * The page's comparison table, first column fixed while the others
 * scroll sideways on a phone. One model per row (an Amazon column for the
 * page's picks), or, on a duel, one spec per row with the two models as
 * columns (an Amazon row under them).
 */
export default function ComparisonTable({ page, buyLabel, amazonOffers, coolblue, showAmazon = true }: { page: MarketPage; buyLabel: string; amazonOffers?: ReadonlyMap<string, DatedAmazonOffer>; coolblue?: CoolblueOffers; showAmazon?: boolean }) {
  const { columns, rows, rowsAreModels } = page.comparison
  if (rows.length === 0) return null
  const ui = MARKET_PAGE_UI[page.locale]
  const rowPicks = rowsAreModels ? rows.map((row) => findPick(page.picks, row[0])) : []
  const columnPicks = rowsAreModels ? [] : columns.slice(1).map((column) => findPick(page.picks, column))
  const hasAmazonPick = (pick: MarketPagePick | undefined) => Boolean(pick && !pick.manufacturerOnly)
  const withLinks = showAmazon && (rowPicks.some(hasAmazonPick) || columnPicks.some(hasAmazonPick))
  const amazonColumn = rowsAreModels && withLinks

  const modelRows: TableRow[] = rows.map((row, r) => {
    const pick = rowPicks[r]
    const amazon = pick ? <BuyButton page={page} pick={pick} position={r + 1} buyLabel={buyLabel} coolblue={coolblue} offer={amazonOffers?.get(pickId(pick))} /> : <NoLink />
    return { key: row[0], head: row[0], cells: [...row.slice(1), ...(amazonColumn ? [amazon] : [])] }
  })
  const amazonRow: TableRow[] =
    !rowsAreModels && withLinks
      ? [{ key: 'Amazon', head: purchaseHeading[page.locale], cells: columnPicks.map((pick, c) => pick && <BuyButton key={c} page={page} pick={pick} position={c + 1} buyLabel={buyLabel} coolblue={coolblue} offer={amazonOffers?.get(pickId(pick))} />) }]
      : []

  return (
    <ComparisonTableFrame
      title={ui.comparisonTitle}
      hint={ui.tableHint}
      columns={amazonColumn ? [...columns, purchaseHeading[page.locale]] : columns}
      rows={[...modelRows, ...amazonRow]}
    >
      {withLinks && <AmazonDisclosure lang={page.locale} className="mt-3 text-xs text-slate-600" />}
    </ComparisonTableFrame>
  )
}
