import { expect, test, type Locator } from '@playwright/test'

async function ninjaChoice(group: Locator, slot: string) {
  const ninja = group.locator('a[href*="awinmid=32299"]')
  await expect(ninja).toBeVisible()
  await expect(ninja).toHaveAttribute('rel', /sponsored nofollow/)
  const url = new URL((await ninja.getAttribute('href'))!)
  expect(url.searchParams.get('awinaffid')).toBe('1255925')
  expect(url.searchParams.get('clickref')).toMatch(new RegExp('_' + slot + '_[0-9]+$'))
  await expect(group.locator('a[href*="amazon.it"]')).toHaveAttribute('href', /tag=homenurait-21/)
  return url.searchParams.get('ued')
}

for (const width of [390, 1280]) {
  test('Italian air fryer table keeps a direct choice on ' + width + 'px', async ({ page }) => {
    await page.setViewportSize({ width, height: 844 })
    await page.goto('/it/guides/airfryers')
    const groups = page.locator('#comparatif-2026 [data-purchase-options]:visible:has(a[href*="awinmid=32299"])')
    await expect(groups).toHaveCount(2)
    const models = await Promise.all([0, 1].map(i => ninjaChoice(groups.nth(i), 'table')))
    expect(models.map(url => url?.split('/').pop()).sort()).toEqual(['AF500EU.html', 'SL400EU.html'])
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true)
  })
}

for (const path of ['comparateur', 'quiz']) {
  test('SmartLid names the same OL750EU on both links in ' + path, async ({ page }) => {
    await page.goto('/it/cuisine-connectee/' + path)
    if (path === 'quiz') {
      for (const name of [/Mancanza di tempo/, /Tutti i giorni/]) await page.getByRole('button', { name }).click()
    }
    const pair = page.locator('[data-purchase-options]:has(a[href*="B09N3VQBMX"])').first()
    expect(await ninjaChoice(pair, path === 'quiz' ? 'quiz' : 'comparator')).toMatch(/sharkninja\.it\/[^/]+\/OL750EU\.html$/)
    await expect(page.locator('main')).not.toContainText('SmartLid OP500EU')
  })
}

test('air fryer quiz offers an alternative for a family-size Ninja', async ({ page }) => {
  await page.goto('/it/quiz')
  for (const name of [/Famiglia numerosa/, /Premium/, /Capacità/]) await page.getByRole('button', { name }).click()
  await ninjaChoice(page.locator('[data-purchase-options]:has(a[href*="awinmid=32299"])').first(), 'quiz')
})

for (const [path, advertiser, query] of [
  ['/en/securite-maison/cameras-interieur', '122884', 'VMC3070-100EUS'],
  ['/en/cuisine-connectee/prises-connectees', '121796', 'Shelly Plus Plug UK'],
]) {
  test('a clearly labelled UK search accompanies ' + advertiser + ' only in GB', async ({ page }) => {
    await page.setExtraHTTPHeaders({ DNT: '1', 'x-vercel-ip-country': 'GB' })
    await page.goto(path)
    const pair = page.locator('[data-purchase-options]:has(a[href*="awinmid=' + advertiser + '"])')
    const link = pair.getByRole('link', { name: 'Search Amazon UK for ' + query })
    await expect(link).toBeVisible()
    const url = new URL((await link.getAttribute('href'))!)
    expect(url.origin + url.pathname).toBe('https://www.amazon.co.uk/s')
    expect(url.searchParams.get('k')).toBe(query)
    expect(url.searchParams.get('tag')).toBe('homenurauk-21')
    await page.setExtraHTTPHeaders({ DNT: '1', 'x-vercel-ip-country': 'FR' })
    await page.reload()
    await expect(link).toHaveCount(0)
  })
}

test('Arlo FR gets priority only while the matching camera price and stock are current', async ({ page }) => {
  const now = Date.now()
  await page.clock.install({ time: now })
  const checkedAt = new Date(now - 86400000 + 60000).toISOString()
  await page.route('/api/merchant-offers/brand/108890', route => route.fulfill({ json: {
    '/fr_fr/cameras/arlo-essential-3-2k-security': {
      name: 'VMC3080-100EUS', stock: 'in', price: '99,99 €', checkedAt,
    },
  } }))
  await page.goto('/fr/securite-maison/cameras-exterieur')
  const box = page.locator('[aria-labelledby="arlo-fr-offer"]')
  const links = box.locator('a[rel~="sponsored"]')
  await expect(links.first()).toHaveAttribute('href', /awinmid=108890/)
  await expect(links.nth(1)).toHaveAttribute('href', /VMC3080-100EUS/)
  await expect(box.locator('time')).toHaveAttribute('datetime', checkedAt)
  await page.clock.fastForward(61000)
  await expect(links.first()).toHaveAttribute('href', /VMC3080-100EUS/)
  await expect(box.locator('time')).toHaveCount(0)
})

test('all available COSORI extra cards let readers search for the specific variant', async ({ page }) => {
  await page.goto('/de/guides/airfryers')
  const pairs = page.locator('[aria-labelledby="extra-offers-112896"] li')
  for (const pair of await pairs.all()) {
    const url = new URL((await pair.getByRole('link', { name: /bei Amazon suchen/ }).getAttribute('href'))!)
    expect(url.searchParams.get('tag')).toBe('homenurade-21')
    const variant = new URL(new URL((await pair.locator('a[href*="awinmid=112896"]').getAttribute('href'))!).searchParams.get('ued')!)
    expect(variant.host).toBe('cosori.de')
    expect(variant.searchParams.get('variant')).toBeTruthy()
    const models: Record<string, string> = {
      '47489903133019': 'COSORI Mini 2 L',
      '50085922406747': 'COSORI TurboBlaze 6 L (dunkelgrau)',
      '50923782078811': 'COSORI Dual Blaze TwinFry 10 L (weiß)',
    }
    expect(url.searchParams.get('k')).toBe(models[variant.searchParams.get('variant')!])
  }
})
