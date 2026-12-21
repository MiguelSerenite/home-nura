'use client'

import type { ComponentProps, ReactNode } from 'react'
import RegionalAmazonLink from './RegionalAmazonLink'
import { trackAffiliateClick } from '@/lib/analytics'
import type { DatedAmazonOffer } from '@/lib/amazon-creators/price'
import BrandOfferLink, { useAmazonSecondaryLabel } from './BrandOfferLink'
import type { CoolblueOffer } from '@/lib/merchant-offers/types'
import type { ClickPlacement, ClickSurface } from '@/lib/affiliate-click'

type ClickLocation = Parameters<typeof trackAffiliateClick>[0]['location']

interface AffiliateLinkProps {
  href: string
  asin: string
  productName: string
  priceNumeric?: number
  position?: number
  location: ClickLocation
  lang: string
  /** Block of the page the link sits in, rendered as data-aff-placement and sent with the click. */
  placement: ClickPlacement
  /** Position on an article page (legacy click dimension, optional). */
  surface?: ClickSurface
  className?: string
  children: ReactNode
  ariaLabel?: string
  manufacturerUrl?: string
  amazonOffer?: DatedAmazonOffer
  preserveLabel?: boolean
  coolblue?: readonly CoolblueOffer[]
}

function AmazonAnchor({ model, children, preserveLabel, ...props }: ComponentProps<'a'> & { model: string; preserveLabel?: boolean }) {
  const secondaryLabel = useAmazonSecondaryLabel()
  const secondary = preserveLabel ? null : secondaryLabel
  return <RegionalAmazonLink {...props} model={model} aria-label={secondary ? secondary + ' – ' + model : props['aria-label']}>{secondary ?? children}</RegionalAmazonLink>
}

/**
 * Client-side wrapper around an affiliate `<a>` that fires a
 * `click_affiliate` analytics event on click.
 *
 * Safe to import from both Server Components and Client Components —
 * Next.js will hydrate just this subtree on the client while the rest
 * of the parent (including async JSON-LD) stays on the server.
 *
 * Always renders `target="_blank" rel="sponsored nofollow noopener noreferrer"`
 * so Amazon affiliate compliance and security are baked in — callers
 * just pass the href, tracking metadata (placement included), and
 * presentation classes.
 */
export default function AffiliateLink({
  href,
  asin,
  productName,
  priceNumeric,
  position,
  location,
  lang,
  className,
  children,
  ariaLabel,
  placement,
  surface,
  manufacturerUrl,
  preserveLabel,
  coolblue,
}: AffiliateLinkProps) {
  if (!href) return null

  const link = (
    <AmazonAnchor
      model={productName}
      preserveLabel={preserveLabel}
      href={href}
      target="_blank"
      rel="sponsored nofollow noopener noreferrer"
      aria-label={ariaLabel}
      data-aff-placement={placement}
      onClick={() =>
        trackAffiliateClick({ asin, productName, priceNumeric, position, location, lang, placement, surface, url: href })
      }
      className={className}
    >
      {children}
    </AmazonAnchor>
  )
  if (!coolblue?.length && !['category_picks', 'product_card', 'comparison_table', 'comparator', 'smart_kitchen', 'article_inline', 'article_bottom'].includes(location)) return link
  return (
    <BrandOfferLink model={productName} lang={lang} manufacturerUrl={manufacturerUrl} position={position}
      slot={location === 'comparison_table' && placement === 'market_page' ? 'table' : placement} coolblue={coolblue}>
      {link}
    </BrandOfferLink>
  )
}
