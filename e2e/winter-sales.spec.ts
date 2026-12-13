import { expect, test } from '@playwright/test'
import { JANUARY_DEALS_LOCALES } from '../lib/i18n'
import { AMAZON_UK_DIRECT, amazonMarket } from '../lib/amazon'
import { januaryGuidesArePublished } from '../lib/gift-guides/seasonal-dates'

const routes = [
  { lang: 'fr', path: '/fr/soldes-hiver' },
  ...JANUARY_DEALS_LOCALES.map((lang) => ({ lang, path: '/' + lang + '/january-deals' })),
  { lang: 'ca', path: '/ca/boxing-day' },
] as const

test('winter selections follow the publication date and use the exact market links', async ({ request }) => {
  const active = januaryGuidesArePublished()
  for (const { lang, path } of routes) {
    const response = await request.get(path, { headers: lang === 'en' ? { 'x-vercel-ip-country': 'GB' } : undefined })
    if (!active && lang !== 'ca') {
      expect(response.status(), path).toBe(404)
      continue
    }
    expect(response.status(), path).toBe(200)
    const html = await response.text()
    expect(html).toContain('rel="canonical" href="https://homenura.com' + path + '"')
    if (!active) {
      expect(html).not.toContain('data-gift-products')
      continue
    }
    expect(html).toContain('data-gift-products')
    const amazon = [...html.matchAll(/href="(https:\/\/www\.amazon\.[^"]+tag=[^"]+)"/g)]
      .map(([, link]) => new URL(link.replaceAll('&amp;', '&')))
    expect(amazon.length, path).toBeGreaterThan(0)
    const market = lang === 'en' ? AMAZON_UK_DIRECT : amazonMarket(lang)
    for (const url of amazon) {
      expect(url.origin).toBe(market.baseUrl)
      expect(url.searchParams.get('tag')).toBe(market.tag)
    }
    for (const schema of html.matchAll(/<script type="application\/ld\+json"[^>]*>(.*?)<\/script>/g)) {
      expect(schema[1]).not.toMatch(/"(?:price|priceCurrency|offers)"\s*:/i)
    }
  }
})
