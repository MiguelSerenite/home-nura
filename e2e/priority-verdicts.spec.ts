import { expect, test } from '@playwright/test'

import { PRIORITY_VERDICTS } from '../lib/blog/priority-verdicts'

const countries: Record<string, string> = { en: 'GB', fr: 'FR', it: 'IT', de: 'DE', us: 'US', ca: 'CA' }
const CASES = Object.entries(PRIORITY_VERDICTS).flatMap(([lang, slugs]) =>
  slugs.map((slug) => ({ path: `/${lang}/blog/${slug}`, country: countries[lang] })),
)
CASES.push({ path: '/en/blog/ninja-vs-philips-quel-choisir', country: 'US' })

for (const { path, country } of CASES) {
  test('The buying verdict appears in the first mobile screen: ' + path + ' ' + country, async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 })
    await page.setExtraHTTPHeaders({ 'x-vercel-ip-country': country, DNT: '1' })
    expect((await page.goto(path))?.ok()).toBe(true)
    await page.evaluate(() => document.fonts.ready)
    const verdict = page.locator('header section[aria-labelledby=quick-answer-title]')
    await expect(verdict).toHaveCount(1)
    const button = verdict.locator('a[data-aff-placement=quick_answer]:visible:not([aria-hidden=true])').first()
    await expect(button).toBeVisible()
    const bounds = await button.boundingBox()
    expect(bounds && bounds.y + bounds.height).toBeLessThanOrEqual(844)
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(390)
    await expect(page.locator('header table[data-priority-comparison] tbody tr').first()).toBeVisible()
  })
}

test('A weather comparison keeps its verdict purchase available while reading on mobile', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 })
  await page.addInitScript(() => {
    window.dataLayer = []
    document.cookie = 'homenura_cookie_consent=accepted;path=/'
    Object.defineProperty(navigator, 'doNotTrack', { get: () => '0' })
  })
  await page.goto('/fr/blog/station-meteo-connectee-comparatif')
  const verdictLink = await page.locator('a[data-aff-placement=quick_answer]:not([aria-hidden=true])').first().getAttribute('href')
  const verdict = page.locator('a[data-aff-placement=quick_answer]:not([aria-hidden=true])').first()
  const top = await verdict.evaluate((link) => window.scrollY + link.getBoundingClientRect().top)
  const sticky = page.locator('a[data-aff-placement=sticky_bar]:visible').first()
  const inPage = page.locator('a[data-aff-placement=product_block]').first()
  await page.evaluate((offset) => window.scrollTo(0, offset - 120), top)
  await expect(sticky).toHaveCount(0)
  await page.evaluate(() => {
    const verdict = document.querySelectorAll('a[data-aff-placement=quick_answer]:not([aria-hidden=true])')
    const last = verdict[verdict.length - 1]
    if (last) window.scrollBy(0, last.getBoundingClientRect().bottom + 10)
  })
  await expect(sticky).toBeVisible()
  await expect(sticky).toHaveAttribute('href', verdictLink!)
  const readingOffset = await page.evaluate(() => window.scrollY)
  const exposures = () => page.evaluate(() => window.dataLayer?.filter(({ event }) => event === 'sticky_bar_view').length)
  await expect.poll(exposures).toBe(1)
  await inPage.scrollIntoViewIfNeeded()
  await expect(sticky).toHaveCount(0)
  await page.evaluate((offset) => window.scrollTo(0, offset), readingOffset)
  await expect(sticky).toBeVisible()
  await expect.poll(exposures).toBe(1)
})

const guides = [
  ['/es/guides/brasero-electrico', 'ES'],
  ['/en/guides/best-electric-heaters-uk', 'GB'],
  ['/fr/guides/aspirateur-laveur', 'FR'],
  ['/fr/guides/couverture-chauffante', 'FR'],
  ['/en/guides/airfryers', 'GB'],
  ['/en/guides/airfryer-vs-four', 'GB'],
  ['/us/guides/airfryer-vs-four', 'US'],
  ['/en/entretien-maison/fers-centrales-vapeur', 'GB'],
]

for (const [path, country] of guides) {
  test('Shows the existing buying choice in the first mobile screen: ' + path, async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 })
    await page.setExtraHTTPHeaders({ 'x-vercel-ip-country': country, DNT: '1' })
    expect((await page.goto(path))?.ok()).toBe(true)
    await page.evaluate(() => document.fonts.ready)
    const button = page.locator('main a[data-aff-placement=quick_answer]:visible:not([aria-hidden=true])').first()
    await expect(button).toBeVisible()
    const bounds = await button.boundingBox()
    expect(bounds && bounds.y + bounds.height).toBeLessThanOrEqual(844)
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(390)
  })
}

test('Italian Ninja–Philips has an above-the-fold offer, revision date, contents and documented products', async ({ page }) => {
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
    { '@type': 'Product', name: expect.stringContaining('AF500EU'), brand: { name: 'Ninja' } },
    { '@type': 'Product', name: expect.stringContaining('HD9270/90'), brand: { name: 'Philips' } },
    { '@type': 'Product', name: expect.stringContaining('HD9880/90'), brand: { name: 'Philips' } },
  ])
  expect(products.some((item: Record<string, unknown>) => item.offers || item.review || item.aggregateRating || item.image)).toBe(false)
})

test('English Ninja–Philips explains what to check and how the selection was made', async ({ page }) => {
  await page.goto('/en/blog/ninja-vs-philips-quel-choisir')
  await expect(page.getByRole('heading', { name: /what to look for/i })).toBeVisible()
  await expect(page.getByRole('heading', { name: /how we choose/i })).toBeVisible()
  await expect(page.getByRole('link', { name: /how Home Nura compares/ })).toHaveAttribute('href', '/en/methodologie')
  await expect(page.locator('header time[datetime="2026-12-07"]')).toBeInViewport()
})
