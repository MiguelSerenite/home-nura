'use client'

import { trackAffiliateClick } from '@/lib/analytics'

export default function UkMerchantOfferLink({ href, model, label }: { href: string; model: string; label: string }) {
  return (
    <a
      href={href}
      rel="sponsored nofollow"
      data-aff-placement="brand_offer"
      className="inline-flex min-h-11 items-center rounded-full border border-slate-400 px-4 text-sm font-bold text-slate-900 hover:bg-slate-100"
      onClick={() => trackAffiliateClick({
        asin: '', productName: model, lang: 'en', placement: 'brand_offer', location: 'brand_offer', url: href,
      })}
    >
      {label}
    </a>
  )
}
