import { test, expect } from '@playwright/test'
import reviews from '../data/editorial-reviews.json'
import { AMAZON_STORE_ID, AMAZON_UK_DIRECT } from '../lib/amazon'

const cases = [
  ['/en/blog/comparatif-smart-plugs-mesure-energie', 'GB', ['P110 UK', 'P110M UK', 'P100 UK'], 'annual-cost'],
  ['/en/blog/ninja-vs-philips-quel-choisir', 'GB', ['B09BZR9JFG', 'NA352/00', 'B0C9JD2B4D'], 'dual-basket'],
  ['/en/blog/eclairage-connecte-comparatif', 'GB', ['L535B B22', 'H6008 B22', 'L535E E27'], 'bulb-fittings'],
  ['/fr/blog/alarme-maison-sans-abonnement', 'FR', ['1875259', '51174.134.WH1', 'Ring Alarm'], 'cout-alarme'],
  ['/en/blog/serrure-connectee-guide', 'GB', ['Nuki Smart Lock Pro', 'Nuki Smart Lock Go', 'U200'], 'lock-platform'],
] as const

for (const [path, country, models, anchor] of cases) {
  for (const width of [390, 1440]) {
    test(path + ' matches its buying advice to local offers at ' + width, async ({ page }) => {
      await page.setViewportSize({ width, height: width === 390 ? 844 : 900 })
      await page.setExtraHTTPHeaders({ 'x-vercel-ip-country': country, DNT: '1' })
      expect((await page.goto(path))?.status()).toBe(200)
      await expect(page.locator('link[rel=canonical]')).toHaveAttribute('href', 'https://homenura.com' + path)
      const header = page.locator('article header')
      await expect(header.locator('h1 + p')).toBeVisible()
      await expect(header.locator('a[href="#' + anchor + '"]')).toHaveCount(1)
      await expect(page.locator('#' + anchor)).toHaveCount(1)
      const schemas = (await page.locator('script[type="application/ld+json"]').allTextContents()).map(s => JSON.parse(s))
      expect(schemas.find(s => s['@type'] === 'Article').dateModified).toBe(reviews[path])
      const items = schemas.find(s => s['@type'] === 'ItemList').itemListElement
      const rows = header.locator('section[aria-labelledby=quick-answer-title] ol > li')
      await expect(rows).toHaveCount(models.length)
      for (const [i, code] of models.entries()) {
        const row = rows.nth(i)
        await expect(row).toContainText(items[i].name.split(' — ')[0])
        const button = row.locator('a[data-aff-placement=quick_answer][href*="amazon."]:not([aria-hidden=true])')
        const url = new URL((await button.getAttribute('href'))!)
        expect(url.hostname).toBe(country === 'GB' ? 'www.amazon.co.uk' : 'www.amazon.fr')
        expect(url.searchParams.get('tag')).toBe(country === 'GB' ? AMAZON_UK_DIRECT.tag : AMAZON_STORE_ID)
        if (code !== 'U200' || url.pathname === '/s') expect(url.searchParams.get('k') ?? url.pathname).toContain(code)
        else expect(url.pathname).toBe('/dp/B0D1C75J4F')
        await expect(button).toHaveAttribute('rel', /sponsored nofollow/)
        if (i === 0) await expect(button).toBeInViewport({ ratio: 1 })
      }
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width)
    })
  }
}
