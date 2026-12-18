import { expect, test } from '@playwright/test'

const promoted = [
  '/fr/blog/balance-cuisine-connectee-comparatif',
  '/en/blog/alarme-exterieure-detecteur-jardin',
  '/es/blog/mejor-aire-acondicionado-bajo-consumo',
  '/nl/blog/robot-cuiseur-connecte-comparatif',
  '/en/blog/comparatif-robot-aspirateur-laveur',
  '/en/blog/batterie-domestique-stockage-solaire',
  '/it/blog/serrure-connectee-guide',
  '/de/guides/airfryers',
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

for (const path of [
  '/de/vs/thermomix-oder-monsieur-cuisine',
  '/pl/entretien-maison/aspirateurs-robots',
]) {
  test('shows an eligible buying option in the first mobile screen ' + path, async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 })
    await page.goto(path)
    await page.evaluate(() => document.fonts.ready)
    const button = page.locator('main a[data-aff-placement][rel~="sponsored"]:not([aria-hidden="true"]):visible').first()
    await expect(button).toBeInViewport({ ratio: 1 })
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(390)
  })
}

for (const [path, country, maximum] of [
  ['/it/blog/station-meteo-connectee-comparatif', 'IT', 637],
  ['/en/blog/robot-cuiseur-connecte-comparatif', 'GB', 683],
  ['/en/blog/waermepumpentrockner-vergleich', 'GB', 637],
] as const) {
  test('restores the December mobile offer position on ' + path, async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 })
    await page.setExtraHTTPHeaders({ 'x-vercel-ip-country': country, DNT: '1' })
    expect((await page.goto(path))?.ok()).toBe(true)
    await page.evaluate(() => document.fonts.ready)
    const button = page.locator('header a[data-aff-placement="quick_answer"]:visible:not([aria-hidden=true])').first()
    await expect(button).toBeVisible()
    const bounds = await button.boundingBox()
    expect(bounds!.y + bounds!.height).toBeLessThanOrEqual(maximum)
    await expect(page.locator('header time').first()).toBeVisible()
    await expect(page.locator('[data-amazon-disclosure]').first()).toBeAttached()
  })
}
