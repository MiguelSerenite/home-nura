import { expect, test } from '@playwright/test'
import { ARLO_FR_MODELS } from '../lib/merchant-offers/arlo-fr'

for (const model of ARLO_FR_MODELS) {
  test('Arlo France is the second shop for ' + model.sku, async ({ page }) => {
    await page.goto('/fr/securite-maison/' + model.category)
    const offer = page.locator('section[aria-labelledby=arlo-fr-offer]')
    const links = offer.locator('a[rel~="sponsored"]')
    await expect(links).toHaveCount(2)
    await expect(links.first()).toHaveAttribute('href', /amazon\.fr\/s\?/)
    const brand = links.nth(1)
    await expect(brand).toHaveAttribute('href', /awinmid=108890&awinaffid=1255925/)
    const href = await brand.getAttribute('href')
    expect(new URL(href!).searchParams.get('ued')).toBe('https://www.arlo.com' + model.path)
    const images = await offer.locator('img').evaluateAll((items) => items.map((item) => item.getAttribute('src')))
    expect(images.every((src) => src?.startsWith('https://www.arlo.com/content/dam/arlo/'))).toBe(true)
  })
}
