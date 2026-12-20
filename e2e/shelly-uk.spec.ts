import { expect, test } from '@playwright/test'
import { SHELLY_UK_IMAGE_SOURCES, SHELLY_UK_PAGES, shellyUkProductsFor } from '../lib/merchant-offers/shelly-uk'

test('all selected UK pages link to the exact Shelly products', async ({ request }) => {
  for (const path of SHELLY_UK_PAGES) {
    const response = await request.get('/en' + path)
    expect(response.ok(), path).toBe(true)
    const html = await response.text()
    const models = shellyUkProductsFor(path)
    expect([...html.matchAll(/<a\b[^>]+href="[^"]*awinmid=121796[^"]*"[^>]*>/g)]).toHaveLength(models.length)
    for (const { destination } of models) {
      expect(html).toContain(encodeURIComponent(destination))
    }
    expect(html).toContain('These offer notes were prepared with AI assistance.')
    if (models.some(({ fixedWiring }) => fixedWiring)) expect(html).toContain('Have a qualified electrician')
    expect(response.headers()['content-security-policy']).toContain(SHELLY_UK_IMAGE_SOURCES[1])
  }
})

test('translated pages and unrelated UK pages do not carry the programme', async ({ request }) => {
  for (const path of ['/fr/cuisine-connectee/prises-connectees', '/de/energie-domotique/interrupteurs',
    '/it/blog/detection-fuite-eau-connectee', '/es/blog/eclairage-connecte-comparatif', '/en/securite-maison/cameras-interieur']) {
    const response = await request.get(path)
    expect(response.ok(), path).toBe(true)
    expect(await response.text()).not.toContain('awinmid=121796')
    expect(response.headers()['content-security-policy']).not.toContain(SHELLY_UK_IMAGE_SOURCES[1])
  }
})

test('North American readers do not get UK Shelly offers on English pages', async ({ request }) => {
  test.setTimeout(90_000)
  for (const country of ['US', 'CA']) {
    for (const path of SHELLY_UK_PAGES) {
      const response = await request.get('/en' + path, { headers: { 'x-vercel-ip-country': country } })
      expect(response.ok(), path).toBe(true)
      expect(await response.text(), path).not.toContain('awinmid=121796')
    }
  }
})
