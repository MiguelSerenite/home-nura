import { test, expect } from '@playwright/test'
import reviews from '../data/editorial-reviews.json'
import { BCP47_LOCALE, resolveLang } from '../lib/i18n'

// Keep synthetic visits out of the analytics endpoint's per-IP rate budget.
// Endpoint behavior is covered by its dedicated unit tests.
test.beforeEach(async ({ page }) => {
  await page.addInitScript(() => {
    const send = navigator.sendBeacon?.bind(navigator)
    if (send) navigator.sendBeacon = (url, data) => (String(url).includes('/api/vitals') ? true : send(url, data))
  })
  await page.route('**/api/vitals', (route) => route.fulfill({ status: 204 }))
})

const paths = [
  '/it/guides/migliore-friggitrice-ad-aria-ninja',
  '/it/blog/meilleur-airfryer-xxl-grande-famille',
  '/it/blog/airfryer-simple-vs-double-panier',
  '/it/guides/friggitrice-ad-aria-1-o-2-cestelli',

  '/de/vs/thermomix-oder-monsieur-cuisine',
  '/fr/blog/robot-cuiseur-connecte-comparatif',
  '/it/guides/airfryers',
  '/it/blog/test-ninja-foodi-flexdrawer',
  '/it/blog/ninja-vs-philips-quel-choisir',
  '/it/blog/test-ninja-foodi-max-dual-zone',
  '/fr/guides/airfryers',
  '/fr/blog/comment-choisir-airfryer-famille',
  '/fr/blog/airfryer-economies-energie',
  '/fr/blog/airfryer-simple-vs-double-panier',
  '/en/guides/airfryers',
  '/en/blog/histoire-evolution-airfryer',
  '/en/blog/ninja-vs-philips-quel-choisir',
  '/en/blog/test-ninja-foodi-flexdrawer',
  '/fr/energie-domotique/hubs-domotique',
  '/fr/energie-domotique/interrupteurs',
  '/fr/blog/box-domotique-hub-comparatif',
  '/fr/blog/interrupteur-connecte-comparatif',
  '/fr/blog/maison-connectee-matter-thread-2026',
]
for (const path of paths) {
  test(`documented review remains readable on a phone: ${path}`, async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 })
    const response = await page.goto(path)
    expect(response?.status()).toBe(200)
    await expect(page.locator('h1')).toHaveCount(1)
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(390)
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', `https://homenura.com${path}`)
    const date = reviews[path as keyof typeof reviews]
    expect(date, path).toBeDefined()
    const locale = BCP47_LOCALE[resolveLang(path.split('/')[1])]
    await expect(page.locator('main')).toContainText(new Date(date).toLocaleDateString(locale, {
      day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC',
    }))
    if (path.startsWith('/en/blog/')) {
      await expect(page.getByRole('region', { name: 'In brief' })).toBeVisible()
    }
    if (['/it/blog/test-ninja-foodi-flexdrawer', '/it/blog/ninja-vs-philips-quel-choisir', '/it/blog/test-ninja-foodi-max-dual-zone'].includes(path)) await expect(page.getByRole('region', { name: 'In breve' })).toBeVisible()
    if (["/it/guides/migliore-friggitrice-ad-aria-ninja", "/it/blog/test-ninja-foodi-flexdrawer", "/it/blog/test-ninja-foodi-max-dual-zone", "/it/blog/meilleur-airfryer-xxl-grande-famille", "/it/blog/airfryer-simple-vs-double-panier", "/it/guides/friggitrice-ad-aria-1-o-2-cestelli"].includes(path)) {
      await expect(page.locator('main')).toContainText('15 cm')
      await expect(page.locator('main')).not.toContainText('pensata per stare sotto i pensili')
      await expect(page.locator('main')).not.toContainText('Controlla solo l’altezza libera sotto i pensili')
      await expect(page.locator('main')).not.toContainText('abbastanza per stare sotto i pensili')
      await expect(page.locator('main')).not.toContainText('entra meglio sotto i pensili montati bassi')
    }
    const schemas = (await page.locator('script[type="application/ld+json"]').allTextContents()).map((value) => JSON.parse(value))
    const faq = schemas.find((value) => value['@type'] === 'FAQPage')
    expect(faq).toBeDefined()
    for (const item of faq.mainEntity) {
      await expect(page.locator('main')).toContainText(item.name)
      await expect(page.locator('main')).toContainText(item.acceptedAnswer.text)
    }
    const links = await page.locator(path.startsWith('/it/') ? 'a[href*="amazon.it/"]:visible' : 'a[href*="amazon.fr/"]:visible').evaluateAll((as) => as.map((a) => a.getAttribute('href')!))
    expect(links.length).toBeGreaterThan(0)
    expect(links.every((link) => new URL(link).searchParams.get('tag') === (path.startsWith('/de/') ? 'homenurade-21' : path.startsWith('/it/') ? 'homenurait-21' : 'homenuraen05-21'))).toBe(true)
  })
}

for (const path of ['/en', '/en/guides/airfryers']) {
  test(`matches the Amazon tracking ID to the store on ${path}`, async ({ page }) => {
    await page.goto(path)
    const hrefs = await page.locator('a[href*="amazon."][href*="tag="]').evaluateAll((anchors) =>
      anchors.map((anchor) => (anchor as HTMLAnchorElement).href))
    expect(hrefs.length).toBeGreaterThan(0)
    for (const href of hrefs) {
      const url = new URL(href)
      expect(['www.amazon.fr', 'www.amazon.co.uk']).toContain(url.hostname)
      expect(url.searchParams.getAll('tag')).toEqual([url.hostname === 'www.amazon.fr' ? 'homenuraen05-21' : 'homenurauk-21'])
    }
  })
}
