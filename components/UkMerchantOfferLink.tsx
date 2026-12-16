'use client'

import type { MouseEvent } from 'react'
import { trackAffiliateClick } from '@/lib/analytics'

const CLICK_WAIT_MS = 400

export default function UkMerchantOfferLink({ href, model, label }: { href: string; model: string; label: string }) {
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
    <a
      href={href}
      rel="sponsored nofollow"
      data-aff-placement="brand_offer"
      className="inline-flex min-h-11 items-center rounded-full border border-slate-400 px-4 text-sm font-bold text-slate-900 hover:bg-slate-100"
      onClick={handleClick}
    >
      {label}
    </a>
  )
}
