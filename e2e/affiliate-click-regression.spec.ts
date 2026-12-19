import { expect, test } from '@playwright/test'

const samples = [
  { path: '/it/blog/station-meteo-connectee-comparatif', country: 'IT', market: 'it', store: 'amazon.it', tag: 'homenurait-21' },
  { path: '/en/blog/robot-cuiseur-connecte-comparatif', country: 'GB', market: 'uk', store: 'amazon.co.uk', tag: 'homenurauk-21' },
  { path: '/en/blog/waermepumpentrockner-vergleich', country: 'GB', market: 'uk', store: 'amazon.co.uk', tag: 'homenurauk-21' },
] as const

for (const sample of samples) {
  for (const width of [390, 1440]) {
    test(`records a single qualified verdict click on ${sample.path} at ${width}px`, async ({ page, context, baseURL }) => {
      await page.setViewportSize({ width, height: width === 390 ? 844 : 900 })
      await context.setExtraHTTPHeaders({ 'x-vercel-ip-country': sample.country, DNT: '0' })
      const local = new URL(baseURL!)
      expect(['localhost', '127.0.0.1', '[::1]']).toContain(local.hostname)
      const origin = local.origin
      // Every external request is intercepted, including the affiliate popup's initial request.
      // The neutral fixture is served entirely by Playwright, never by Amazon or Awin.
      let neutralNavigations = 0
      await context.route('**/*', async (route) => {
        const url = new URL(route.request().url())
        if (url.origin === origin) {
          if (url.pathname.startsWith('/_vercel/insights/')) return route.abort()
          return route.continue()
        }
        if (route.request().isNavigationRequest()) {
          neutralNavigations++
          return route.fulfill({ contentType: 'text/html', body: '<p>Neutral merchant fixture</p>' })
        }
        return route.abort()
      })
      const clicks: unknown[] = []
      context.on('request', (request) => {
        if (new URL(request.url()).pathname === '/api/click' && request.method() === 'POST') clicks.push(request.postDataJSON())
      })
      await page.goto(sample.path)
      await page.waitForLoadState('networkidle')
      const link = page.locator('main a[data-aff-placement="quick_answer"][href*="amazon."]').first()
      await expect(link).toBeVisible()
      await expect(link).toHaveAttribute('href', new RegExp(sample.tag))
      await expect(link).toHaveAttribute('rel', /sponsored/)
      const response = context.waitForEvent('response', { predicate: (response) => new URL(response.url()).pathname === '/api/click' && response.request().method() === 'POST', timeout: 15_000 })
      await expect(link).toHaveAttribute('target', '_blank')
      await link.click()
      const accepted = await response
      expect(accepted.status()).toBe(204)
      expect(accepted.headers()['x-hn-click-accepted']).toBe('1')
      expect(accepted.headers()['x-hn-click-analytics']).toBe('client')
      await expect.poll(() => neutralNavigations).toBe(1)
      expect(clicks).toHaveLength(1)
      expect(clicks[0]).toMatchObject({ path: sample.path, placement: 'quick_answer', store: sample.store, tag: sample.tag })
    })
  }
}

for (const [source, target] of [
  ['/fr/blog/radiateur-electrique-connecte-guide', '/fr/guides/couverture-chauffante'],
  ['/es/confort-air/chauffages-appoint', '/es/guides/brasero-electrico'],
  ['/en/blog/lave-linge-connecte-guide', '/en/blog/waermepumpentrockner-vergleich'],
  ['/en/blog/centrale-vapeur-comparatif', '/en/blog/waermepumpentrockner-vergleich'],
]) {
  test(`links ${source} to ${target} in rendered content`, async ({ request }) => {
    const response = await request.get(source)
    expect(response.ok()).toBe(true)
    expect(await response.text()).toContain(`href="${target}"`)
  })
}
