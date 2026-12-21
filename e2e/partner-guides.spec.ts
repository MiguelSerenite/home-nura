import { expect, test } from '@playwright/test'

const guides = [
  ['/fr/guides/narwal-flow-freo-z10-ultra-flow-2', 3],
  ['/fr/guides/eufy-solocam-s340-e340-s3-pro', 3],
  ['/de/vs/delonghi-magnifica-evo-oder-philips-3300', 2],
  ['/de/vs/anker-solix-solarbank-3-oder-c1000-gen-2', 2],
  ['/fr/guides/station-meteo-vevor', 3],
] as const

for (const [path, models] of guides) {
  test('reader choice at 390px ' + path, async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 })
    await page.route('**/api/merchant-offers/**', (route) => route.fulfill({ json: {} }))
    await page.goto(path)
    await expect(page.locator('h1')).toHaveCount(1)
    const body = await page.locator('main section[aria-labelledby^="section-"] p').allTextContents()
    expect(body.join(' ').split(/\s+/).filter((w) => /\p{L}/u.test(w)).length).toBeGreaterThanOrEqual(1800)
    const top = page.locator('#answer a[href*="amazon.fr/"]')
    await expect(top).toBeInViewport({ ratio: 1 })
    await expect(page.locator('#picks a[href*="amazon.fr/"]')).toHaveCount(models)
    await expect(page.locator('#comparison a[href*="amazon.fr/"]')).toHaveCount(models)
    await expect(page.locator('#answer [data-amazon-disclosure]')).toBeVisible()
    if (path.startsWith('/fr/')) {
      await expect(page.locator('#picks a[href*="awin1.com/"][rel~="sponsored"][rel~="nofollow"]')).toHaveCount(models)
      await expect(page.locator('#comparison a[href*="awin1.com/"]').first()).toHaveAttribute('href', /_table_1/)
    }
    const schema = await page.locator('script[type="application/ld+json"]').allTextContents()
    expect(schema.join('')).not.toMatch(/"(price|offers|aggregateRating)"\s*:/)
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(390)
  })
}
