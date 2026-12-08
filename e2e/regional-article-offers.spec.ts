import { expect, test } from '@playwright/test'
import { AMAZON_UK_DIRECT, amazonMarket } from '../lib/amazon'

const PATH = '/en/blog/ninja-vs-philips-quel-choisir'
const CASES = [
  { country: 'GB', market: 'en', name: '' },
  { country: 'FR', market: 'en', name: '' },
  { country: 'US', market: 'us', name: 'Models to look for in the US' },
  { country: 'CA', market: 'ca', name: 'Models to look for in Canada' },
] as const

for (const { country, market, name } of CASES) {
  test('English article offers for ' + country, async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 })
    await page.setExtraHTTPHeaders({ 'x-vercel-ip-country': country, DNT: '1' })
    const response = await page.goto(PATH)
    expect(response?.status()).toBe(200)
    expect(response?.headers()['cache-control']).toContain('no-store')
    await expect(page.locator('html')).toHaveAttribute('data-hn-country', country)
    await expect(page.locator('link[rel=canonical]')).toHaveAttribute('href', 'https://homenura.com' + PATH)
    await expect(page.getByRole('region', { name: 'In brief' })).toBeVisible()
    if (name) await expect(page.locator('section[aria-labelledby=quick-answer-title]').getByText(name, { exact: true })).toBeVisible()
    const { tag, baseUrl } = country === 'GB' ? AMAZON_UK_DIRECT : amazonMarket(market)
    const links = await page.locator('main a[rel~="sponsored"]').evaluateAll((anchors) =>
      anchors.map((anchor) => anchor.getAttribute('href')!),
    )
    expect(links.length).toBeGreaterThan(0)
    for (const href of links) {
      const url = new URL(href)
      expect(url.origin).toBe(baseUrl)
      expect(url.searchParams.get('tag')).toBe(tag)
      if (market !== 'en') {
        expect(url.pathname).toBe('/s')
        expect(url.searchParams.get('k')).toBeTruthy()
      }
    }
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(390)
  })
}

test.describe('server-selected offer markup', () => {
  test.use({ javaScriptEnabled: false })

  test('one public URL alternates between US, Canada and the UK without sharing offers', async ({ page }) => {
    for (const { country, market } of CASES) {
      await page.setExtraHTTPHeaders({ 'x-vercel-ip-country': country, DNT: '1' })
      const response = await page.goto(PATH)
      expect(response?.status()).toBe(200)
      expect(new URL(page.url()).pathname).toBe(PATH)
      const hrefs = await page.locator('main a[rel~="sponsored"]').evaluateAll((anchors) =>
        anchors.map((anchor) => anchor.getAttribute('href')!),
      )
      expect(hrefs.length).toBeGreaterThan(0)
      expect([...new Set(hrefs.map((href) => new URL(href).searchParams.get('tag')))]).toEqual([country === 'GB' ? AMAZON_UK_DIRECT.tag : amazonMarket(market).tag])
    }
  })

  test('internal variants are not public URLs', async ({ request }) => {
    for (const market of ['us', 'ca']) {
      const response = await request.get(PATH + '--hn-' + market)
      expect(response.status()).toBe(404)
      expect(response.headers()['x-robots-tag']).toBe('noindex')
    }
  })
})
