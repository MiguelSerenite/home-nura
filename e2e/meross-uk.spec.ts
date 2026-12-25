import { expect, test } from '@playwright/test'
import { MEROSS_UK_PRODUCTS } from '../lib/merchant-offers/meross-uk'

test.use({ viewport: { width: 390, height: 844 }, extraHTTPHeaders: { DNT: '1', 'x-vercel-ip-country': 'GB' } })
const endpoint = '**/api/merchant-offers/brand/107077'
const section = 'section[aria-labelledby="meross-uk"]'
const partner = 'a[href*="awinmid=107077"]'

for (const product of MEROSS_UK_PRODUCTS) {
  const productPath = product.path + '?variant=' + product.variantId + '&country=GB&currency=GBP'
  for (const path of product.pages) {
    test('UK Amazon followed by the exact Meross variant on ' + path, async ({ page }) => {
      const offer = { name: product.names[0], price: '24.99 GBP', checkedAt: new Date().toISOString(), stock: 'in' }
      await page.route(endpoint, (r) => r.fulfill({ json: { [productPath]: offer } }))
      await page.goto(path)
      const box = page.locator(section)
      const brand = box.locator(partner)
      await expect(brand).toBeVisible()
      await expect(brand).toHaveAttribute('rel', /sponsored nofollow/)
      await expect(brand).toHaveAttribute('data-aff-placement', 'brand_offer')
      await expect(box.locator('[data-merchant-primary]')).toHaveCount(0)
      await expect(box.locator('a').first()).toHaveAttribute('href', /amazon\.co\.uk.*homenurauk-21/)
      const amazon = new URL((await box.locator('a').first().getAttribute('href'))!)
      expect(amazon.searchParams.get('k')).toBe(product.names[0])
      const url = new URL((await brand.getAttribute('href'))!)
      expect(url.origin + url.pathname).toBe('https://www.awin1.com/cread.php')
      expect(url.searchParams.get('awinaffid')).toBe('1255925')
      expect(url.searchParams.get('ued')).toBe('https://shop.meross.com' + productPath)
      expect(url.searchParams.get('clickref')).toMatch(/^homenura_en_.+_brand_offer/)
      await expect(box.locator('time')).toHaveAttribute('datetime', offer.checkedAt)
      await expect(box).toContainText(offer.price)
      await expect(box).toContainText('Paid link')
      expect((await page.locator('script[type="application/ld+json"]').allTextContents()).join('')).not.toContain(offer.price)
    })
  }
}
const plug = MEROSS_UK_PRODUCTS[0]
for (const country of ['US', 'CA', 'FR', 'IE']) {
  test('no UK selection or Meross requests for ' + country, async ({ page }) => {
    let count = 0
    await page.setExtraHTTPHeaders({ DNT: '1', 'x-vercel-ip-country': country })
    await page.route(endpoint, (route) => { count++; return route.fulfill({ json: {} }) })
    await page.goto(plug.pages[0])
    await expect(page.locator('main h1')).toBeVisible()
    await expect(page.locator(section)).toHaveCount(0)
    await expect(page.locator(partner)).toHaveCount(0)
    expect(count).toBe(0)
  })
}

test('UK Amazon remains available when the Meross proof expires', async ({ page }) => {
  await page.clock.install({ time: new Date('2026-12-25T09:00:00Z') })
  const offer = { name: plug.names[0], price: '24.99 GBP', checkedAt: '2026-12-24T09:01:00Z', stock: 'in' }
  await page.route(endpoint, (r) => r.fulfill({ json: { [plug.path + plug.query]: offer } }))
  await page.goto(plug.pages[0])
  await expect(page.locator(partner)).toBeVisible()
  await page.clock.fastForward(61000)
  await expect(page.locator(partner)).toHaveCount(0)
  await expect(page.locator(section).locator('a').first()).toHaveAttribute('href', /amazon\.co\.uk.*homenurauk-21/)
})
