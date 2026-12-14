import { expect, test } from '@playwright/test'
import reviews from '../data/editorial-reviews.json'

const pages = [
  ['/fr/blog/station-meteo-connectee-comparatif', ['WS69', '100 litres', 'WS90']],
  ['/it/blog/station-meteo-connectee-comparatif', ['WS69', 'terrazzo', 'WS90']],
  ['/en/blog/waermepumpentrockner-vergleich', ['WQG245A0GB', '£39.50', '£6.50']],
  ['/fr/blog/capteur-sol-humidite-jardin', ['1867-20', '19040-20', '16 capteurs']],
  ['/fr/blog/balance-cuisine-connectee-comparatif', ['ES-SNS01', 'Gennec', '13,8 kg']],
  ['/en/blog/comparatif-smart-plugs-mesure-energie', ['Tapo P110M', '43.8 kWh', '£3.65']],
  ['/en/blog/serrure-connectee-guide', ['Nuki Remote Access', 'one-off', 'Matter']],
  ['/en/blog/station-meteo-connectee-comparatif', ['WS69', '96 litres', 'WS90']],
  ['/de/blog/station-meteo-connectee-comparatif', ['WS69', 'Zusatzmodule', 'WS90']],
] as const

for (const [path, checks] of pages) {
  test('Household guide, sources and mobile layout ' + path, async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 })
    const country = path.startsWith('/en/') ? 'GB' : path.slice(1, 3).toUpperCase()
    await page.setExtraHTTPHeaders({ 'x-vercel-ip-country': country, DNT: '1' })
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
    if (path.includes('smart-plugs')) {
      const offer = page.locator('header a[data-aff-placement="quick_answer"]:visible:not([aria-hidden=true])').first()
      const url = new URL((await offer.getAttribute('href'))!)
      expect(url.hostname).toBe('www.amazon.co.uk')
      expect(url.searchParams.get('k')).toContain('Tapo P110 UK')
      expect(schemas.find(s => s['@type'] === 'ItemList').itemListElement[0].name).toContain('P110')
    }
  })
}

test('Dryer costs use 100-cycle figures and pence, including zero and incomplete input', async ({ page }) => {
  await page.goto('/en/blog/waermepumpentrockner-vergleich')
  const cost = page.locator('output')
  await expect(cost).toContainText('£39.50')
  await page.getByLabel('kWh per 100 cycles').fill('92')
  await expect(cost).toContainText('£46.00')
  await page.getByLabel('Loads per year').fill('1.5')
  await expect(cost).toContainText('whole loads')
  await page.getByLabel('Loads per year').fill('0')
  await expect(cost).toContainText('£0.00')
  await page.getByLabel('Unit rate').fill('')
  await expect(cost).toContainText('Enter a value')
})

test('Plug costs use seven days of readings and a 365-day year', async ({ page }) => {
  await page.goto('/en/blog/comparatif-smart-plugs-mesure-energie')
  const cost = page.locator('output')
  await expect(cost).toContainText('£10.95')
  await page.getByLabel('kWh in seven days').fill('7')
  await page.getByLabel('Unit rate').fill('30')
  await expect(cost).toContainText('£109.50')
  await page.getByLabel('Unit rate').fill('-1')
  await expect(cost).toContainText('Enter a value')
})
