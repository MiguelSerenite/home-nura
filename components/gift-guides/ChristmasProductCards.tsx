import { Suspense, type ComponentProps } from 'react'
import AffiliateLink from '@/components/AffiliateLink'
import AmazonDisclosure from '@/components/AmazonDisclosure'
import BrandOfferLink from '@/components/BrandOfferLink'
import CoolblueOfferSlot from '@/components/CoolblueOfferSlot'
import { AMAZON_PRICE_COPY, type AmazonPrice, type CreatorsMarket } from '@/lib/amazon-creators/price'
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

type AmazonButtonProps = Omit<ComponentProps<typeof AffiliateLink>, 'placement'>
type ChristmasPrices = Promise<Record<string, AmazonPrice>>

async function AmazonButtonWithPrice({ button, market, prices }: {
  button: AmazonButtonProps
  market: CreatorsMarket
  prices: ChristmasPrices
}) {
  const price = (await prices)[button.asin]
  if (!price) return <AffiliateLink {...button} placement="gift_guide" />
  const copy = AMAZON_PRICE_COPY[market]
  const checkedAt = new Intl.DateTimeFormat(market === 'fr' ? 'fr-FR' : 'it-IT', {
    timeZone: copy.zone, day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit', timeZoneName: 'short',
  }).format(new Date(price.checkedAt))
  return (
    <>
      <AffiliateLink {...button} placement="gift_guide" href={price.href} />
      <div data-amazon-verified-price className="mt-2 text-sm text-slate-700">
        <p><strong>{copy.label} {price.displayAmount}</strong> · {copy.checked} <time dateTime={price.checkedAt}>{checkedAt}</time></p>
        <details className="mt-1 text-xs">
          <summary className="cursor-pointer underline">{copy.terms}</summary>
          <p className="mt-1">{copy.disclaimer}</p>
        </details>
        <p className="mt-1 text-xs">{copy.attribution}</p>
      </div>
    </>
  )
}

export default function ChristmasProductCards({ picks, lang, offers, start, priceMarket, prices }: {
  picks: readonly CategoryPick[]
  lang: Lang
  offers: CoolblueOffers
  start: number
  priceMarket: CreatorsMarket | null
  prices?: ChristmasPrices
}) {
  if (!picks.length) return null
  const button = AMAZON_PRICE_BUTTON[lang]
  return (
    <>
      <ul className="mt-3 grid gap-2" data-gift-products>
        {picks.map(({ model, url }, index) => {
          const position = start + index + 1
          const asin = new URL(url).pathname.match(/^\/dp\/([A-Z0-9]{10})$/)?.[1] ?? ''
          const buttonProps: AmazonButtonProps = {
            href: url, asin, productName: model, position, location: 'gift_guide', lang,
            ariaLabel: `${button}: ${model}`,
            className: 'inline-flex min-h-11 items-center rounded-full bg-brand-600 px-4 py-2 text-sm font-bold text-white hover:bg-brand-700',
            children: button,
          }
          return (
            <li key={model} className="min-w-0 rounded-xl border border-slate-200 bg-white p-3">
              <p className="mb-1.5 break-words text-sm font-semibold text-slate-900">{model}</p>
              {priceMarket && prices && asin ? (
                <Suspense fallback={<AffiliateLink {...buttonProps} placement="gift_guide" />}>
                  <AmazonButtonWithPrice button={buttonProps} market={priceMarket} prices={prices} />
                </Suspense>
              ) : <AffiliateLink {...buttonProps} placement="gift_guide" />}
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
