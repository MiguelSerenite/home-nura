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

const LOCAL_SELECTIONS = [
  '/en', '/en/comparateur', '/en/cuisine-connectee/comparateur', '/en/guides/airfryers',
  '/en/guides/airfryer-vs-four', '/en/guides/best-electric-heaters-uk',
  '/en/vs/ninja-vs-tower-air-fryer', '/en/vs/shark-vs-dyson-cordless-vacuum',
  '/en/cuisine-connectee/cafetieres', '/en/christmas-gifts',
]

for (const path of LOCAL_SELECTIONS) {
  test('serves server-selected US and CA buying options, with GB preserved on ' + path, async ({ page }) => {
    for (const country of ['CA', 'GB', 'US'] as const) {
      await page.setExtraHTTPHeaders({ 'x-vercel-ip-country': country, DNT: '1' })
      const response = await page.goto(path)
      expect(response?.status()).toBe(200)
      expect(response?.headers()['cache-control']).toContain('no-store')
      await expect(page.locator('link[rel=canonical]')).toHaveAttribute('href', 'https://homenura.com' + path)
      const offers = await page.locator('main a[href*="amazon."][href*="tag="]').evaluateAll((anchors) =>
        anchors.map((anchor) => (anchor as HTMLAnchorElement).href),
      )
      expect(offers.length).toBeGreaterThan(0)
      const market = country === 'GB' ? AMAZON_UK_DIRECT : amazonMarket(country === 'US' ? 'us' : 'ca')
      expect([...new Set(offers.map((href) => {
        const url = new URL(href)
        return url.origin + '|' + url.searchParams.get('tag')
      }))]).toEqual([market.baseUrl + '|' + market.tag])
      if (country !== 'GB') {
        await expect(page.locator('[data-amazon-verified-price]')).toHaveCount(0)
        if (path === '/en/guides/airfryer-vs-four' || path === '/en/guides/airfryers') {
          expect(offers.some((href) => new URL(href).searchParams.get('k')?.includes('SL401'))).toBe(true)
          expect(offers.some((href) => new URL(href).searchParams.get('k')?.includes('SL400EU'))).toBe(false)
        }
        if (path === '/en/guides/best-electric-heaters-uk') {
          await expect(page.locator('[data-regional-market]')).toHaveAttribute('data-regional-market', country.toLowerCase())
          await expect(page.locator('#picks a[href*="tag="]')).toHaveCount(0)
        }
      }
    }
  })
}
