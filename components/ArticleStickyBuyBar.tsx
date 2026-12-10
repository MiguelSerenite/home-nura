'use client'

import RegionalAmazonLink from '@/components/RegionalAmazonLink'
import { useEffect, useRef, useState } from 'react'
import { usePathname } from 'next/navigation'
import type { ClickPlacement } from '@/lib/affiliate-click'
import { EVENTS, trackAffiliateClick, trackEvent } from '@/lib/analytics'
import type { CoolblueOffer } from '@/lib/merchant-offers/types'
import BrandOfferLink, { AmazonButtonLabel } from './BrandOfferLink'

const PLACEMENT: ClickPlacement = 'sticky_bar'

interface StickyProduct {
  /** Empty for models linked through an Amazon search (no catalog ASIN). */
  asin: string
  title: string
  priceNumeric?: number
  url: string
}

const BUTTON_LABEL: Record<string, string> = {
  fr: 'Voir le prix',
  en: 'Check price',
  de: 'Preis prüfen',
  es: 'Ver precio',
  it: 'Vedi il prezzo',
  nl: 'Bekijk de prijs',
  pl: 'Sprawdź cenę',
  sv: 'Se pris',
  us: 'Check price',
  ca: 'Check price',
}

const AFFILIATE_NOTE: Record<string, string> = {
  fr: 'Lien affilié',
  en: 'Affiliate link',
  de: 'Affiliate-Link',
  es: 'Enlace de afiliado',
  it: 'Link affiliato',
  nl: 'Affiliatelink',
  pl: 'Link afiliacyjny',
  sv: 'Affiliatelänk',
  us: 'Affiliate link',
  ca: 'Affiliate link',
}

// Reserve the bottom of the viewport for the bar when judging whether an
// in-page purchase button can still be used.
const CTA_VISIBLE_RATIO = 0.75
const MOBILE = '(max-width: 1023px)'

/** Mobile-only bottom bar keeping the top pick one tap away while reading. */
export default function ArticleStickyBuyBar({
  product, lang, market, offers,
}: {
  product: StickyProduct
  lang: string
  market?: 'us' | 'ca'
  offers?: readonly CoolblueOffer[]
}) {
  const pathname = usePathname()
  const measured = useRef<string | null>(null)
  const bar = useRef<HTMLDivElement>(null)
  const [reading, setReading] = useState(false)
  const [inPageOfferVisible, setInPageOfferVisible] = useState(true)

  useEffect(() => {
    const mobile = window.matchMedia(MOBILE)
    const buttons = [...document.querySelectorAll<HTMLAnchorElement>(
      'main a[data-aff-placement]:not([data-aff-placement="sticky_bar"]):not([aria-hidden="true"])',
    )]
    const firstVerdict = buttons.find((button) => button.dataset.affPlacement === 'quick_answer' && button.getClientRects().length)
    const onScroll = () => setReading(mobile.matches && (firstVerdict
      ? firstVerdict.getBoundingClientRect().bottom <= 0 : window.scrollY >= 320))
    const start = requestAnimationFrame(() => {
      onScroll()
      if (buttons.length === 0) setInPageOfferVisible(false)
    })
    window.addEventListener('scroll', onScroll, { passive: true })
    mobile.addEventListener('change', onScroll)

    const visible = new Set<Element>()
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.intersectionRatio >= CTA_VISIBLE_RATIO) visible.add(entry.target)
        else visible.delete(entry.target)
      }
      setInPageOfferVisible(visible.size > 0)
    }, { threshold: CTA_VISIBLE_RATIO, rootMargin: '0px 0px -96px 0px' })
    buttons.forEach((button) => observer.observe(button))

    return () => {
      cancelAnimationFrame(start)
      window.removeEventListener('scroll', onScroll)
      mobile.removeEventListener('change', onScroll)
      observer.disconnect()
    }
  }, [pathname])

  const showBar = Boolean(product.url && reading && !inPageOfferVisible)
  useEffect(() => {
    if (!showBar || !pathname || measured.current === pathname) return
    const record = () => {
      if (document.visibilityState !== 'visible' || measured.current === pathname) return
      const link = bar.current?.querySelector('a')
      const box = link?.getBoundingClientRect()
      if (!box || !link?.contains(document.elementFromPoint(box.x + box.width / 2, box.y + box.height / 2))) return
      measured.current = pathname
      if (navigator.doNotTrack !== '1' &&
          !(navigator as Navigator & { globalPrivacyControl?: boolean }).globalPrivacyControl &&
          !document.cookie.split('; ').includes('homenura_cookie_consent=rejected')) {
        trackEvent(EVENTS.STICKY_BAR_VIEW)
      }
    }
    let frame = requestAnimationFrame(record)
    const check = () => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(record)
    }
    document.addEventListener('visibilitychange', check)
    // A cookie banner can cover the bar until the reader dismisses it.
    document.addEventListener('click', check)
    return () => {
      cancelAnimationFrame(frame)
      document.removeEventListener('visibilitychange', check)
      document.removeEventListener('click', check)
    }
  }, [showBar, pathname])

  if (!showBar) return null

  const button = (
        <RegionalAmazonLink model={product.title}
          href={product.url}
          target="_blank"
          rel="sponsored nofollow noopener noreferrer"
          data-aff-placement={PLACEMENT}
          onClick={() =>
            trackAffiliateClick({
              asin: product.asin,
              productName: product.title,
              priceNumeric: product.priceNumeric,
              position: 1,
              location: 'article_sticky',
              lang,
              placement: PLACEMENT,
              surface: 'sticky',
              url: product.url,
            })
          }
          className="inline-flex min-h-12 flex-shrink-0 items-center rounded-full bg-brand-600 px-5 text-sm font-bold text-white active:bg-brand-700"
        >
          <AmazonButtonLabel>{market ? 'View on Amazon' : BUTTON_LABEL[lang] ?? BUTTON_LABEL.fr} →</AmazonButtonLabel>
        </RegionalAmazonLink>
  )

  return (
    <div ref={bar} className="fixed inset-x-0 bottom-0 z-40 border-t border-slate-200 bg-white/95 px-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] shadow-[0_-4px_16px_rgba(0,0,0,0.06)] lg:hidden">
      <div className="mx-auto flex max-w-xl items-center gap-3">
        <div className="min-w-0 flex-1">
          <p className="truncate text-sm font-bold text-slate-900">{product.title}</p>
          <p className="text-xs text-slate-600">
            {AFFILIATE_NOTE[lang] ?? AFFILIATE_NOTE.fr}
          </p>
        </div>
        {market ? button : (
          <BrandOfferLink model={product.title} lang={lang} position={1} slot={PLACEMENT} coolblue={offers}>
            {button}
          </BrandOfferLink>
        )}
      </div>
    </div>
  )
}
