import { expect, test } from '@playwright/test'
import reviews from '../data/editorial-reviews.json'

const cases = [
  ['/fr/blog/comparatif-robot-aspirateur-laveur', ['4,2 cm', '15 mm', '10 mm']],
  ['/fr/blog/robot-cuiseur-connecte-comparatif', ['2,4 L', 'HF938E00', '600 ml']],
  ['/en/blog/robot-cuiseur-connecte-comparatif', ['2.4 litres', '190 g', 'separate scale']],
  ['/fr/blog/eclairage-connecte-comparatif', ['Tapo L535E', 'Bluetooth', '2,4 GHz']],
  ['/en/blog/eclairage-connecte-comparatif', ['L535B', 'H6008', '255 lumens']],
  ['/de/guides/probleme/balai-aspirateur-led-clignote', ['RH7A35E0', 'Rowenta X-Force Flex']],
  ['/es/guides/probleme/balai-aspirateur-led-clignote', ['RH7A35E0', 'Rowenta X-Force Flex']],
] as const

for (const [path, expected] of cases) {
  test('reviewed content and sources on mobile ' + path, async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 })
    const response = await page.goto(path)
    expect(response?.status()).toBe(200)
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', 'https://homenura.com' + path)
    await expect(page.locator('h1')).toHaveCount(1)
    const problem = path.includes('/probleme/')
    const schemas = (await page.locator('script[type="application/ld+json"]').allTextContents()).map(s => JSON.parse(s))
    const article = schemas.find(s => s['@type'] === (problem ? 'TechArticle' : 'Article'))
    expect(article.dateModified).toBe(reviews[path])
    for (const text of expected) await expect(page.locator('main')).toContainText(text)
    if (problem) {
      await expect(page.locator('#diagnostic a[href*="rowenta."]')).toHaveAttribute('href', /\/csp\/7211005469$/)
      if (path.startsWith('/de/')) {
        await expect(page.locator('nav[aria-label="Breadcrumb"] a[href="/de"]')).toHaveText('Startseite')
        const trail = schemas.find(s => s['@type'] === 'BreadcrumbList')
        expect(trail.itemListElement[0].name).toBe('Startseite')
      }
      expect(article.description).toContain('Rowenta X-Force Flex')
    } else {
      const table = page.locator('article table').filter({ has: page.locator('th[scope="row"] a') }).first()
      await expect(table.locator('caption')).toBeVisible()
      await expect(table.locator('tbody th[scope="row"]')).toHaveCount(3)
      await expect(table.locator('th a[rel~="sponsored"]')).toHaveCount(0)
      await expect(table.locator('th a[href^="https://"]').first()).toBeVisible()
      if (path === '/en/blog/robot-cuiseur-connecte-comparatif') {
        await expect(page.locator('main')).not.toContainText('built-in scales let you weigh straight into the bowl')
      }
    }
    await page.evaluate(() => document.fonts.ready)
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(390)
  })
}
