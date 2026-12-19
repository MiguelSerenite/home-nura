import { expect, test } from '@playwright/test'
import reviews from '@/data/editorial-reviews.json'

const guides = [
  ['/it/blog/comparatif-robot-aspirateur-laveur', 'Indice del confronto', 'homenurait-21', 'IT'],
  ['/de/blog/interrupteur-connecte-comparatif', 'Inhalt des Vergleichs', 'homenurade-21', 'DE'],
  ['/en/blog/sonnette-video-sans-abonnement', 'Guide contents', 'homenurauk-21', 'GB'],
  ['/fr/blog/comparatif-robot-aspirateur-laveur', 'Sommaire du comparatif', 'homenuraen05-21'],
  ['/en/blog/nettoyeur-vapeur-connecte', 'Guide contents', null],
  ['/it/blog/ninja-vs-philips-quel-choisir', 'Indice del confronto', 'homenurait-21'],
  ['/it/blog/test-ninja-foodi-flexdrawer', 'Indice della recensione', 'homenurait-21'],
  ['/en/blog/ninja-vs-philips-quel-choisir', 'Guide contents', 'homenurauk-21'],
  ['/de/vs/thermomix-oder-monsieur-cuisine', 'Inhaltsverzeichnis', 'homenurade-21'],
] as const

for (const [path, navigationName, tag, country] of guides) {
  test('renders a complete long guide with a working contents menu on ' + path, async ({ page }) => {
    if (country) await page.setExtraHTTPHeaders({ 'x-vercel-ip-country': country, DNT: '1' })
    await page.setViewportSize({ width: 390, height: 844 })
    const britishDuel = path === '/en/blog/ninja-vs-philips-quel-choisir'
    const marketDuel = path.startsWith('/de/vs/')
    if (britishDuel) await page.setExtraHTTPHeaders({ 'x-vercel-ip-country': 'GB', DNT: '1' })
    const response = await page.goto(path)
    expect(response?.ok()).toBe(true)
    await expect(page.locator('h1')).toHaveCount(1)
    await expect(page.locator('link[rel=canonical]')).toHaveAttribute('href', 'https://homenura.com' + path)
    const edited = reviews[path]
    if (marketDuel) await expect(page.locator(`main header time[datetime="${edited}"]`)).toHaveCount(1)
    else await expect(page.locator('meta[property="article:modified_time"]')).toHaveAttribute('content', edited)
    const paragraphs = await page.locator(marketDuel ? '[data-market-page-sections] > section' : 'article .prose').evaluateAll((sections) => sections.map((section) => {
      const excerpt = section.cloneNode(true) as HTMLElement
      excerpt.querySelectorAll('aside, [data-aff-placement]').forEach((item) => item.remove())
      return excerpt.textContent ?? ''
    }))
    const words = paragraphs.join(' ').match(/[\p{L}\p{N}]+(?:[’'-][\p{L}\p{N}]+)*/gu) ?? []
    expect(words.length).toBeGreaterThanOrEqual(1800)
    const guidesSections = page.getByRole('navigation', { name: navigationName }).getByRole('link')
    expect(await guidesSections.count()).toBeGreaterThanOrEqual(5)
    for (const href of await guidesSections.evaluateAll((links) => links.map((link) => link.getAttribute('href')!))) {
      await expect(page.locator(href)).toHaveCount(1)
    }
    const answerBox = page.locator('section[aria-labelledby="quick-answer-title"]')
    const offer = (marketDuel ? page.locator('main') : answerBox).locator('a[rel~="sponsored"]:visible').first()
    await expect(offer).toBeInViewport({ ratio: 1 })
    if (tag) {
      const href = await (marketDuel ? page.locator('main') : answerBox).locator('a[href*="amazon."]:visible').first().getAttribute('href')
      expect(new URL(href!).searchParams.get('tag')).toBe(tag)
    }
    if (marketDuel) {
      await expect(page.locator('main a[href="https://www.vorwerk.com/de/de/s/shop/thermomix-tm7"]').first()).toBeVisible()
      await expect(page.locator('main a[href*="amazon."][aria-label*="Thermomix TM7"]')).toHaveCount(0)
    }
    if (britishDuel || marketDuel) {
      await expect(page.locator('main a[href*="awinmid=8059"], main a[href*="awinmid=13936"], main a[href*="awinmid=14937"]')).toHaveCount(0)
    }
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(390)
  })
}

const comparisons = [
  ['IT', '/it/blog/comparatif-robot-aspirateur-laveur', 'www.amazon.it', 'homenurait-21',
    '4,2 cm', 'https://it.dreametech.com/products/dreame-x50-ultra-complete', 'X50 Ultra Complete'],
  ['DE', '/de/blog/interrupteur-connecte-comparatif', 'www.amazon.fr', 'homenurade-21',
    '5 Watt', 'https://www.aqara.com/en/product/light-switch-h2-eu/', 'Light Switch H2 EU'],
  ['GB', '/en/blog/sonnette-video-sans-abonnement', 'www.amazon.co.uk', 'homenurauk-21',
    'Always-On', 'https://www.tp-link.com/uk/support/faq/4626/', 'Video Doorbell E340'],
] as const

test.describe('Local buying guides without JavaScript', () => {
  test.use({ javaScriptEnabled: false, viewport: { width: 1366, height: 768 } })
  for (const [country, path, host, tag, constraint, source, model] of comparisons) {
    test('keeps buying constraints, sources and matching offers in ' + country, async ({ page }) => {
      await page.setExtraHTTPHeaders({ 'x-vercel-ip-country': country, DNT: '1' })
      expect((await page.goto(path))?.ok()).toBe(true)
      await expect(page.locator('article .prose').filter({ hasText: constraint }).first()).toBeVisible()
      await expect(page.locator(`article .prose a[href="${source}"]`).first()).toBeVisible()
      await expect(page.locator('article .prose a[href="#quick-answer-title"]')).toBeVisible()
      const verdict = page.locator('header section[aria-labelledby=quick-answer-title]')
      const picks = verdict.locator('ol > li')
      await expect(picks).toHaveCount(3)
      await expect(picks.first()).toContainText(model)
      const links = verdict.locator(`a[href^="https://${host}/"][data-aff-placement=quick_answer]:not([aria-hidden=true])`)
      await expect(links.first()).toBeInViewport()
      const offers = await links.evaluateAll((nodes) => nodes.map((node) => [node.getAttribute('href')!, node.getAttribute('rel')!]))
      expect(offers.length).toBeGreaterThanOrEqual(3)
      for (const [href, rel] of offers) {
        expect(new URL(href).searchParams.get('tag')).toBe(tag)
        expect(rel).toMatch(/\bsponsored\b/)
      }
    })
  }
})
