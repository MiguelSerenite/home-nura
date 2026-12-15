import { expect, test } from '@playwright/test'
import reviews from '../data/editorial-reviews.json'

const guides = [
  ['/fr/blog/cafetiere-connectee-guide', ['EXAM440.55.B', 'Wi-Fi Connect V2', '250 g']],
  ['/en/blog/cafetiere-connectee-guide', ['EXAM440.55.B', 'Wi-Fi Connect V2', '250 g']],
  ['/fr/blog/deshumidificateur-connecte-guide', ['8,50 L', '0,828 kWh', '0,29 kg']],
  ['/en/blog/deshumidificateur-connecte-guide', ['8.50 litres', '0.828 kWh', '20.7p']],
  ['/en/blog/robot-lave-vitre-comparatif', ['30 × 40 cm', '22.5 cm', '110 minutes']],
  ['/fr/blog/robot-lave-vitre-comparatif', ['30 × 40 cm', '22,5 cm', '110 minutes']],
  ['/fr/blog/sonnette-video-sans-abonnement', ['15 heures', '512 Go', '10 minutes']],
  ['/fr/blog/traceur-objets-connecte-comparatif', ['26.2.1', '3 Go', 'Google Find Hub']],
  ['/en/blog/centrale-vapeur-comparatif', ['190 g/min', '700 g', '200 ml']],
] as const

for (const [path, checks] of guides) {
  test('Buying checks and sources on mobile ' + path, async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 })
    await page.setExtraHTTPHeaders({ 'x-vercel-ip-country': path.startsWith('/en/') ? 'GB' : 'FR', DNT: '1' })
    expect((await page.goto(path))?.status()).toBe(200)
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', 'https://homenura.com' + path)
    const schemas = (await page.locator('script[type="application/ld+json"]').allTextContents()).map(s => JSON.parse(s))
    const article = schemas.find(s => s['@type'] === 'Article')
    expect(article.dateModified).toBe(reviews[path])
    await expect(page.locator('h1')).toHaveCount(1)
    await expect(page.locator('article header')).toContainText(article.description)
    const table = page.locator('article table').filter({ has: page.locator('th[scope="row"] a') }).first()
    await expect(table.locator('caption')).toBeVisible()
    await expect(table.locator('tbody th[scope="row"] a[href^="https://"]')).toHaveCount(3)
    await expect(table.locator('th a[rel~="sponsored"]')).toHaveCount(0)
    for (const phrase of checks) await expect(page.locator('main')).toContainText(phrase)
    await page.evaluate(() => document.fonts.ready)
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(390)
  })
}

for (const locale of ['fr', 'en']) {
  test('Winbot pane check handles decimals, rotation and invalid input ' + locale, async ({ page }) => {
    await page.goto('/' + locale + '/blog/robot-lave-vitre-comparatif')
    const form = page.locator('section[aria-labelledby="pane-size"]')
    const width = form.getByLabel(/Largeur|Width/)
    const height = form.getByLabel(/Hauteur|Height/)
    const result = form.locator('output')
    const pass = /Dimensions minimales atteintes|Minimum dimensions met/
    const fail = /Carreau trop petit|Pane too small/
    const invalid = /Indiquez|Enter two/
    await expect(result).toHaveText(invalid)
    await width.fill('30')
    await height.fill('30')
    await expect(result).toHaveText(fail)
    await height.fill('40')
    await expect(result).toHaveText(pass)
    await width.fill('41,5')
    await height.fill('30')
    await expect(result).toHaveText(pass)
    await height.fill('29.9')
    await expect(result).toHaveText(fail)
    for (const value of ['0', '-30', '12 cm', '']) {
      await width.fill(value)
      await expect(result).toHaveText(invalid)
    }
  })
}
