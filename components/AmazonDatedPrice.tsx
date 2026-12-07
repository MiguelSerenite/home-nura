import { AMAZON_PRICE_COPY, type DatedAmazonOffer } from '@/lib/amazon-creators/price'

export default function AmazonDatedPrice({ offer }: { offer?: DatedAmazonOffer }) {
  if (!offer) return null
  const { market, checkedAt, displayAmount } = offer
  const copy = AMAZON_PRICE_COPY[market]
  const formattedDate = new Intl.DateTimeFormat(copy.locale, {
    timeZone: copy.zone, day: '2-digit', month: '2-digit', year: 'numeric',
    hour: '2-digit', minute: '2-digit', timeZoneName: 'short',
  }).format(new Date(checkedAt))
  return (
    <div data-amazon-verified-price className="mt-2 text-sm text-slate-700">
      {offer.ukModel && <p>UK model: {offer.ukModel}</p>}
      <p><strong>{copy.label} {displayAmount}</strong> · {copy.checked} <time dateTime={checkedAt}>{formattedDate}</time></p>
      <details className="mt-1 text-xs">
        <summary className="cursor-pointer underline">{copy.terms}</summary>
        <p className="mt-1">{copy.disclaimer}</p>
      </details>
      <p className="mt-1 text-xs">{copy.attribution}</p>
    </div>
  )
}
