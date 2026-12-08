import { Suspense, type ComponentProps } from 'react'
import AffiliateLink from '@/components/AffiliateLink'
import AmazonDisclosure from '@/components/AmazonDisclosure'
import BrandOfferLink from '@/components/BrandOfferLink'
import CoolblueOfferSlot from '@/components/CoolblueOfferSlot'
import { AMAZON_PRICE_COPY, amazonPriceAsin, type AmazonPrice, type ChristmasPriceMarket } from '@/lib/amazon-creators/price'
import type { CategoryPick } from '@/lib/catalog/category-guides'
import { christmasRecipientPrice } from '@/lib/gift-guides/christmas-offers'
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

function AmazonPriceButton({ button, market, prices, lookupExact, amazonOnly }: {
  button: AmazonButtonProps
  market: ChristmasPriceMarket
  prices: Record<string, AmazonPrice>
  lookupExact: boolean
  amazonOnly?: boolean
}) {
  const { price, status } = christmasRecipientPrice(
    { model: button.productName, url: button.href }, market, prices, lookupExact,
  )
  const href = price?.href ?? button.href
  const asin = amazonPriceAsin(href, market) ?? button.asin
  const link = <AffiliateLink {...button} placement="gift_guide" href={href} asin={asin} />
  const purchase = amazonOnly ? link : (
    <BrandOfferLink model={button.productName} lang={button.lang} position={button.position} slot="gift_guide"
      amazonOffer={price ? { href, asin, market, checkedAt: price.checkedAt, displayAmount: price.displayAmount } : undefined}>
      {link}
    </BrandOfferLink>
  )
  if (!price) return <div data-gift-amazon-price-status={status}>{purchase}</div>
  const copy = AMAZON_PRICE_COPY[market]
  const checkedAt = new Intl.DateTimeFormat(market === 'fr' ? 'fr-FR' : 'it-IT', {
    timeZone: copy.zone, day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit', timeZoneName: 'short',
  }).format(new Date(price.checkedAt))
  return (
    <div data-gift-amazon-price-status={status}>
      {purchase}
      <div data-amazon-verified-price className="mt-2 text-sm text-slate-700">
        <p><strong>{copy.label} {price.displayAmount}</strong> · {copy.checked} <time dateTime={price.checkedAt}>{checkedAt}</time></p>
        <details className="mt-1 text-xs">
          <summary className="cursor-pointer underline">{copy.terms}</summary>
          <p className="mt-1">{copy.disclaimer}</p>
        </details>
        <p className="mt-1 text-xs">{copy.attribution}</p>
      </div>
    </div>
  )
}

async function AmazonButtonWithPrice({ button, market, prices, lookupExact, amazonOnly }: {
  button: AmazonButtonProps
  market: ChristmasPriceMarket
  prices: ChristmasPrices
  lookupExact: boolean
  amazonOnly?: boolean
}) {
  return <AmazonPriceButton button={button} market={market} prices={await prices} lookupExact={lookupExact} amazonOnly={amazonOnly} />
}

export default function ChristmasProductCards({
  picks, lang, offers, start, priceMarket, prices, lookupExact = false, amazonOnly = false,
}: {
  picks: readonly CategoryPick[]
  lang: Lang
  offers: CoolblueOffers
  start: number
  priceMarket: ChristmasPriceMarket | null
  prices?: ChristmasPrices | Record<string, AmazonPrice>
  lookupExact?: boolean
  amazonOnly?: boolean
}) {
  if (!picks.length) return null
  const button = AMAZON_PRICE_BUTTON[lang]
  return (
    <>
      <ul className="mt-3 grid gap-2" data-gift-products>
        {picks.map(({ model, url }, index) => {
          const position = start + index + 1
          const asin = (priceMarket ? amazonPriceAsin(url, priceMarket) : new URL(url).pathname.match(/^\/dp\/([A-Z0-9]{10})$/)?.[1]) ?? ''
          const buttonProps: AmazonButtonProps = {
            href: url, asin, productName: model, position, location: 'gift_guide', lang,
            ariaLabel: `${button}: ${model}`,
            className: 'inline-flex min-h-11 items-center rounded-full bg-brand-600 px-4 py-2 text-sm font-bold text-white hover:bg-brand-700',
            children: button,
          }
          const link = <AffiliateLink {...buttonProps} placement="gift_guide" />
          const fallback = amazonOnly ? link : <BrandOfferLink model={model} lang={lang} position={position} slot="gift_guide">{link}</BrandOfferLink>
          return (
            <li key={model} className="min-w-0 rounded-xl border border-slate-200 bg-white p-3">
              <p className="mb-1.5 break-words text-sm font-semibold text-slate-900">{model}</p>
              {priceMarket && prices && (asin || lookupExact) ? (
                prices instanceof Promise ? (
                  <Suspense fallback={fallback}>
                    <AmazonButtonWithPrice button={buttonProps} market={priceMarket} prices={prices} lookupExact={lookupExact} amazonOnly={amazonOnly} />
                  </Suspense>
                ) : <AmazonPriceButton button={buttonProps} market={priceMarket} prices={prices} lookupExact={lookupExact} amazonOnly={amazonOnly} />
              ) : fallback}
              {!amazonOnly && (
                <CoolblueOfferSlot offers={offers[model]} model={model} lang={lang} position={position} slot="gift_guide" className="mt-2" showPrice={false} />
              )}
            </li>
          )
        })}
      </ul>
      <AmazonDisclosure lang={lang} className="mt-2 text-xs text-slate-600" />
    </>
  )
}
