import { expect, test } from '@playwright/test'
import reviews from '../data/editorial-reviews.json'

const guides = [
  ['/en/securite-maison/detecteurs-fumee-co', 'Scottish kitchen', 'www.gov.scot'],
  ['/en/blog/detecteur-fumee-connecte-comparatif', 'No alarm-to-alarm interconnection', 'helpcenter.netatmo.com'],
  ['/en/securite-maison/detecteurs-mouvement', 'Thread border router', 'www.aqara.com'],
  ['/en/confort-air/climatiseurs-mobiles', '1,005 W', 'www.meaco.com'],
] as const

for (const [path, detail, source] of guides) {
  test('UK buying guide ' + path, async ({ page }) => {
    await page.setExtraHTTPHeaders({ 'x-vercel-ip-country': 'GB', DNT: '1' })
    await page.setViewportSize({ width: 1440, height: 900 })
    expect((await page.goto(path))?.status()).toBe(200)
    await expect(page.locator('link[rel=canonical]')).toHaveAttribute('href', 'https://homenura.com' + path)
    await expect(page.locator('meta[name=robots][content*=noindex]')).toHaveCount(0)
    await expect(page.locator('h1')).toHaveCount(1)
    await expect(page.locator('body')).toContainText(detail)
    await expect(page.locator('a[href^="https://' + source + '/"]:not([rel~="sponsored"])').first()).toBeVisible()
    const schemas = (await page.locator('script[type="application/ld+json"]').allTextContents()).map(s => JSON.parse(s))
    expect(schemas.find(s => s['@type'] === 'Article')?.dateModified).toBe(reviews[path])
    if (!path.includes('/blog/')) {
      const shortcut = page.locator('nav a[href="#buying-checks"]')
      await expect(shortcut).toBeInViewport()
      await shortcut.click()
      await expect(page.locator('#buying-checks')).toBeInViewport()
      await expect(page.locator('section[data-uk-search-guide]')).toHaveCount(1)
    }
    await page.setViewportSize({ width: 390, height: 844 })
    await page.evaluate(() => document.fonts.ready)
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(390)
  })
}

test('UK buying guide cooling cost uses electrical input and whole days', async ({ page }) => {
  await page.goto(guides[3][0])
  const result = page.locator('[data-uk-search-guide] output')
  await expect(result).toHaveText('£30.15 total · 120.60 kWh')
  await page.getByLabel('Electrical input (W)').fill('750')
  await page.getByLabel('Hours per day').fill('2.5')
  await page.getByLabel('Days', { exact: true }).fill('10')
  await page.getByLabel('Unit rate (p/kWh)').fill('20')
  await expect(result).toHaveText('£3.75 total · 18.75 kWh')
  for (const days of ['2.5', '0', '367', '']) {
    await page.getByLabel('Days', { exact: true }).fill(days)
    await expect(result).toContainText('Enter a positive input')
  }
  await page.getByLabel('Days', { exact: true }).fill('30')
  await page.getByLabel('Hours per day').fill('25')
  await expect(result).toContainText('Enter a positive input')
})
