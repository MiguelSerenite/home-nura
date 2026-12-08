import { expect, test } from '@playwright/test'
import { EMMA_GUIDE_PATH, EMMA_MATTRESSES, IT_HEATED_BEDDING_PATH } from '../lib/merchant-offers/emma-it'

test('Emma Italy links to the exact size on the two relevant guides', async ({ page }) => {
  const dedicated = '/it' + EMMA_GUIDE_PATH
  for (const [path, placement, products] of [
    [dedicated, 'mattress_card', EMMA_MATTRESSES],
    [IT_HEATED_BEDDING_PATH, 'sleep_guide', EMMA_MATTRESSES.slice(0, 1)],
  ] as const) {
    await page.goto(path)
    const buttons = page.locator('a[href*="awinmid=21198"]')
    await expect(buttons).toHaveCount(products.length)
    for (const [index, product] of products.entries()) {
      const button = buttons.nth(index)
      await expect(button).toHaveText('Vedi su Emma')
      await expect(button).toHaveAttribute('rel', /sponsored nofollow/)
      const url = new URL((await button.getAttribute('href'))!)
      expect(url.searchParams.get('awinaffid')).toBe('1255925')
      expect(url.searchParams.get('ued')).toBe('https://www.emma-materasso.it' + product.path)
      expect(url.searchParams.get('clickref')).toMatch(new RegExp('_' + placement + '_' + (index + 1) + '$'))
      await expect(button.locator('xpath=..')).toContainText('Link remunerato')
    }
    await expect(page.locator('a[href*="awinmid=11792"], a[href*="awinmid=127985"], a[href*="awinmid=69786"]')).toHaveCount(0)
  }
  const sitemap = await page.request.get('/sitemap.xml')
  expect(await sitemap.text()).toContain('https://homenura.com' + dedicated)
})

test('only a fresh Emma feed price can make Emma primary', async ({ page }) => {
  const now = Date.now()
  await page.route('**/api/merchant-offers/brand/21198', (route) => route.fulfill({ json: {
    [EMMA_MATTRESSES[0].path]: { amount: 249, checkedAt: new Date(now - 60_000).toISOString() },
    [EMMA_MATTRESSES[1].path]: { amount: 499, checkedAt: new Date(now - 25 * 60 * 60 * 1000).toISOString() },
  } }))
  await page.goto('/it' + EMMA_GUIDE_PATH)
  const offers = page.locator('[data-brand-offer="emma-materasso.it"]')
  await expect(offers.nth(0)).toHaveAttribute('data-merchant-primary', 'true')
  await expect(offers.nth(0).locator('[data-merchant-verified-price] time')).toHaveCount(1)
  await expect(offers.nth(1)).not.toHaveAttribute('data-merchant-primary', 'true')
  await expect(offers.nth(1).locator('[data-merchant-verified-price]')).toHaveCount(0)
})
