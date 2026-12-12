import { expect, test } from '@playwright/test'
import { AMAZON_UK_DIRECT, amazonMarket } from '../lib/amazon'

const PATHS = [
  '/en', '/en/guides/airfryers', '/en/comparateur', '/en/confort-air/chauffages-appoint',
  '/en/entretien-maison/aspirateurs-robots', '/en/guides/probleme/laveur-vitres-traces',
  '/en/cuisine-connectee/prises-connectees',
]

test.use({ javaScriptEnabled: false, viewport: { width: 390, height: 844 } })

for (const path of PATHS) {
  test('serves distinct safe US and GB offers in the original HTML on ' + path, async ({ page }) => {
    for (const country of ['US', 'GB'] as const) {
      await page.setExtraHTTPHeaders({ 'x-vercel-ip-country': country, DNT: '1' })
      const response = await page.goto(path)
      expect(response?.status()).toBe(200)
      expect(response?.headers()['cache-control']).toContain('no-store')
      expect(new URL(page.url()).pathname).toBe(path)
      await expect(page.locator('link[rel=canonical]')).toHaveAttribute('href', 'https://homenura.com' + path)
      const links = await page.locator('main a[href*="amazon."][href*="tag="]').evaluateAll((anchors) =>
        anchors.map((anchor) => (anchor as HTMLAnchorElement).href),
      )
      expect(links.length).toBeGreaterThan(0)
      const market = country === 'US' ? amazonMarket('us') : AMAZON_UK_DIRECT
      const urls = links.map((href) => new URL(href))
      expect([...new Set(urls.map((url) => [url.origin, url.searchParams.get('tag')].join('|')))])
        .toEqual([market.baseUrl + '|' + market.tag])
      if (country === 'US') {
        expect(urls.every((url) => url.pathname === '/s' && !!url.searchParams.get('k'))).toBe(true)
        await expect(page.locator('[data-amazon-verified-price]')).toHaveCount(0)
        if (path === '/en' || path === '/en/guides/airfryers') {
          const names = urls.map((url) => url.searchParams.get('k'))
          expect(names).toContain('Ninja DoubleStack XL 2-Basket Air Fryer (SL401)')
          expect(names).toContain('T-fal Easy Fry Max 5L Air Fryer (EY245B50)')
        }
      }
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(390)
    }
  })
}

test('the US Christmas guide cites Amazon’s public delivery explanation', async ({ request }) => {
  const response = await request.get('/us/christmas-gifts')
  expect(response.status()).toBe(200)
  const html = await response.text()
  expect(html).toContain('https://www.aboutamazon.com/news/amazon-prime/amazon-same-day-delivery')
  expect(html).not.toContain('digprjsurvey.amazon.com')
})
