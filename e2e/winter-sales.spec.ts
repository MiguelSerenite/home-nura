import { expect, test } from '@playwright/test'
import { JANUARY_DEALS_LOCALES } from '../lib/i18n'
import { AMAZON_UK_DIRECT, amazonMarket } from '../lib/amazon'
import { januaryGuidesArePublished } from '../lib/gift-guides/seasonal-dates'

const routes = [
  { lang: 'fr', path: '/fr/soldes-hiver' },
  ...JANUARY_DEALS_LOCALES.map((lang) => ({ lang, path: '/' + lang + '/january-deals' })),
  { lang: 'ca', path: '/ca/boxing-day' },
] as const

test('the public sitemap and gift view agree on the seasonal URLs', async ({ request }) => {
  const active = januaryGuidesArePublished()
  for (const path of ['/sitemap.xml', '/sitemap-cadeaux.xml']) {
    const response = await request.get(path, { maxRedirects: 0 })
    expect(response.status(), path).toBe(200)
    expect(response.headers()['content-type']).toContain('application/xml')
    const xml = await response.text()
    for (const guide of routes) {
      const loc = '<loc>https://homenura.com' + guide.path + '</loc>'
      expect(xml.split(loc).length - 1, path + ' ' + guide.path).toBe(active || guide.lang === 'ca' ? 1 : 0)
    }
  }
})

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
    expect(html).toContain('data-amazon-disclosure')
    expect(html).toContain('data-gift-category-link')
    expect(html).not.toContain('href="/' + lang + '/black-friday"')
    const datedPrices = [...html.matchAll(/data-amazon-verified-price[^>]*>[\s\S]*?<time datetime="([^"]+)"/gi)]
    expect(datedPrices.length).toBe((html.match(/data-amazon-verified-price="[^"]*"/g) ?? []).length)
    for (const [, timestamp] of datedPrices) {
      const age = Date.now() - Date.parse(timestamp)
      expect(age, path).toBeGreaterThanOrEqual(0)
      expect(age, path).toBeLessThan(24 * 3600_000)
    }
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

test('the home seasonal banner switches to the winter guide in each locale', async ({ page }) => {
  test.setTimeout(90_000)
  for (const { lang, path } of routes) {
    await page.clock.setFixedTime(new Date('2026-12-25T23:01:00Z'))
    await page.goto('/' + lang)
    const banner = page.locator('[data-home-seasonal-banner]')
    await expect(banner.locator('a[href="' + path + '"]')).toBeVisible()
    await expect(banner.locator('a[href="/' + lang + '/christmas-gifts"]')).toHaveCount(0)
  }
})
