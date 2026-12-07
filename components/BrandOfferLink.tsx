'use client'

import { usePathname } from 'next/navigation'
import { trackAffiliateClick } from '@/lib/analytics'
import { brandOfferFor } from '@/lib/merchant-offers/brand-offers'

export default function BrandOfferLink({ model, lang, manufacturerUrl, position, slot }: {
  model: string
  lang: string
  manufacturerUrl?: string
  position?: number
  slot: string
}) {
  const page = usePathname()
  const placement = position ? slot + '_' + position : slot
  const offer = brandOfferFor(model, lang, page, manufacturerUrl, placement)
  if (!offer) return null
  return (
    <div data-brand-offer={offer.store} className="mt-2 flex flex-col items-start gap-1">
      <a
        href={offer.url}
        target="_blank"
        rel="sponsored nofollow noopener noreferrer"
        data-aff-placement="brand_offer"
        data-awin-slot={placement}
        aria-label={offer.button + ': ' + model + (offer.variant ? ' (' + offer.variant + ')' : '')}
        onClick={() => trackAffiliateClick({
          asin: '', productName: model, position, lang, placement: 'brand_offer', location: 'brand_offer', url: offer.url,
        })}
        className="inline-flex min-h-11 items-center rounded-full border border-slate-400 px-4 py-1 text-sm font-bold text-slate-900 hover:bg-slate-100"
      >{offer.button}</a>
      <span className="text-xs text-slate-700">{offer.note}{offer.variant && ' · ' + offer.variant}</span>
    </div>
  )
}
