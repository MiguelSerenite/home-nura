import { expect, test } from '@playwright/test'
import { AMAZON_UK_DIRECT, amazonMarket } from '../lib/amazon'
import reviews from '../data/editorial-reviews.json'

const markets = [
  ['en', 'GB', 'en-GB'],
  ['it', 'IT', 'it-IT'],
  ['nl', 'NL', 'nl-NL'],
  ['sv', 'SE', 'sv-SE'],
] as const

test.use({ javaScriptEnabled: false, viewport: { width: 1366, height: 768 } })

for (const [lang, country, locale] of markets) {
  test('Ninja vs Philips buying advice and offer references in ' + country, async ({ page }) => {
    const path = `/${lang}/blog/ninja-vs-philips-quel-choisir` as const
    await page.setExtraHTTPHeaders({ 'x-vercel-ip-country': country, DNT: '1' })
    expect((await page.goto(path))?.ok()).toBe(true)
    await expect(page.locator('link[rel=canonical]')).toHaveAttribute('href', 'https://homenura.com' + path)
    await expect(page.locator('h1')).toHaveCount(1)
    await expect(page.locator('article header time').first()).toHaveAttribute('datetime', reviews[path])
    await expect(page.locator(`article a[href="https://www.home.id/${locale}/NA330"]`).first()).toBeVisible()
    const picks = page.locator('header section[aria-labelledby=quick-answer-title] ol > li')
    await expect(picks).toHaveCount(3)
    const { baseUrl, tag } = country === 'GB' ? AMAZON_UK_DIRECT : amazonMarket(lang)
    const destinations = country === 'GB'
      ? ['/dp/B09BZR9JFG', '/s', '/dp/B0C9JD2B4D']
      : ['/dp/B0CFL49C1J', '/dp/B0D9S9Y16Y', '/dp/B0D67569TZ']
    for (const [index, destination] of destinations.entries()) {
      const offer = picks.nth(index).locator(`a[href^="${baseUrl}/"][data-aff-placement=quick_answer]:not([aria-hidden=true])`)
      await expect(offer).toBeVisible()
      await expect(offer).toHaveAttribute('rel', /\bsponsored\b/)
      const url = new URL((await offer.getAttribute('href'))!)
      expect(url.pathname).toBe(destination)
      expect(url.searchParams.get('tag')).toBe(tag)
      if (country === 'GB') {
        await expect(picks.nth(index)).toContainText(['AF400UK', 'NA352/00', 'AF500UK'][index])
        if (index === 1) expect(url.searchParams.get('k')).toBe('Philips NA352/00 Dual Basket 9 L')
      }
      if (index === 0) await expect(offer).toBeInViewport()
      if (lang === 'it') await expect(picks.nth(index)).toContainText(['AF500EU', 'NA330/00', 'HD9876/90'][index])
    }
    if (lang === 'en') {
      const table = page.getByRole('table', { name: /Stacked air fryers/ })
      await expect(table.getByRole('row', { name: /NA462/ })).toContainText('23.3 × 46.9 × 39.9 cm')
      await expect(table.getByRole('row', { name: /SL400UK/ })).toContainText('28 × 47 × 38.5 cm')
    }
    if (lang === 'nl' || lang === 'sv') {
      await expect(page.locator('article h1 + p')).toContainText('NA352/00')
      await expect(page.locator('article a[href="#quick-answer-title"]')).toBeVisible()
      await expect(page.locator('table th a[href$="/NA352_00"]')).toHaveCount(1)
    }
  })
}
