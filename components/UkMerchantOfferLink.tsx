'use client'

import { useEffect, useState, type MouseEvent } from 'react'
import { ukAmazonSearch } from '@/lib/amazon-uk-routing'
import { eligibleMerchantEpc, expectedEpc, freshMerchantDate, hasMerchantPrice, MERCHANT_OFFER_MAX_AGE } from '@/lib/merchant-offers/priority'
import type { UkAwinProduct } from '@/lib/merchant-offers/uk-awin-feed'
import AffiliateLink from './AffiliateLink'
import { useBritishAmazon } from './RegionalAmazonLink'
import { trackAffiliateClick } from '@/lib/analytics'

const CLICK_WAIT_MS = 400

const feedDate = new Intl.DateTimeFormat('en-GB', {
  dateStyle: 'medium', timeStyle: 'short', timeZone: 'Europe/London',
})

export default function UkMerchantOfferLink({ href, model, label, programme, search, item }: {
  href: string
  model: string
  label: string
  programme: '122884' | '121796'
  search: string
  item?: UkAwinProduct
}) {
  const british = useBritishAmazon()
  const [now, setNow] = useState<number>()
  const checkedAt = item?.checkedAt
  useEffect(() => {
    let timer: ReturnType<typeof setTimeout>
    const update = () => {
      clearTimeout(timer)
      const current = Date.now()
      setNow(current)
      if (checkedAt && freshMerchantDate(checkedAt, current)) {
        timer = setTimeout(update, Date.parse(checkedAt) + MERCHANT_OFFER_MAX_AGE - current)
      }
    }
    timer = setTimeout(update, 0)
    window.addEventListener('pageshow', update)
    document.addEventListener('visibilitychange', update)
    return () => {
      clearTimeout(timer)
      window.removeEventListener('pageshow', update)
      document.removeEventListener('visibilitychange', update)
    }
  }, [checkedAt])

  const fresh = now !== undefined && freshMerchantDate(checkedAt, now) ? item : undefined
  const primary = british && now !== undefined && fresh?.stock === 'in' && hasMerchantPrice(fresh.price) &&
    eligibleMerchantEpc(programme, checkedAt, now) > expectedEpc('amazon', now)
  const brand = programme === '122884' ? 'Arlo' : 'Shelly'
  const amazon = british && (
    <AffiliateLink href={ukAmazonSearch(search)} productName={model} asin="" lang="en"
      placement="brand_offer" location="brand_offer" ariaLabel={'Search Amazon UK for ' + search}
      className="inline-flex min-h-11 items-center rounded-full border border-brand-600 px-4 text-sm font-bold text-brand-700 hover:bg-brand-50">
      Search Amazon UK
    </AffiliateLink>
  )

  function handleClick(event: MouseEvent<HTMLAnchorElement>) {
    if (event.defaultPrevented) return
    const beacon = trackAffiliateClick({
      asin: '', productName: model, lang: 'en', placement: 'brand_offer', location: 'brand_offer', url: href,
    })
    if (!beacon || event.button !== 0 || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return

    // BotID prepares the proof asynchronously before keepalive can take effect.
    // Keep the source page alive briefly for a normal same-tab click.
    event.preventDefault()
    const destination = event.currentTarget.href
    let timeout: ReturnType<typeof setTimeout>
    const deadline = new Promise<void>((resolve) => {
      timeout = setTimeout(resolve, CLICK_WAIT_MS)
    })
    void Promise.race([beacon, deadline]).then(() => {
      clearTimeout(timeout)
      window.location.assign(destination)
    })
  }

  return (
    <div data-purchase-options className="mt-3 flex flex-wrap items-center gap-3">
      {!primary && amazon}
      {fresh?.stock !== 'out' && (
        <div data-merchant-primary={primary || undefined} data-merchant-feed-checked-at={fresh?.checkedAt}>
          <a
            href={href}
            rel="sponsored nofollow"
            data-aff-placement="brand_offer"
            className={primary
              ? 'inline-flex min-h-11 items-center rounded-full bg-brand-600 px-4 text-sm font-bold text-white hover:bg-brand-700'
              : 'inline-flex min-h-11 items-center rounded-full border border-slate-400 px-4 text-sm font-bold text-slate-900 hover:bg-slate-100'}
            onClick={handleClick}
            onAuxClick={(event) => { if (event.button === 1) handleClick(event) }}
          >
            {label}
          </a>
          <span className="ml-2 text-sm text-slate-700">Paid link</span>
          {fresh && (fresh.price || fresh.availability) && (
            <p className="mt-2 text-xs text-slate-600">
              <strong>{fresh.price}</strong> {fresh.availability} · {brand} data checked{' '}
              <time dateTime={fresh.checkedAt}>{feedDate.format(new Date(fresh.checkedAt))}</time> (UK time).
            </p>
          )}
        </div>
      )}
      {primary && amazon}
    </div>
  )
}
