import { januaryGuidesArePublished } from '../lib/gift-guides/seasonal-dates'
import { getListedBlackFridayPages } from '../lib/black-friday'
import { readdir, readFile } from 'node:fs/promises'
import { join } from 'node:path'
import { expect, test } from '@playwright/test'
import { amazonMarket, isEuropeanVoltageModel } from '../lib/amazon'
import { getFloorCareMarket } from '../lib/floor-care/data'
import { FLOOR_CARE_GUIDES } from '../lib/floor-care/config'
import { pickAmazonUrl, pickName } from '../lib/floor-care/picks'
import { getMarketPages } from '../lib/market-pages/data'
import { marketPickUrl } from '../lib/market-pages/picks'
import { hasMarketDecision, marketDecision, marketModelKeys, marketModelUrl } from '../lib/market-models'
import { CATEGORY_CATALOG_FILES } from '../lib/category-catalog/registry'
import { loadCatalogs } from '../lib/category-catalog/data'
import { staticProducts } from '../lib/products'
import { smartKitchenStaticProducts } from '../lib/smart-kitchen-products'

const APP = '.next/server/app'

async function htmlFiles(directory: string): Promise<string[]> {
  const entries = await readdir(directory, { withFileTypes: true })
  const folders = await Promise.all(entries.filter((entry) => entry.isDirectory() && !entry.name.endsWith('.segments'))
    .map((entry) => htmlFiles(join(directory, entry.name))))
  return [...entries.filter((entry) => entry.isFile() && entry.name.endsWith('.html')).map((entry) => join(directory, entry.name)), ...folders.flat()]
}

function safeProductOffers(market: 'us' | 'ca') {
  const registry = new Set<string>()
  for (const key of marketModelKeys(market)) {
    const { name } = marketDecision(market, key)
    if (name && !isEuropeanVoltageModel(name)) registry.add(marketModelUrl(market, name))
  }
  for (const guide of FLOOR_CARE_GUIDES) {
    for (const pick of getFloorCareMarket(market)[guide].picks) {
      if (!isEuropeanVoltageModel(pickName(pick))) registry.add(pickAmazonUrl(pick, market) ?? '')
    }
  }
  for (const page of getMarketPages().filter((entry) => entry.locale === market)) {
    for (const pick of page.picks) {
      if (!isEuropeanVoltageModel(pickName(pick))) registry.add(marketPickUrl(pick, market))
    }
  }
  const catalogSources = [...staticProducts, ...smartKitchenStaticProducts]
    .map((product) => ({ model: product.title.fr, asin: product.asin }))
  for (const catalog of loadCatalogs(CATEGORY_CATALOG_FILES).values()) {
    for (const product of catalog.models.filter((model) => model.markets.includes(market) && model.asin)) {
      catalogSources.push({ model: `${product.brand} ${product.model}`, asin: product.asin! })
    }
  }
  const { baseUrl, tag } = amazonMarket(market)
  for (const source of catalogSources) {
    if (hasMarketDecision(market, source.model) && marketDecision(market, source.model).status === 'same') {
      registry.add(`${baseUrl}/dp/${source.asin}?tag=${tag}`)
    }
  }
  registry.delete('')
  return registry
}

for (const market of ['us', 'ca'] as const) {
  test('Every prerendered ' + market + ' page uses Global Earning with exact searches or unchanged catalog ASINs', async () => {
    test.setTimeout(120_000)
    const { baseUrl, tag } = amazonMarket(market)
    const safeProducts = safeProductOffers(market)
    const variants = (await readdir(join(APP, 'en/blog')))
      .filter((name) => name.endsWith('--hn-' + market + '.html')).map((name) => join(APP, 'en/blog', name))
    const files = [join(APP, market + '.html'), ...await htmlFiles(join(APP, market)), ...variants]
    expect(files.length).toBeGreaterThan(1000)
    const failures: string[] = []
    let checked = 0

    for (const file of files) {
      const html = await readFile(file, 'utf8')
      for (const [anchor] of html.matchAll(/<a\b[^>]*>/g)) {
        const href = anchor.match(/\shref="([^"]*)"/)?.[1]?.replaceAll('&amp;', '&')
        const sponsored = /\brel="[^"]*\bsponsored\b/.test(anchor)
        if (!href) {
          if (sponsored) failures.push(file + ' has an empty sponsored link')
          continue
        }
        if (!/^https?:\/\/(?:www\.)?amazon\./i.test(href)) continue
        const url = new URL(href)
        checked++
        const generalEvent = sponsored && url.pathname === '/blackfriday' && url.searchParams.get('tag') === tag
        if (url.origin !== baseUrl || (!safeProducts.has(href) && !generalEvent) ||
            isEuropeanVoltageModel(anchor)) failures.push(file + ' → ' + href)
      }
    }
    expect(checked).toBeGreaterThan(100)
    expect(failures).toEqual([])
  })
}

for (const market of ['ca', 'us'] as const) {
  test(`${market} air fryer guide searches for the SL401 and T-fal EY245B50 by their local names`, async ({ page }) => {
    expect((await page.goto(`/${market}/guides/airfryers`))?.status()).toBe(200)
    const { baseUrl, tag } = amazonMarket(market)
    const links = await page.locator('a[rel~="sponsored"]').evaluateAll((anchors) =>
      anchors.map((anchor) => new URL((anchor as HTMLAnchorElement).href).href),
    )
    for (const model of ['Ninja DoubleStack XL 2-Basket Air Fryer (SL401)', 'T-fal Easy Fry Max 5L Air Fryer (EY245B50)']) {
      expect(links).toContain(`${baseUrl}/s?${new URLSearchParams({ k: model, tag })}`)
    }
    await expect(page.locator('a[href*="B0CZPJ1HFP"], a[href*="B0CG6C26QW"]')).toHaveCount(0)
  })
}

const englishGuides = [
  '/en/guides/cuisine-connectee',
  '/en/entretien-maison/fers-centrales-vapeur/meilleur-pour/famille-nombreuse',
  '/en/christmas-gifts',
  '/en/christmas-gifts/parents',
  '/en/christmas-gifts/home-cooks',
  '/en/christmas-gifts/smart-home',
  ...(januaryGuidesArePublished() ? ['/en/january-deals'] : []),
  '/en/black-friday',
  ...getListedBlackFridayPages('en').map(({ path }) => '/en' + path),
  '/en/guides/airfryers',
  '/en/guides/airfryer-vs-four',
  '/en/guides/best-electric-blanket',
  '/en/guides/best-electric-heaters-uk',
  '/en/guides/best-heated-airer',
  '/en/vs/ninja-vs-tower-air-fryer',
  '/en/vs/shark-vs-dyson-cordless-vacuum',
]

function taggedAmazonLinks(html: string): URL[] {
  return [...html.matchAll(/<a\b[^>]*\shref="(https:\/\/www\.amazon\.[^"]+)"/g)]
    .map(([, href]) => new URL(href.replaceAll('&amp;', '&')))
    .filter((url) => url.searchParams.has('tag'))
}

for (const market of ['us', 'ca'] as const) {
  test(`English guides only serve verified ${market} affiliate offers`, async ({ request }) => {
    const { baseUrl, tag } = amazonMarket(market)
    const safeProducts = safeProductOffers(market)
    test.setTimeout(120_000)
    const weather = await request.get('/en/confort-air/stations-meteo/meilleur-pour/pas-cher-moins-100', {
      headers: { 'x-vercel-ip-country': market.toUpperCase() },
    })
    expect(weather.ok()).toBe(true)
    const budget = await weather.text()
    expect(budget).toContain('data-regional-budget')
    expect(taggedAmazonLinks(budget)).toHaveLength(0)
    for (const slug of ['under-20', 'under-30', 'under-50', 'under-100', 'under-200', 'secret-santa']) {
      const response = await request.get('/en/christmas-gifts/' + slug, { headers: { 'x-vercel-ip-country': market.toUpperCase() } })
      expect(response.ok(), slug).toBe(true)
      const html = await response.text()
      expect(taggedAmazonLinks(html), slug).toHaveLength(0)
      expect(html).toContain(`href="/${market}/christmas-gifts"`)
      expect(html).not.toContain('data-amazon-verified-price')
    }
    for (const path of englishGuides) {
      const response = await request.get(path, { headers: { 'x-vercel-ip-country': market.toUpperCase() } })
      expect(response.ok(), path).toBe(true)
      expect(response.headers()['cache-control'], path).toContain('no-store')
      const html = await response.text()
      const links = taggedAmazonLinks(html)
      if (path.endsWith('/best-heated-airer')) {
        expect(links, path).toHaveLength(0)
        expect(html).toContain('We have no verified buying option for this guide')
      } else {
        expect(links.length, path).toBeGreaterThan(0)
        for (const url of links) {
          expect(url.origin, path).toBe(baseUrl)
          expect(url.searchParams.get('tag'), path).toBe(tag)
          if (path.startsWith('/en/black-friday') && url.pathname === '/blackfriday') continue
          expect(safeProducts.has(url.href), path + ' → ' + url.href).toBe(true)
        }
      }
      if (path.endsWith('/best-electric-blanket')) {
        expect(links.map((url) => url.searchParams.get('k'))).toContain('Westinghouse Heated Throw 50 x 60 in (KTHT-QCHVS-W)')
      }
    }
  })
}

test('UK guide links are retained after a North American request', async ({ request }) => {
  for (const slug of ['best-electric-blanket', 'best-heated-airer']) {
    const path = '/en/guides/' + slug
    const regional = await request.get(path, { headers: { 'x-vercel-ip-country': 'CA' } })
    expect(regional.ok(), path).toBe(true)
    const response = await request.get(path, { headers: { 'x-vercel-ip-country': 'GB' } })
    expect(response.ok(), path).toBe(true)
    const links = taggedAmazonLinks(await response.text())
    expect(links.length, path).toBeGreaterThan(0)
    expect(links.every((link) => link.hostname === 'www.amazon.co.uk' && link.searchParams.get('tag') === 'homenurauk-21'), path).toBe(true)
  }
})

test('the ten most visited English pages by US readers show a local buying option in the first mobile screen', async ({ page }) => {
  test.setTimeout(90_000)
  await page.setViewportSize({ width: 390, height: 844 })
  await page.setExtraHTTPHeaders({ DNT: '1', 'x-vercel-ip-country': 'US' })
  const paths = [
  "/en/blog/ninja-vs-philips-quel-choisir",
  "/en/blog/nettoyeur-vapeur-connecte",
  "/en/blog/robot-cuiseur-connecte-comparatif",
  "/en/blog/waermepumpentrockner-vergleich",
  "/en/blog/borne-recharge-voiture-electrique-maison",
  "/en/blog/robot-lave-vitre-comparatif",
  "/en/blog/sonnette-video-sans-abonnement",
  "/en/guides/probleme/balai-aspirateur-led-clignote",
  "/en/guides/probleme/serrure-code-pave-ne-repond",
  "/en/securite-maison/sonnettes-video/meilleur-pour/personne-agee"
]
  for (const path of paths) {
    expect((await page.goto(path))?.status(), path).toBe(200)
    const local = page.locator('main a[href*="amazon.fr"][href*="tag=homenuraus-21"]:visible').first()
    await expect(local, path).toBeVisible()
    const bounds = await local.boundingBox()
    expect(bounds?.y, path).toBeGreaterThanOrEqual(0)
    expect(bounds!.y + bounds!.height, path).toBeLessThanOrEqual(844)
    expect(await page.locator('main a[href*="tag=homenuraen05-21"], main a[href*="tag=homenurauk-21"]').count(), path).toBe(0)
    await expect(page.locator('[data-amazon-disclosure]').first(), path).toBeAttached()
  }
})
