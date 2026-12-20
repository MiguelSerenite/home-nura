import { expect, test } from '@playwright/test'

const guides = [
  ['/fr/guides/couverture-chauffante', 'Sommaire du guide', 'homenuraen05-21', true, 'FR'],
  ['/es/guides/brasero-electrico', 'Índice de la guía', 'homenuraes-21', true, 'ES'],
  ['/en/blog/waermepumpentrockner-vergleich', 'Guide contents', 'homenurauk-21', false, 'GB'],
  ['/it/blog/test-ninja-foodi-max-dual-zone', 'Indice della recensione', 'homenurait-21', false, 'IT'],
] as const

for (const [path, label, tag, marketPage, country] of guides) {
  test(`renders a complete accessible buying guide on ${path}`, async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 })
    await page.setExtraHTTPHeaders({ 'x-vercel-ip-country': country, DNT: '1' })
    const response = await page.goto(path)
    expect(response?.ok()).toBe(true)
    await expect(page.locator('h1')).toHaveCount(1)
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', 'https://homenura.com' + path)
    await expect(page.locator('main time[datetime^="2026-12-20"]').first()).toBeVisible()
    const text = await page.locator(marketPage ? '[data-market-page-sections] > section' : 'article .prose').evaluateAll(sections => sections.map(section => {
      const clone = section.cloneNode(true) as HTMLElement
      clone.querySelectorAll('aside, [data-aff-placement]').forEach(item => item.remove())
      return clone.textContent ?? ''
    }))
    expect((text.join(' ').match(/[\p{L}\p{N}]+(?:[’'-][\p{L}\p{N}]+)*/gu) ?? []).length).toBeGreaterThanOrEqual(1800)
    const contents = page.getByRole('navigation', { name: label }).getByRole('link')
    expect(await contents.count()).toBeGreaterThanOrEqual(5)
    for (const href of await contents.evaluateAll(links => links.map(link => link.getAttribute('href')!))) {
      await expect(page.locator(href)).toHaveCount(1)
    }
    const merchant = page.locator('main a[data-aff-placement="quick_answer"][href*="amazon."]:visible').first()
    await expect(merchant).toBeInViewport({ ratio: 1 })
    expect(new URL((await merchant.getAttribute('href'))!).searchParams.get('tag')).toBe(tag)
    if (country === 'GB') {
      const links = await page.locator('main a[data-aff-placement="quick_answer"][href*="amazon.co.uk"]').evaluateAll(anchors => anchors.map(anchor => new URL((anchor as HTMLAnchorElement).href).searchParams.get('k')))
      expect(links).toEqual(expect.arrayContaining(['Bosch WQG245R2GB', 'Beko BM3T3822', 'Miele TQ 1000 WP Nova Edition']))
    }
    if (country === 'IT') {
      const ninja = page.locator('main a[href*="awinmid=32299"][data-awin-slot*="quick_answer"]').first()
      await expect(ninja).toHaveAttribute('rel', /sponsored nofollow/)
      const url = new URL((await ninja.getAttribute('href'))!)
      expect(url.searchParams.get('awinaffid')).toBe('1255925')
      expect(url.searchParams.get('ued')).toContain('/SL400EU.html')
      expect(url.searchParams.get('clickref')).toContain('quick_answer')
    }
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(390)
  })
}

test('continental readers retain their original European dryer verdict', async ({ page }) => {
  await page.setExtraHTTPHeaders({ 'x-vercel-ip-country': 'FR', DNT: '1' })
  await page.goto('/en/blog/waermepumpentrockner-vergleich')
  const href = await page.locator('main a[data-aff-placement="quick_answer"][href*="amazon."]').first().getAttribute('href')
  const url = new URL(href!)
  expect(url.hostname).toBe('www.amazon.fr')
  expect(url.searchParams.get('tag')).toBe('homenuraen05-21')
  expect(url.searchParams.get('k')).toBe('Bosch Serie 8 WRB247C40')
})
