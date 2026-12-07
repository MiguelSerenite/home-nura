import { readdir, readFile } from 'node:fs/promises'
import { join } from 'node:path'
import { expect, test } from '@playwright/test'
import { amazonMarket, isEuropeanVoltageModel } from '../lib/amazon'
import { getFloorCareMarket } from '../lib/floor-care/data'
import { FLOOR_CARE_GUIDES } from '../lib/floor-care/config'
import { pickAmazonUrl, pickName } from '../lib/floor-care/picks'
import { getMarketPages } from '../lib/market-pages/data'
import { marketPickUrl } from '../lib/market-pages/picks'
import { marketDecision, marketModelKeys, marketModelUrl } from '../lib/market-models'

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
  registry.delete('')
  return registry
}

for (const market of ['us', 'ca'] as const) {
  test('Every prerendered ' + market + ' page uses only verified local Amazon products', async () => {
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

test('Canadian air fryer guide links SL401 and T-fal to the exact Canadian product pages', async ({ page }) => {
  const path = '/ca/guides/airfryers'
  expect((await page.goto(path))?.status()).toBe(200)
  const { baseUrl, tag } = amazonMarket('ca')
  for (const asin of ['B0CZS6SS3Y', 'B0D3M69MFJ']) {
    await expect(page.locator(`a[href="${baseUrl}/dp/${asin}?tag=${tag}"]`).first()).toBeVisible()
  }
  await expect(page.locator('a[href*="B0CZPJ1HFP"], a[href*="B0CG6C26QW"]')).toHaveCount(0)
})
