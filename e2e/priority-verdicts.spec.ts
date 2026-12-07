import { expect, test } from '@playwright/test'

const CASES = [
  { path: '/en/blog/ninja-vs-philips-quel-choisir', country: 'GB' },
  { path: '/en/blog/ninja-vs-philips-quel-choisir', country: 'US' },
  { path: '/it/blog/ninja-vs-philips-quel-choisir', country: 'IT' },
  { path: '/fr/blog/station-meteo-connectee-comparatif', country: 'FR' },
]

for (const { path, country } of CASES) {
  test('The buying verdict appears in the first mobile screen: ' + path + ' ' + country, async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 })
    await page.setExtraHTTPHeaders({ 'x-vercel-ip-country': country, DNT: '1' })
    expect((await page.goto(path))?.ok()).toBe(true)
    const verdict = page.locator('section[aria-labelledby=quick-answer-title]')
    await expect(verdict).toHaveCount(1)
    const button = verdict.locator('a[data-aff-placement=quick_answer]:visible:not([aria-hidden=true])').first()
    await expect(button).toBeVisible()
    await expect(button).toBeInViewport()
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(390)
  })
}
