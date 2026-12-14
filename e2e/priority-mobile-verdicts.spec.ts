import { expect, test } from '@playwright/test'

const promoted = [
  '/fr/blog/balance-cuisine-connectee-comparatif',
  '/en/blog/alarme-exterieure-detecteur-jardin',
  '/es/blog/mejor-aire-acondicionado-bajo-consumo',
  '/nl/blog/robot-cuiseur-connecte-comparatif',
]

for (const path of promoted) {
  test('shows the verdict and buying button in the first mobile screen ' + path, async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 })
    await page.goto(path)
    await page.evaluate(() => document.fonts.ready)
    const verdict = page.locator('section[aria-labelledby="quick-answer-title"]').first()
    const heading = verdict.locator('h2')
    const button = verdict.locator('a[data-aff-placement="quick_answer"][rel~="sponsored"]:not([aria-hidden="true"]):visible').first()
    await expect(heading).toBeInViewport({ ratio: 1 })
    await expect(button).toBeInViewport({ ratio: 1 })
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(390)
  })
}
