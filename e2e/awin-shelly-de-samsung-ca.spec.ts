import { expect, test } from '@playwright/test'
import { awinClickref } from '../lib/merchant-offers/awin-clickref'

const CASES = [
  { id: '121792', country: 'DE', other: 'AT', path: '/de/blog/interrupteur-connecte-comparatif',
    productPath: '/de/products/shelly-1pm-gen4', model: 'Shelly 1PM Gen4', price: '19.99 EUR', store: 'www.shelly.com' },
  { id: '18530', country: 'CA', other: 'US', path: '/ca/entretien-maison/aspirateurs-balais',
    productPath: '/ca/vacuum-cleaners/stick/vc9700cl-stick-vacuum-jet-ai-ultra-400w-black-vs90f40dmk-aa/',
    model: 'Samsung Bespoke AI Jet Ultra Cordless Stick Vacuum (VS90F40DMK)', price: '849.99 CAD', store: 'www.samsung.com' },
] as const

for (const item of CASES) {
  test('only shows fresh, local Awin offers for programme ' + item.id, async ({ page }) => {
    let checkedAt = new Date(Date.now() - 48 * 60 * 60 * 1000).toISOString()
    await page.route('**/api/merchant-offers/brand/' + item.id, async (route) => {
      await route.fulfill({ json: { [item.productPath]: { name: item.model, price: item.price, stock: 'in', checkedAt } } })
    })
    const links = page.locator('a[href*="awinmid=' + item.id + '"]')
    await page.setExtraHTTPHeaders({ 'x-vercel-ip-country': item.country, DNT: '1' })
    const expired = page.waitForResponse('**/api/merchant-offers/brand/' + item.id)
    expect((await page.goto(item.path))?.ok()).toBe(true)
    await expired
    await expect(links).toHaveCount(0)

    checkedAt = new Date().toISOString()
    await page.reload()
    await expect(links.first()).toBeVisible()
    const url = new URL((await links.first().getAttribute('href'))!)
    expect(url.searchParams.get('awinaffid')).toBe('1255925')
    const slot = await links.first().getAttribute('data-awin-slot')
    expect(slot).toBeTruthy()
    expect(url.searchParams.get('clickref')).toBe(awinClickref(item.path.slice(1, 3), item.path, slot!))
    expect(url.searchParams.get('ued')).toBe('https://' + item.store + item.productPath)
    await expect(links.first()).toHaveAttribute('rel', /sponsored nofollow/)
    const button = links.first().locator('..')
    if (item.id === '18530') {
      await expect(button).toHaveAttribute('data-merchant-primary', 'true')
      await expect(button.locator('..').locator('[data-amazon-secondary] a')).toBeVisible()
    } else await expect(button).not.toHaveAttribute('data-merchant-primary', 'true')

    await page.setExtraHTTPHeaders({ 'x-vercel-ip-country': item.other, DNT: '1' })
    await page.reload()
    await expect(page.locator('html')).toHaveAttribute('data-hn-country', item.other)
    await expect(links).toHaveCount(0)
  })
}
