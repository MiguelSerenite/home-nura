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

test('Italian Ninja–Philips has an above-the-fold offer, revision date, contents and model identifiers', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 723 })
  await page.setExtraHTTPHeaders({ 'x-vercel-ip-country': 'IT', DNT: '1' })
  const response = await page.goto('/it/blog/ninja-vs-philips-quel-choisir')
  expect(response?.ok()).toBe(true)
  await page.evaluate(() => document.fonts.ready)
  const first = page.locator('main a[rel~="sponsored"]:visible:not([aria-hidden=true])').first()
  await expect(first).toHaveAttribute('href', /amazon\.it/)
  const button = await first.boundingBox()
  expect(button).not.toBeNull()
  expect(button!.y + button!.height).toBeLessThan(723)
  const toc = page.getByRole('navigation', { name: 'Indice del confronto' })
  const anchors = await toc.getByRole('link').evaluateAll((links) => links.map((link) => link.getAttribute('href')!))
  expect(anchors).toHaveLength(6)
  for (const selector of anchors) await expect(page.locator(selector)).toHaveCount(1)
  await expect(page.locator('header time[datetime="2026-12-07"]')).toBeInViewport()
  const schemas = (await page.locator('script[type="application/ld+json"]').allTextContents()).map((value) => JSON.parse(value))
  expect(schemas.find((schema) => schema['@type'] === 'Article').dateModified).toBe('2026-12-07')
  const products = schemas.find((schema) => schema['@type'] === 'ItemList').itemListElement.map((entry: { item: unknown }) => entry.item)
  expect(products).toMatchObject([
    { '@type': 'Product', mpn: 'AF500EU' },
    { '@type': 'Product', mpn: 'HD9270/90' },
    { '@type': 'Product', mpn: 'HD9880/90' },
  ])
  expect(products.some((item: Record<string, unknown>) => item.offers || item.review || item.aggregateRating)).toBe(false)
})
