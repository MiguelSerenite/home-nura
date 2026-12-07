import { expect, test } from '@playwright/test'
import { awinClickref } from '../lib/merchant-offers/awin-clickref'

const CASES = [
  {
    path: '/it/blog/ninja-vs-philips-quel-choisir',
    selector: 'section[aria-labelledby=quick-answer-title]',
    store: 'sharkninja.it', advertiser: '32299', label: 'Vedi su Ninja',
    code: 'AF500EU.html', note: 'Link remunerato',
  },
  {
    path: '/fr/blog/comparatif-camera-surveillance-exterieure',
    selector: 'section[aria-labelledby=quick-answer-title]',
    store: 'fr.eufy.com', advertiser: '103269', label: 'Voir chez eufy',
    code: 't88923w1', note: 'Lien rémunéré',
  },
  {
    path: '/it/guides/migliore-friggitrice-ad-aria-ninja',
    selector: '#picks',
    store: 'sharkninja.it', advertiser: '32299', label: 'Vedi su Ninja',
    code: 'AF500EU.html', note: 'Link remunerato',
  },
] as const

for (const example of CASES) {
  test('Shows a direct brand offer after Amazon on ' + example.path, async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 })
    const response = await page.goto(example.path)
    expect(response?.ok()).toBe(true)
    const block = page.locator(example.selector)
    const brand = block.locator('[data-brand-offer="' + example.store + '"]').first()
    await expect(brand).toBeVisible()
    await expect(brand).toContainText(example.note)
    if (!example.path.startsWith('/fr/')) await expect(page.locator('main')).not.toContainText('Voir chez')
    const button = brand.getByRole('link', { name: new RegExp(example.label) })
    const url = new URL((await button.getAttribute('href'))!)
    expect(url.searchParams.get('awinaffid')).toBe('1255925')
    expect(url.searchParams.get('awinmid')).toBe(example.advertiser)
    const slot = (await button.getAttribute('data-awin-slot'))!
    expect(slot).toMatch(example.selector === '#picks' ? /^market_page_\d+$/ : /^quick_answer_\d+$/)
    const reference = awinClickref(example.path.split('/')[1], example.path, slot)
    expect(url.searchParams.get('clickref')).toBe(reference)
    expect(reference.length).toBeLessThanOrEqual(50)
    expect(url.searchParams.get('ued')).toContain(example.code)
    await expect(button).toHaveAttribute('rel', /sponsored nofollow/)
    await expect(block.locator('a[rel~="sponsored"]:visible').first()).toHaveAttribute('href', /amazon\.(it|fr)/)
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(390)
    expect((await response?.text()) ?? '').toContain(reference)
  })
}
