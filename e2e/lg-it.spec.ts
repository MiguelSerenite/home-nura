import { expect, test } from '@playwright/test'
import { LG_IT_PRODUCTS } from '../lib/merchant-offers/lg-it'

test.use({ viewport: { width: 390, height: 844 } })
const endpoint = '**/api/merchant-offers/brand/116027'
const box = 'section[aria-labelledby="lg-italia"]'

for (const product of LG_IT_PRODUCTS) {
  for (const path of product.pages) {
    test('LG Italy and Amazon offer the same full model on ' + path, async ({ context, page, baseURL }) => {
      await context.addCookies([{ name: 'hn_country', value: 'IT', url: baseURL! }])
      const offer = { name: product.names[0], price: '399 EUR', checkedAt: new Date().toISOString(), stock: 'in' }
      await page.route(endpoint, (r) => r.fulfill({ json: { [product.path]: offer } }))
      await page.goto(path)
      const section = page.locator(box)
      await expect(section.locator('h2')).toContainText(product.mpn)
      const lg = section.locator('[data-merchant-primary] a[href*="awinmid=116027"]')
      await expect(lg).toBeVisible()
      await expect(lg).toHaveAttribute('rel', /sponsored nofollow/)
      const link = new URL((await lg.getAttribute('href'))!)
      expect(link.hostname).toBe('www.awin1.com')
      expect(link.searchParams.get('ued')).toBe('https://www.lg.com' + product.path)
      expect(link.searchParams.get('awinaffid')).toBe('1255925')
      expect(link.searchParams.get('clickref')).toMatch(/^homenura_it_.+_brand_offer/)
      await expect(section.locator('[data-brand-offer="lg.com"] time')).toHaveAttribute('datetime', offer.checkedAt)
      const amazon = section.locator('[data-amazon-secondary="lg.com"] a[href*="amazon.it"]')
      await expect(amazon).toBeVisible()
      const search = new URL((await amazon.getAttribute('href'))!)
      expect(search.searchParams.get('tag')).toBe('homenurait-21')
      expect(search.searchParams.get('k')).toContain(product.mpn)
      expect((await page.locator('script[type="application/ld+json"]').allTextContents()).join('')).not.toContain(offer.price)
    })
  }
}

for (const state of ['foreign', 'missing', 'expired', 'sold-out', 'unpriced']) {
  test('Amazon stays first for LG when ' + state, async ({ context, page, baseURL }) => {
    const product = LG_IT_PRODUCTS[0]
    await context.addCookies([{ name: 'hn_country', value: state === 'foreign' ? 'ES' : 'IT', url: baseURL! }])
    const offer = { name: product.names[0], price: state === 'unpriced' ? undefined : '399 EUR',
      checkedAt: new Date(Date.now() - (state === 'expired' ? 86400000 : 0)).toISOString(),
      stock: state === 'sold-out' ? 'out' : 'in' }
    await page.route(endpoint, (r) => r.fulfill({ json: state === 'missing' ? {} : { [product.path]: offer } }))
    await page.goto(product.pages[0])
    const section = page.locator(box)
    await expect(section.locator('a').first()).toHaveAttribute('href', /amazon.it.*homenurait-21/)
    await expect(section.locator('[data-merchant-primary]')).toHaveCount(0)
    await expect(section.locator('a[href*="awinmid=116027"]')).toHaveCount(0)
  })
}

test('LG loses priority at 24 hours on a page that stays open', async ({ context, page, baseURL }) => {
  const product = LG_IT_PRODUCTS[1]
  await context.addCookies([{ name: 'hn_country', value: 'IT', url: baseURL! }])
  await page.clock.install({ time: new Date('2026-12-22T09:00:00Z') })
  const offer = { name: product.names[0], price: '399 EUR', checkedAt: '2026-12-21T09:01:00Z', stock: 'in' }
  await page.route(endpoint, (r) => r.fulfill({ json: { [product.path]: offer } }))
  await page.goto(product.pages[0])
  const section = page.locator(box)
  await expect(section.locator('[data-merchant-primary] a[href*="awinmid=116027"]')).toBeVisible()
  await page.clock.fastForward(61000)
  await expect(section.locator('a[href*="awinmid=116027"]')).toHaveCount(0)
  await expect(section.locator('a').first()).toHaveAttribute('href', /amazon.it.*homenurait-21/)
})
