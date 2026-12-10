import { expect, test } from '@playwright/test'

const lockGuide = '/blog/serrure-connectee-guide'
const safeGuide = '/blog/coffre-fort-connecte-guide'

test('Yale links are limited to the exact product and the visitor’s own market', async ({ context, page, baseURL }) => {
  await page.route('**/api/merchant-offers/brand/*', (route) => route.fulfill({ json: {} }))
  for (const [locale, country, advertiser, path, destination] of [
    ['fr', 'FR', '128137', lockGuide, 'https://yalehome.fr/serrure-connectee-linus-l2'],
    ['fr', 'FR', '128137', safeGuide, 'https://yalehome.fr/coffre-fort-connecte'],
    ['en', 'GB', '19571', lockGuide, 'https://yalehome.co.uk/linus-smart-lock-l2-uk'],
    ['en', 'GB', '19571', safeGuide, 'https://yalehome.co.uk/smart-safe-medium'],
  ]) {
    await context.addCookies([{ name: 'hn_country', value: country, url: baseURL! }])
    await page.goto('/' + locale + path)
    const link = page.locator('a[href*="awinmid=' + advertiser + '"]').first()
    await expect(link).toBeVisible()
    await expect(link).toHaveAttribute('rel', /sponsored nofollow/)
    const target = new URL((await link.getAttribute('href'))!)
    expect(target.searchParams.get('ued')).toBe(destination)
    expect(target.searchParams.get('awinaffid')).toBe('1255925')
    expect(target.searchParams.get('clickref')).toMatch(/^homenura_(?:fr|en)_.+_.+/)
    await expect(page.locator('[data-merchant-primary] a[href*="awinmid=' + advertiser + '"]')).toHaveCount(0)
  }

  for (const [locale, country] of [['fr', 'BE'], ['en', 'FR'], ['us', 'US']]) {
    await context.addCookies([{ name: 'hn_country', value: country, url: baseURL! }])
    await page.goto('/' + locale + lockGuide)
    await expect(page.locator('a[href*="awinmid=19571"],a[href*="awinmid=128137"]')).toHaveCount(0)
  }
})

test('Yale UK takes first place only with a fresh in-stock exact offer', async ({ context, page, baseURL }) => {
  await context.addCookies([{ name: 'hn_country', value: 'GB', url: baseURL! }])
  const offer = { name: 'Yale Linus Smart Lock L2', stock: 'in', price: '£220.00', checkedAt: new Date().toISOString() }
  const route = '**/api/merchant-offers/brand/19571'
  await page.route(route, (request) => request.fulfill({ json: { '/linus-smart-lock-l2-uk': offer } }))
  await page.goto('/en' + lockGuide)
  const primary = page.locator('[data-merchant-primary] a[href*="awinmid=19571"]').first()
  await expect(primary).toBeVisible()
  await expect(page.locator('[data-amazon-secondary="yalehome.co.uk"] a[href*="tag="]').first()).toBeVisible()
  await expect(page.locator('[data-brand-offer="yalehome.co.uk"] time').first()).toHaveAttribute('datetime', offer.checkedAt)

  await page.unroute(route)
  await page.route(route, (request) => request.fulfill({ json: { '/linus-smart-lock-l2-uk': {
    ...offer, checkedAt: new Date(Date.now() - 86400001).toISOString(),
  } } }))
  await page.reload()
  await expect(page.locator('a[href*="awinmid=19571"]').first()).toBeVisible()
  await expect(primary).toHaveCount(0)
})
