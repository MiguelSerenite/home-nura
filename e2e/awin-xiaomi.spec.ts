import { expect, test } from '@playwright/test'

test.use({ viewport: { width: 390, height: 844 } })

for (const [locale, id, first] of [
  ['nl', '23678', false], ['de', '23675', true], ['it', '23676', false], ['es', '23677', false],
] as const) {
  test('Xiaomi uses its local programme and competes only on a fresh exact offer in ' + locale, async ({ page, context, baseURL }) => {
    const nl = locale === 'nl'
    const pagePath = '/' + locale + '/blog/' + (nl ? 'guide-purificateur-air-2026' : 'test-xiaomi-smart-air-fryer-pro')
    const productPath = '/' + locale + '/product/xiaomi-smart-air-' + (nl ? 'purifier-4-lite/' : 'fryer-pro-4l/')
    const name = nl ? 'Xiaomi Smart Air Purifier 4 Lite' : 'Xiaomi Smart Air Fryer Pro 4L'
    await context.addCookies([{ name: 'hn_country', value: locale.toUpperCase(), url: baseURL! }])
    const endpoint = '**/api/merchant-offers/brand/' + id
    let age = 0
    await page.route(endpoint, (r) => r.fulfill({ json: {
      [productPath]: { name, price: '100 EUR', stock: 'in', checkedAt: new Date(Date.now() - age).toISOString() },
    } }))
    await page.goto(pagePath)
    const link = page.locator('a[href*="awinmid=' + id + '"]').first()
    await expect(link).toBeVisible()
    const url = new URL((await link.getAttribute('href'))!)
    expect(url.searchParams.get('ued')).toBe('https://www.mi.com' + productPath)
    expect(url.searchParams.get('awinaffid')).toBe('1255925')
    expect(url.searchParams.get('clickref')).toContain('homenura_' + locale + '_')
    await expect(link).toHaveAttribute('rel', /sponsored nofollow/)
    const options = link.locator('xpath=ancestor::div[@data-purchase-options][1]')
    await expect(options.locator('a[href*="amazon."]').first()).toBeVisible()
    await expect(options.locator('a').first()).toHaveAttribute('href', first ? /awinmid=/ : /amazon\./)
    age = 86400000
    const response = page.waitForResponse(endpoint)
    await page.reload()
    await response
    await expect(link).toHaveCount(0)
    await expect(page.locator('a[href*="amazon."]').first()).toBeAttached()
  })
}
