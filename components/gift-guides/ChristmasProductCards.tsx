import AffiliateLink from '@/components/AffiliateLink'
import AmazonDisclosure from '@/components/AmazonDisclosure'
import BrandOfferLink from '@/components/BrandOfferLink'
import CoolblueOfferSlot from '@/components/CoolblueOfferSlot'
import type { CategoryPick } from '@/lib/catalog/category-guides'
import type { Lang } from '@/lib/i18n'
import type { CoolblueOffers } from '@/lib/merchant-offers/types'

const AMAZON_PRICE_BUTTON: Record<Lang, string> = {
  fr: 'Voir le prix sur Amazon',
  it: 'Vedi il prezzo su Amazon',
  de: 'Preis bei Amazon ansehen',
  es: 'Ver el precio en Amazon',
  nl: 'Bekijk de prijs op Amazon',
  pl: 'Sprawdź cenę na Amazon',
  sv: 'Se priset på Amazon',
  en: 'See the price on Amazon',
  us: 'See the price on Amazon',
  ca: 'See the price on Amazon',
}

export default function ChristmasProductCards({ picks, lang, offers, start }: {
  picks: readonly CategoryPick[]
  lang: Lang
  offers: CoolblueOffers
  start: number
}) {
  if (!picks.length) return null
  const button = AMAZON_PRICE_BUTTON[lang]
  return (
    <>
      <ul className="mt-3 grid gap-2" data-gift-products>
        {picks.map(({ model, url }, index) => {
          const position = start + index + 1
          return (
            <li key={model} className="min-w-0 rounded-xl border border-slate-200 bg-white p-3">
              <p className="mb-1.5 break-words text-sm font-semibold text-slate-900">{model}</p>
              <AffiliateLink
                href={url}
                asin={new URL(url).pathname.match(/^\/dp\/([A-Z0-9]{10})$/)?.[1] ?? ''}
                productName={model}
                position={position}
                location="gift_guide"
                placement="gift_guide"
                lang={lang}
                ariaLabel={`${button}: ${model}`}
                className="inline-flex min-h-11 items-center rounded-full bg-brand-600 px-4 py-2 text-sm font-bold text-white hover:bg-brand-700"
              >
                {button}
              </AffiliateLink>
              <BrandOfferLink model={model} lang={lang} position={position} slot="gift_guide" />
              <CoolblueOfferSlot offers={offers[model]} model={model} lang={lang} position={position} slot="gift_guide" className="mt-2" showPrice={false} />
            </li>
          )
        })}
      </ul>
      <AmazonDisclosure lang={lang} className="mt-2 text-xs text-slate-600" />
    </>
  )
}
