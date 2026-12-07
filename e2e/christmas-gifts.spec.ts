import { expect, test } from '@playwright/test'

const LOCALES = [
  { lang: 'us', topBudget: 'Under $200', source: 'Amazon US same-day delivery help' },
  { lang: 'en', topBudget: 'Under £200', source: 'Amazon UK help on delivery estimates when adding an item' },
  { lang: 'fr', topBudget: 'Moins de 200 €', source: 'Amazon France, calcul et affichage du délai estimé' },
  { lang: 'it', topBudget: 'Meno di 200 €' },
  { lang: 'de', topBudget: 'Unter 200 €' },
  { lang: 'es', topBudget: 'Menos de 200 €' },
  { lang: 'nl', topBudget: 'Onder 200 €' },
  { lang: 'pl', topBudget: 'Do 200 zł' },
  { lang: 'sv', topBudget: 'Under 200 kr' },
  { lang: 'ca', topBudget: 'Under CA$200' },
] as const

for (const { lang, topBudget, source } of LOCALES as readonly { lang: string; topBudget: string; source?: string }[]) {
  test('Christmas guide renders for ' + lang, async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 })
    const path = '/' + lang + '/christmas-gifts'
    expect((await page.goto(path))?.status()).toBe(200)
    await expect(page.locator('h1')).toHaveCount(1)
    await expect(page.locator('dt').filter({ hasText: topBudget })).toBeVisible()
    await expect(page.locator('#gift-delivery')).toBeVisible()
    if (source) await expect(page.getByRole('link', { name: source })).toBeVisible()
    await expect(page.locator('link[rel=canonical]')).toHaveAttribute('href', 'https://homenura.com' + path)
    expect(await page.title()).toContain('2026')
    expect((await page.title()).length).toBeLessThanOrEqual(60)
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(390)
    const categoryLinks = await page.locator('#gift-categories + ul a').evaluateAll((anchors) => anchors.map((anchor) => anchor.getAttribute('href')!))
    expect(categoryLinks).toHaveLength(7)
    for (const href of categoryLinks) expect((await page.request.get(href)).ok(), href).toBe(true)
  })
}
