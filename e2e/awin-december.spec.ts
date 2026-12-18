import { expect, test } from '@playwright/test'

const comparison = '/blog/comparatif-robot-aspirateur-laveur'

test('shows ECOVACS UK only to GB visitors of the UK comparison', async ({ context, page, baseURL }) => {
  const links = page.locator('a[href*="awinmid=30761"]')
  await context.addCookies([{ name: 'hn_country', value: 'FR', url: baseURL! }])
  await page.goto('/en' + comparison)
  await expect(page.locator('html')).toHaveAttribute('data-hn-country', 'FR')
  await expect(links).toHaveCount(0)

  await context.addCookies([{ name: 'hn_country', value: 'GB', url: baseURL! }])
  await page.reload()
  await expect(links.first()).toBeVisible()
  expect(await links.first().getAttribute('rel')).toContain('sponsored nofollow')
  expect(new URL((await links.first().getAttribute('href'))!).searchParams.get('ued'))
    .toContain('/uk/shop/deebot-robotic-vacuum-cleaner/')
})

test('links the verified German and Dutch models and omits the refused advertisers', async ({ page }) => {
  await page.goto('/de/blog/comparatif-purificateur-air-allergie')
  await expect(page.locator('a[href*="awinmid=112902"]').first()).toBeVisible()
  await page.goto('/nl' + comparison)
  const narwal = page.locator('a[href*="awinmid=131578"]')
  await expect(narwal).toHaveCount(1)
  expect(new URL((await narwal.getAttribute('href'))!).searchParams.get('ued'))
    .toBe('https://eu.narwal.com/nl/products/flow-2-robot-vacuum-and-mop')
  await page.goto('/de' + comparison)
  await expect(page.locator('a[href*="awinmid=80048"], a[href*="awinmid=131578"]')).toHaveCount(0)
  await page.goto('/fr' + comparison)
  await expect(page.locator('a[href*="awinmid=128037"], a[href*="awinmid=30761"]')).toHaveCount(0)
})

test('loads Beatbot when the French country becomes available after hydration', async ({ context, page, baseURL }) => {
  const product = '/products/aquasense-2-pro'
  const fresh = new Date().toISOString()
  await context.addCookies([{ name: 'hn_country', value: 'ES', url: baseURL! }])
  await page.route('**/api/merchant-offers/brand/123172', async (route) => {
    await route.fulfill({ json: { [product]: { name: 'Beatbot AquaSense 2 Pro', price: 'EUR1899.00', stock: 'in', checkedAt: fresh } } })
  })
  await page.setViewportSize({ width: 390, height: 844 })
  await page.goto('/fr/outdoor-connecte/robots-piscine', { waitUntil: 'networkidle' })
  const beatbot = page.locator('a[href*="awinmid=123172"]')
  await expect(page.locator('html')).toHaveAttribute('data-hn-country', 'ES')
  await expect(beatbot).toHaveCount(0)
  await page.evaluate(() => { document.documentElement.dataset.hnCountry = 'FR' })
  await expect(beatbot.first()).toBeVisible()
  await expect(beatbot.first().locator('..')).toHaveAttribute('data-merchant-primary', 'true')
  await expect(beatbot.first().locator('..')).toHaveAttribute('data-merchant-feed-checked-at', fresh)
  await page.evaluate(() => { document.documentElement.dataset.hnCountry = 'ES' })
  await expect(beatbot).toHaveCount(0)
})
