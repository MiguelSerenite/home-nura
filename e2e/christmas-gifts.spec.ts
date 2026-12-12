import { expect, test } from '@playwright/test'
import { amazonMarket } from '../lib/amazon'
import type { Lang } from '../lib/i18n'
import { getChristmasGuideInSeason } from '../lib/gift-guides/copy/christmas-gifts'

const LOCALES = [
  { lang: 'us', topBudget: 'Under $200', source: 'How Amazon US Same-Day Delivery works' },
  { lang: 'en', topBudget: 'Under £200', source: 'Amazon UK help on delivery options and times' },
  { lang: 'fr', topBudget: 'Moins de 100 €', source: 'Amazon France, calcul et affichage du délai estimé' },
  { lang: 'it', topBudget: 'Meno di 100 €' },
  { lang: 'de', topBudget: 'Unter 200 €' },
  { lang: 'es', topBudget: 'Menos de 200 €' },
  { lang: 'nl', topBudget: 'Onder 200 €' },
  { lang: 'pl', topBudget: 'Do 200 zł' },
  { lang: 'sv', topBudget: 'Under 200 kr' },
  { lang: 'ca', topBudget: 'Under CA$200' },
] as const

for (const { lang, topBudget, source } of LOCALES as readonly { lang: Lang; topBudget: string; source?: string }[]) {
  test('Christmas guide renders for ' + lang, async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 })
    const path = '/' + lang + '/christmas-gifts'
    expect((await page.goto(path))?.status()).toBe(200)
    await expect(page.locator('h1')).toHaveCount(1)
    await expect(page.locator('dt').filter({ hasText: topBudget })).toBeVisible()
    await expect(page.locator('#gift-delivery')).toBeVisible()
    if (source) {
      const deliverySource = page.getByRole('link', { name: source })
      await expect(deliverySource).toBeVisible()
      if (lang === 'us') {
        await expect(deliverySource).toHaveAttribute('href', 'https://www.aboutamazon.com/news/amazon-prime/amazon-same-day-delivery')
        await expect(page.locator('a[href*="digprjsurvey.amazon.com"]')).toHaveCount(0)
      }
    }
    await expect(page.locator('link[rel=canonical]')).toHaveAttribute('href', 'https://homenura.com' + path)
    expect(await page.title()).toContain('2026')
    expect((await page.title()).length).toBeLessThanOrEqual(60)
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(390)
    const recipients = page.locator('[data-gift-recipient]')
    const buttons = recipients.locator('a[data-aff-placement="gift_guide"]')
    const recipientCount = lang === 'fr' ? 8 : 7
    await expect(recipients).toHaveCount(recipientCount)
    for (const recipient of await recipients.all()) {
      await expect(recipient.locator('[data-gift-products] > li')).toHaveCount(3)
      await expect(recipient.locator('[data-amazon-disclosure]')).toBeVisible()
    }
    await expect(buttons).toHaveCount(recipientCount * 3)
    const first = await buttons.first().boundingBox()
    expect(first && first.y >= 0 && first.y + first.height <= 844).toBe(true)
    const market = amazonMarket(lang)
    for (const href of await buttons.evaluateAll((anchors) => anchors.map((anchor) => (anchor as HTMLAnchorElement).href))) {
      const url = new URL(href)
      expect(url.origin).toBe(market.baseUrl)
      expect(url.searchParams.get('tag')).toBe(market.tag)
    }
    if (lang === 'fr' || lang === 'it') {
      expect(await page.locator('[data-gift-budget-cap]').evaluateAll((nodes) =>
        nodes.map((node) => node.getAttribute('data-gift-budget-cap')),
      )).toEqual(['20', '30', '50', '100'])
    }
    await expect(page.locator('section[aria-labelledby="gift-budget"] a[rel~="sponsored"]')).toHaveCount(0)
    await expect(page.locator('section[aria-labelledby="gift-budget"] [data-gift-products]')).toHaveCount(0)
    await expect(page.locator('[data-amazon-verified-price]')).toHaveCount(0)
    for (const json of await page.locator('script[type="application/ld+json"]').allTextContents()) {
      expect(json).not.toMatch(/"(?:price|priceCurrency|offers)"\s*:/i)
    }
    await expect(page.locator(`main a[href="/${lang}/black-friday"]`)).toHaveCount(0)
    if (lang !== 'fr') await expect(page.locator('main')).not.toContainText('Voir chez')
    if (lang === 'it' || lang === 'fr') {
      const advertiser = lang === 'it' ? '32299' : '103269'
      const brand = recipients.locator(`a[data-aff-placement="brand_offer"][href*="awinmid=${advertiser}"]`).first()
      await expect(brand).toBeVisible()
      const offer = new URL((await brand.getAttribute('href'))!)
      expect(offer.searchParams.get('awinmid')).toBe(advertiser)
      expect(offer.searchParams.get('clickref')).toMatch(new RegExp(`^homenura_${lang}_christmas-gifts_gift_guide_\\d+$`))
      if (lang === 'it') {
        await expect(brand).toContainText('Vedi su Ninja')
        await expect(buttons.first()).toHaveText('Vedi il prezzo su Amazon')
        const smartLid = recipients.locator('[data-gift-products] > li').filter({ hasText: 'Ninja Foodi MAX SmartLid OL750EU' })
        await expect(smartLid.locator('a[data-aff-placement="gift_guide"]')).toHaveAttribute('href', /B09N3VQBMX/)
        const brandDestination = new URL((await smartLid.locator('a[data-aff-placement="brand_offer"]').getAttribute('href'))!)
        expect(brandDestination.searchParams.get('ued')).toMatch(/\/OL750EU\.html$/)
      }
    }
    const categoryLinks = await page.locator('[data-gift-category-link]').evaluateAll((anchors) => anchors.map((anchor) => anchor.getAttribute('href')!))
    expect(categoryLinks).toHaveLength(recipientCount)
    if (lang === 'fr') {
      const winbot = recipients.locator('[data-gift-products] > li').filter({ hasText: 'Ecovacs Winbot W2 Omni' })
      await expect(winbot.locator('a[data-aff-placement="gift_guide"]')).toHaveCount(1)
      const offer = winbot.getByRole('link', { name: /Voir chez ECOVACS/ })
      await expect(offer).toHaveAttribute('href', /awinmid=131716/)
      await expect(offer).toHaveAttribute('rel', /sponsored nofollow/)
    }
    for (const href of categoryLinks) expect((await page.request.get(href)).ok(), href).toBe(true)
  })
}

test('Seasonal navigation and Secret Santa connect to the right markets', async ({ page }) => {
  for (const lang of ['en', 'us', 'fr', 'it', 'de', 'es', 'ca']) {
    const hub = '/' + lang + '/christmas-gifts'
    const exchange = hub + '/secret-santa'
    await page.setViewportSize({ width: 1280, height: 800 })
    expect((await page.goto(hub))?.status()).toBe(200)
    const desktopLink = page.locator('nav').first().locator('a[href="' + hub + '"]')
    if (getChristmasGuideInSeason(lang)) {
      await expect(desktopLink).toBeVisible()
    } else {
      await expect(desktopLink).toHaveCount(0)
    }
    await expect(page.locator('main a[href="' + exchange + '"]')).toBeVisible()
    expect((await page.goto(exchange))?.status()).toBe(200)
    await expect(page.locator('h1')).toHaveCount(1)
    await expect(page.locator('link[rel=canonical]')).toHaveAttribute('href', 'https://homenura.com' + exchange)
    await expect(page.locator('main a[href="' + hub + '"]').first()).toBeVisible()
    await expect(page.locator(`main a[href="/${lang}/black-friday"]`)).toHaveCount(0)
    await page.setViewportSize({ width: 390, height: 844 })
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(390)
  }
})

test('desktop and mobile navigation switch to the localized guide on 26 December', async ({ page }) => {
  for (const { lang } of LOCALES) {
    const christmas = '/' + lang + '/christmas-gifts'
    const january = '/' + lang + (lang === 'fr' ? '/soldes-hiver' : lang === 'ca' ? '/boxing-day' : '/january-deals')
    const nav = page.locator('nav').first()
    await page.setViewportSize({ width: 1440, height: 900 })
    await page.clock.setFixedTime(new Date('2026-12-25T22:59:59Z'))
    await page.goto(christmas)
    await expect(nav.locator('a[href="' + christmas + '"]')).toBeVisible()
    await expect(nav.locator('a[href*="/black-friday"]')).toHaveCount(0)
    await page.clock.setFixedTime(new Date('2026-12-25T23:00:00Z'))
    const seasonalLink = nav.locator('a[href="' + january + '"]')
    await expect(async () => {
      // The client may still be hydrating while the server's Christmas navigation is already visible.
      await page.evaluate(() => window.dispatchEvent(new Event('focus')))
      expect(await seasonalLink.isVisible()).toBe(true)
    }).toPass({ timeout: 10_000 })
    await expect(nav.locator('a[href="' + christmas + '"]')).toHaveCount(0)
    await page.setViewportSize({ width: 390, height: 844 })
    await nav.locator('button[aria-controls="mobile-menu"]').click()
    await expect(nav.locator('a[href="' + january + '"]').last()).toBeVisible()
    await expect(nav.locator('a[href*="/black-friday"]')).toHaveCount(0)
  }
})

test('the parents guide is linked from the Christmas hub and home, with paired canonicals', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 })
  for (const lang of ['fr', 'it']) {
    const hub = '/' + lang + '/christmas-gifts'
    const parents = hub + '/parents'
    expect((await page.goto(hub))?.status()).toBe(200)
    await expect(page.locator(`main a[href="${parents}"]`)).toHaveCount(1)
    expect((await page.goto('/' + lang))?.status()).toBe(200)
    if (getChristmasGuideInSeason(lang)) await expect(page.locator(`main a[href="${parents}"]`)).toHaveCount(1)
    expect((await page.goto(parents))?.status()).toBe(200)
    await expect(page.locator('h1')).toHaveCount(1)
    await expect(page.locator('link[rel=canonical]')).toHaveAttribute('href', 'https://homenura.com' + parents)
    await expect(page.locator('main table tbody tr')).toHaveCount(9)
    await expect(page.locator(`main a[href="${hub}"]`).first()).toBeVisible()
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(390)
  }
})

test('links detailed Christmas guides and gift exchanges in all ten editions', async ({ request }) => {
  const paths = ['under-20', 'under-30', 'under-50', 'under-100', 'under-200', 'home-cooks', 'smart-home']
  for (const lang of ['fr', 'en', 'it', 'de', 'es', 'us', 'ca', 'nl', 'pl', 'sv']) {
    const hub = await request.get('/' + lang + '/christmas-gifts')
    const html = await hub.text()
    for (const path of paths) expect(html).toContain(`href="/${lang}/christmas-gifts/${path}"`)
    const guide = await request.get(`/${lang}/christmas-gifts/under-50`)
    expect(guide.status()).toBe(200)
    expect(await guide.text()).toContain(`https://homenura.com/${lang}/christmas-gifts/under-50`)
  }
  for (const lang of ['nl', 'pl', 'sv']) {
    expect((await request.get('/' + lang + '/christmas-gifts/secret-santa')).status()).toBe(200)
  }
})
