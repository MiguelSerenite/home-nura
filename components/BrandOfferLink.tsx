'use client'

import { createContext, useContext, useEffect, useState, type ReactNode } from 'react'
import { usePathname } from 'next/navigation'
import { trackAffiliateClick } from '@/lib/analytics'
import { brandOfferFor } from '@/lib/merchant-offers/brand-offers'
import type { UkAwinProduct } from '@/lib/merchant-offers/uk-awin-feed'
import { freshEcovacsPrice, type EcovacsPrice } from '@/lib/merchant-offers/ecovacs-price'
import { eligibleMerchantEpc, expectedEpc, freshMerchantDate, hasMerchantPrice, MERCHANT_OFFER_MAX_AGE } from '@/lib/merchant-offers/priority'
import CoolblueOfferSlot from './CoolblueOfferSlot'
import { awinProgrammeForStore, BRAND_PROGRAMMES, type CoolblueOffer } from '@/lib/merchant-offers/types'

type Offer = NonNullable<ReturnType<typeof brandOfferFor>>
type FeedItem = EcovacsPrice | UkAwinProduct
type PriceMap = Record<string, FeedItem>

const priceRequests = new Map<string, { expiresAt: number; promise: Promise<PriceMap> }>()
const euros = new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'EUR' })
const dates = {
  fr: new Intl.DateTimeFormat('fr-FR', { timeZone: 'Europe/Paris', dateStyle: 'short', timeStyle: 'short' }),
  de: new Intl.DateTimeFormat('de-DE', { timeZone: 'Europe/Berlin', dateStyle: 'short', timeStyle: 'short' }),
  ca: new Intl.DateTimeFormat('en-CA', { timeZone: 'America/Toronto', dateStyle: 'short', timeStyle: 'short' }),
  en: new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/London', dateStyle: 'short', timeStyle: 'short' }),
  nl: new Intl.DateTimeFormat('nl-NL', { timeZone: 'Europe/Amsterdam', dateStyle: 'short', timeStyle: 'short' }),
  it: new Intl.DateTimeFormat('it-IT', { timeZone: 'Europe/Rome', dateStyle: 'short', timeStyle: 'short' }),
}
const secondary: Readonly<Record<string, string>> = {
  fr: 'Aussi chez Amazon',
  it: 'Anche su Amazon',
  de: 'Auch bei Amazon',
  nl: 'Ook bij Amazon',
}
const AmazonSecondary = createContext<string | null>(null)

export function useAmazonSecondaryLabel() {
  return useContext(AmazonSecondary)
}

export function AmazonButtonLabel({ children }: { children: ReactNode }) {
  return useAmazonSecondaryLabel() ?? children
}

function brandPrices(advertiser: string) {
  const now = Date.now()
  const cached = priceRequests.get(advertiser)
  if (cached && cached.expiresAt > now) return cached.promise
  const path = advertiser === BRAND_PROGRAMMES.ecovacsFr.advertiserId ? '/ecovacs' : '/brand/' + advertiser
  const promise: Promise<PriceMap> = fetch('/api/merchant-offers' + path).then(async (response) =>
    response.ok ? await response.json() as PriceMap : {},
  ).catch(() => ({}))
  priceRequests.set(advertiser, { expiresAt: now + 5 * 60 * 1000, promise })
  return promise
}

function OfferButton({ offer, model, lang, position, placement, price, item, primary }: {
  offer: Offer
  model: string
  lang: string
  position?: number
  placement: string
  price?: EcovacsPrice
  item?: UkAwinProduct
  primary?: boolean
}) {
  const date = dates[lang as keyof typeof dates] ?? dates.en
  const clickPlacement = /^sticky_bar(?:_|$)/.test(placement) ? 'sticky_bar' : 'brand_offer'
  const recordClick = () => trackAffiliateClick({
    asin: '', productName: model, position, lang, placement: clickPlacement, location: 'brand_offer', url: offer.url,
    surface: clickPlacement === 'sticky_bar' ? 'sticky' : undefined,
  })
  return (
    <div data-brand-offer={offer.store} data-merchant-primary={primary || undefined} data-merchant-feed-checked-at={price?.checkedAt ?? (item?.stock === 'in' && !item.source && hasMerchantPrice(item.price) ? item.checkedAt : undefined)} className="mt-2 flex flex-col items-start gap-1">
      {item?.image && (
        // eslint-disable-next-line @next/next/no-img-element -- Show the original Awin feed photo.
        <img src={item.image} alt={item.name} loading="lazy" decoding="async" className="h-20 w-20 object-contain" />
      )}
      <a
        href={offer.url}
        target="_blank"
        rel="sponsored nofollow noopener noreferrer"
        data-aff-placement={clickPlacement}
        data-awin-slot={placement}
        aria-label={offer.button + ': ' + model + (offer.variant ? ' (' + offer.variant + ')' : '')}
        onClick={recordClick}
        onAuxClick={(event) => { if (event.button === 1 && !event.defaultPrevented) recordClick() }}
        className={primary
          ? 'inline-flex min-h-11 items-center rounded-full bg-brand-600 px-4 py-1 text-sm font-bold text-white hover:bg-brand-700'
          : 'inline-flex min-h-11 items-center rounded-full border border-slate-400 px-4 py-1 text-sm font-bold text-slate-900 hover:bg-slate-100'}
      >{offer.button}</a>
      {item && (item.price || item.availability) && (
        <p data-merchant-feed-price={item.price && !item.source ? true : undefined} data-merchant-price-source={item.source} className="text-xs text-slate-700">
          {item.price && <strong>{item.price}</strong>} {item.availability}{item.source === 'narwal-website' ? ' chez Narwal, relevé le ' : item.source === 'vevor-website' ? ' chez VEVOR, relevé le ' : ' · '}
          <time dateTime={item.checkedAt}>{date.format(new Date(item.checkedAt))}</time>
        </p>
      )}
      {price && (
        <p data-merchant-verified-price data-ecovacs-price={offer.store === 'ecovacs.com' || undefined} className="text-xs text-slate-700">
          <strong>{euros.format(price.amount)}</strong> {lang === 'it' ? '· Rilevato il' : '· Relevé le'}{' '}
          <time dateTime={price.checkedAt}>{dates[lang === 'it' ? 'it' : 'fr'].format(new Date(price.checkedAt))}</time>
        </p>
      )}
      <span className="text-xs text-slate-700">{offer.note}{offer.variant && ' · ' + offer.variant}</span>
    </div>
  )
}

function PurchaseOptions({ offer, model, lang, position, placement, coolblue, initialStock, children }: {
  offer: Offer | null
  model: string
  lang: string
  position?: number
  placement: string
  coolblue?: readonly CoolblueOffer[]
  initialStock?: { observedAt: number; product?: UkAwinProduct }
  children?: ReactNode
}) {
  const destination = offer && new URL(offer.destination)
  const path = destination ? destination.pathname + destination.search : ''
  const [snapshot, setSnapshot] = useState<{ now: number; country: string | null; prices: PriceMap } | undefined>(
    initialStock && { now: initialStock.observedAt, country: null, prices: initialStock.product ? { [path]: initialStock.product } : {} },
  )
  const advertiser = offer?.advertiserId
  const onlyCountry = offer?.country
  useEffect(() => {
    let active = true
    let expiry: ReturnType<typeof setTimeout> | undefined
    const initialProduct = initialStock?.product
    let prices: PriceMap = initialProduct ? { [path]: initialProduct } : {}
    let requested = false
    const refresh = (revalidate = false) => {
      if (!active) return
      const now = Date.now()
      const country = document.documentElement.dataset.hnCountry ?? null
      setSnapshot({ now, country, prices })
      if (expiry) clearTimeout(expiry)
      const expiries = [prices[path]?.checkedAt, ...(coolblue ?? []).map(({ priorityPriceAt }) => priorityPriceAt)]
        .filter((date): date is string => freshMerchantDate(date, now))
        .map((date) => Date.parse(date) + MERCHANT_OFFER_MAX_AGE)
      if (expiries.length) expiry = setTimeout(() => refresh(true), Math.min(...expiries) - now)
      // The country attribute can arrive after hydration, including on client navigation.
      if (advertiser && (!requested || revalidate) && (!onlyCountry || country === onlyCountry)) {
        requested = true
        void brandPrices(advertiser).then((result) => {
          if (!active) return
          // A newer snapshot can withdraw the original server-rendered offer.
          prices = result
          refresh()
        })
      }
    }
    const resume = () => {
      if (document.visibilityState === 'visible') refresh(true)
    }
    const initial = setTimeout(refresh, 0)
    window.addEventListener('pageshow', resume)
    window.addEventListener('focus', resume)
    document.addEventListener('visibilitychange', resume)
    const countryObserver = onlyCountry || coolblue?.some((candidate) => candidate.onlyCountry || candidate.exceptCountries)
      ? new MutationObserver(() => refresh()) : undefined
    countryObserver?.observe(document.documentElement, { attributes: true, attributeFilter: ['data-hn-country'] })
    return () => {
      countryObserver?.disconnect()
      active = false
      clearTimeout(initial)
      clearTimeout(expiry)
      window.removeEventListener('pageshow', resume)
      window.removeEventListener('focus', resume)
      document.removeEventListener('visibilitychange', resume)
    }
  }, [advertiser, coolblue, initialStock, onlyCountry, path])

  const now = snapshot?.now
  const data = snapshot?.prices[path]
  const brandPrice = now !== undefined && data && 'amount' in data ? freshEcovacsPrice(data, now) : undefined
  const feedItem = now !== undefined && data && 'name' in data && freshMerchantDate(data.checkedAt, now) ? data : undefined
  const provedStock = feedItem?.stock === 'in' && hasMerchantPrice(feedItem.price)
  const visibleOffer = offer && (!onlyCountry || snapshot?.country === onlyCountry) &&
    feedItem?.stock !== 'out' && (!(initialStock || offer.feedOnly) || provedStock) ? offer : null
  let primary: string | undefined
  if (snapshot && now !== undefined) {
    // A named variation cannot be proved identical to a recommendation with no variation.
    const priorityAt = brandPrice?.checkedAt ?? (provedStock && feedItem.source !== 'vevor-website' ? feedItem.checkedAt : undefined)
    const brandEpc = visibleOffer && !visibleOffer.variant && !visibleOffer.secondaryOnly
      ? eligibleMerchantEpc(visibleOffer.advertiserId, priorityAt, now) : 0
    let bestEpc = expectedEpc('amazon', now)
    if (visibleOffer && brandEpc > bestEpc) {
      bestEpc = brandEpc
      primary = visibleOffer.store
    }
    for (const candidate of coolblue ?? []) {
      if (candidate.onlyCountry && candidate.onlyCountry !== snapshot.country) continue
      if (snapshot.country && candidate.exceptCountries?.split(' ').includes(snapshot.country)) continue
      const epc = eligibleMerchantEpc(awinProgrammeForStore(candidate.store) ?? '', candidate.priorityPriceAt, now)
      if (epc > bestEpc) {
        bestEpc = epc
        primary = candidate.store
      }
    }
  }
  const brandFirst = Boolean(visibleOffer && primary === visibleOffer.store)
  const brandButton = visibleOffer ? <OfferButton offer={visibleOffer} {...{ model, lang, position, placement }}
    primary={brandFirst} price={brandPrice} item={feedItem} /> : null
  const primaryCoolblue = coolblue?.filter(({ store }) => store === primary)
  const remaining = coolblue?.filter(({ store }) => store !== primary)
  const slot = { model, lang, position, slot: placement, className: 'mt-2', now }
  return (
    <div data-purchase-options>
      {brandFirst && brandButton}
      <CoolblueOfferSlot {...slot} offers={primaryCoolblue} primary />
      {children && (
        <div data-amazon-secondary={primary || undefined}>
          <AmazonSecondary.Provider value={primary ? secondary[lang] ?? 'Also on Amazon' : null}>
            {children}
          </AmazonSecondary.Provider>
        </div>
      )}
      {!brandFirst && brandButton}
      <CoolblueOfferSlot {...slot} offers={remaining} />
    </div>
  )
}

export default function BrandOfferLink({ model, lang, manufacturerUrl, position, slot, coolblue, initialStock, children }: {
  model: string
  lang: string
  manufacturerUrl?: string
  position?: number
  slot: string
  initialStock?: { observedAt: number; product?: UkAwinProduct }
  coolblue?: readonly CoolblueOffer[]
  children?: ReactNode
}) {
  const page = usePathname()
  const placement = position ? slot + '_' + position : slot
  const offer = brandOfferFor(model, lang, page, manufacturerUrl, placement)
  if (!offer && !coolblue?.length) return children ?? null
  return <PurchaseOptions {...{ offer, coolblue, initialStock, model, lang, position, placement }}>{children}</PurchaseOptions>
}
