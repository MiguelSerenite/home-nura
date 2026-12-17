import { expect, test } from '@playwright/test'

const guides = [
  ['/fr/blog/comparatif-robot-aspirateur-laveur', 'Sommaire du comparatif', 'homenuraen05-21'],
  ['/en/blog/nettoyeur-vapeur-connecte', 'Guide contents', null],
  ['/it/blog/ninja-vs-philips-quel-choisir', 'Indice del confronto', 'homenurait-21'],
] as const

for (const [path, navigationName, tag] of guides) {
  test('renders a complete long guide with a working contents menu on ' + path, async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 })
    const response = await page.goto(path)
    expect(response?.ok()).toBe(true)
    await expect(page.locator('h1')).toHaveCount(1)
    await expect(page.locator('link[rel=canonical]')).toHaveAttribute('href', 'https://homenura.com' + path)
    await expect(page.locator('meta[property="article:modified_time"]')).toHaveAttribute('content', /^2026-12-17/)
    const paragraphs = await page.locator('article .prose').evaluateAll((sections) => sections.map((section) => {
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
    const offer = page.locator('section[aria-labelledby="quick-answer-title"] a[rel~="sponsored"]:visible').first()
    await expect(offer).toBeInViewport({ ratio: 1 })
    if (tag) {
      const href = await page.locator('section[aria-labelledby="quick-answer-title"] a[href*="amazon."]:visible').first().getAttribute('href')
      expect(new URL(href!).searchParams.get('tag')).toBe(tag)
    }
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(390)
  })
}
