'use client'

import { useEffect, useState, type ReactNode } from 'react'
import { usePathname } from 'next/navigation'
import { trackAffiliateClick } from '@/lib/analytics'
import { brandOfferFor } from '@/lib/merchant-offers/brand-offers'
import { ECOVACS_PRICE_MAX_AGE, favourEcovacs, freshEcovacsPrice, type EcovacsPrice } from '@/lib/merchant-offers/ecovacs-price'
import { BRAND_PROGRAMMES } from '@/lib/merchant-offers/types'
import type { DatedAmazonOffer } from '@/lib/amazon-creators/price'

type Offer = NonNullable<ReturnType<typeof brandOfferFor>>
type PriceMap = Record<string, EcovacsPrice>

let priceRequest: { expiresAt: number; promise: Promise<PriceMap> } | undefined
const euros = new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'EUR' })
const date = new Intl.DateTimeFormat('fr-FR', {
  timeZone: 'Europe/Paris', dateStyle: 'short', timeStyle: 'short',
})

function ecovacsPrices() {
  const now = Date.now()
  if (!priceRequest || priceRequest.expiresAt <= now) {
    priceRequest = {
      expiresAt: now + 5 * 60 * 1000,
      promise: fetch('/api/merchant-offers/ecovacs').then(async (response) =>
        response.ok ? await response.json() as PriceMap : {},
      ).catch(() => ({})),
    }
  }
  return priceRequest.promise
}

function OfferButton({ offer, model, lang, position, placement, price }: {
  offer: Offer
  model: string
  lang: string
  position?: number
  placement: string
  price?: EcovacsPrice
}) {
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
      {price && (
        <p data-ecovacs-price className="text-xs text-slate-700">
          <strong>{euros.format(price.amount)}</strong> chez ECOVACS · Relevé le <time dateTime={price.checkedAt}>{date.format(new Date(price.checkedAt))}</time>
        </p>
      )}
      <span className="text-xs text-slate-700">{offer.note}{offer.variant && ' · ' + offer.variant}</span>
    </div>
  )
}

function EcovacsOffer({ amazonOffer, children, ...props }: Parameters<typeof OfferButton>[0] & {
  amazonOffer?: DatedAmazonOffer
  children?: ReactNode
}) {
  const [reading, setReading] = useState<{ price: EcovacsPrice; first: boolean }>()
  const path = new URL(props.offer.destination).pathname
  // A named colour variant in the store may carry a different Amazon price.
  const comparable = props.offer.variant ? undefined : amazonOffer
  useEffect(() => {
    let stopped = false
    let timeout: ReturnType<typeof setTimeout> | undefined
    void ecovacsPrices().then((prices) => {
      if (stopped) return
      const now = Date.now()
      const price = freshEcovacsPrice(prices[path], now)
      if (!price) {
        setReading(undefined)
        return
      }
      const first = favourEcovacs(price, comparable, now)
      setReading({ price, first })
      const expiry = Date.parse(price.checkedAt) + ECOVACS_PRICE_MAX_AGE
      const update = () => { if (!stopped) setReading(undefined) }
      if (first && comparable) {
        const amazonExpiry = Date.parse(comparable.checkedAt) + 60 * 60 * 1000
        timeout = setTimeout(() => {
          if (stopped) return
          if (expiry <= Date.now()) update()
          else {
            setReading({ price, first: false })
            timeout = setTimeout(update, expiry - Date.now())
          }
        }, Math.min(expiry, amazonExpiry) - now)
      } else {
        timeout = setTimeout(update, expiry - now)
      }
    })
    return () => { stopped = true; if (timeout) clearTimeout(timeout) }
  }, [path, comparable])
  const button = <OfferButton {...props} price={reading?.price} />
  return reading?.first ? <>{button}{children}</> : <>{children}{button}</>
}

export default function BrandOfferLink({ model, lang, manufacturerUrl, position, slot, ecovacsOnly, amazonOffer, children }: {
  model: string
  lang: string
  manufacturerUrl?: string
  position?: number
  slot: string
  ecovacsOnly?: boolean
  amazonOffer?: DatedAmazonOffer
  children?: ReactNode
}) {
  const page = usePathname()
  const placement = position ? slot + '_' + position : slot
  const offer = brandOfferFor(model, lang, page, manufacturerUrl, placement, ecovacsOnly)
  if (!offer) return children ?? null
  const props = { offer, model, lang, position, placement }
  if (offer.advertiserId === BRAND_PROGRAMMES.ecovacsFr.advertiserId) {
    return <EcovacsOffer {...props} amazonOffer={amazonOffer}>{children}</EcovacsOffer>
  }
  return <>{children}<OfferButton {...props} /></>
}
