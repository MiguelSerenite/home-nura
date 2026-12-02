'use client'

import { usePathname } from 'next/navigation'

interface WebPageJsonLdProps {
  /** Site origin, e.g. https://homenura.com (no trailing slash). */
  baseUrl: string
  /** Locale-independent part of the node: inLanguage, isPartOf, publisher. */
  node: Record<string, unknown>
}

/**
 * schema.org WebPage of the current URL, linked by @id to the WebSite and
 * Organization nodes of the layout; articles already point to it through
 * mainEntityOfPage. A client component only because layouts do not receive
 * the path: it is still rendered into the static HTML at build time, so
 * crawlers that do not run JavaScript read it.
 */
export default function WebPageJsonLd({ baseUrl, node }: WebPageJsonLdProps) {
  const url = `${baseUrl}${usePathname()}`
  const webPage = { '@context': 'https://schema.org', '@type': 'WebPage', '@id': url, url, ...node }
  return (
    <script
      type="application/ld+json"
      suppressHydrationWarning
      dangerouslySetInnerHTML={{ __html: JSON.stringify(webPage) }}
    />
  )
}
