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
  test('Keeps Amazon first when the brand feed has no price on ' + example.path, async ({ page }) => {
    await page.route('/api/merchant-offers/brand/**', (route) => route.fulfill({ json: {} }))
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

test('puts the same in-stock Ninja model before Amazon when its feed price is fresh', async ({ page }) => {
  const product = '/friggitrice-ad-aria-ninja-flexdrawer-da-104-l/AF500EU.html'
  const now = Date.now()
  await page.clock.install({ time: now })
  await page.route('/api/merchant-offers/brand/32299', (route) =>
    route.fulfill({ json: { [product]: { amount: 199.99, checkedAt: new Date(now).toISOString() } } }),
  )
  const response = await page.goto('/it/blog/ninja-vs-philips-quel-choisir')
  expect(response?.ok()).toBe(true)
  const group = page.locator('[data-purchase-options]').filter({
    has: page.locator('[data-brand-offer="sharkninja.it"] a[href*="AF500EU.html"]'),
  }).first()
  await expect(group.locator('[data-merchant-primary]')).toBeVisible()
  await expect(group.getByRole('link').first()).toHaveAttribute('href', /awinmid=32299/)
  await expect(group.getByRole('link', { name: 'Anche su Amazon' })).toHaveAttribute('href', /tag=homenurait-21/)
  await expect(group.locator('[data-merchant-verified-price] time')).toHaveAttribute('datetime', /\d{4}-\d{2}-\d{2}T/)
})

for (const scenario of ['the timer expires', 'a suspended page is restored']) {
  test('restores Amazon first at 24 hours after ' + scenario, async ({ page }) => {
    const product = '/friggitrice-ad-aria-ninja-flexdrawer-da-104-l/AF500EU.html'
    const now = Date.now()
    const checkedAt = new Date(now - 24 * 60 * 60 * 1000 + 60_000).toISOString()
    await page.clock.install({ time: now })
    await page.route('/api/merchant-offers/brand/32299', (route) =>
      route.fulfill({ json: { [product]: { amount: 199.99, checkedAt } } }),
    )
    const response = await page.goto('/it/blog/ninja-vs-philips-quel-choisir')
    expect(response?.ok()).toBe(true)
    const group = page.locator('[data-purchase-options]').filter({
      has: page.locator('[data-brand-offer="sharkninja.it"] a[href*="AF500EU.html"]'),
    }).first()
    await expect(group.locator('a[rel~="sponsored"]').first()).toHaveAttribute('href', /awinmid=32299/)
    await expect(group.locator('[data-merchant-verified-price]')).toBeVisible()
    if (scenario === 'the timer expires') {
      await page.clock.fastForward(60_100)
    } else {
      await page.clock.setSystemTime(now + 60_100)
      await page.evaluate(() => window.dispatchEvent(new PageTransitionEvent('pageshow', { persisted: true })))
    }
    await expect(group.locator('a[rel~="sponsored"]').first()).toHaveAttribute('href', /tag=homenurait-21/)
    await expect(group.locator('[data-merchant-primary], [data-merchant-verified-price]')).toHaveCount(0)
    await expect(group.getByRole('link', { name: /Vedi su Ninja/ })).toBeVisible()
  })
}

test('rechecks the exact offer after returning to a tab and drops withdrawn stock', async ({ page }) => {
  const product = '/friggitrice-ad-aria-ninja-flexdrawer-da-104-l/AF500EU.html'
  const now = Date.now()
  await page.clock.install({ time: now })
  let requests = 0
  await page.route('/api/merchant-offers/brand/32299', (route) => {
    requests++
    return route.fulfill({ json: requests > 2 ? {} : {
      [product]: { amount: requests === 1 ? 0 : 199.99, checkedAt: new Date(now).toISOString() },
    } })
  })
  await page.goto('/it/blog/ninja-vs-philips-quel-choisir')
  const group = page.locator('[data-purchase-options]').filter({
    has: page.locator('[data-brand-offer="sharkninja.it"] a[href*="AF500EU.html"]'),
  }).first()
  const first = group.locator('a[rel~="sponsored"]').first()
  await expect.poll(() => requests).toBe(1)
  await expect(first).toHaveAttribute('href', /tag=homenurait-21/)
  for (const [index, destination] of [/awinmid=32299/, /tag=homenurait-21/].entries()) {
    await page.clock.fastForward(301_000)
    await page.evaluate(() => window.dispatchEvent(new Event('focus')))
    await expect(first).toHaveAttribute('href', destination)
    expect(requests).toBe(index + 2)
  }
  await expect(group.locator('[data-merchant-primary], [data-merchant-verified-price]')).toHaveCount(0)
})
