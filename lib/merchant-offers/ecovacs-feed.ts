import 'server-only'

import { gunzipSync } from 'node:zlib'
import { parseCsvRecords } from './csv'
import { createAFeedUrl, feedListUrl, parseFeedDate, parseFeedList, parsePrice } from './feed'
import { ECOVACS_PRODUCT_PATHS } from './brand-offers'
import { BRAND_PROGRAMMES, merchantStoreOf } from './types'
import { freshEcovacsPrice, type EcovacsPrice } from './ecovacs-price'

const FEED_ID = '119005'
const COLUMNS = ['merchant_deep_link', 'aw_deep_link', 'search_price', 'currency', 'in_stock', 'last_updated']
const paths = new Set(ECOVACS_PRODUCT_PATHS)

function officialProductPath(value: string) {
  try {
    const url = new URL(value)
    const valid = url.protocol === 'https:' && url.hostname.replace(/^www\./, '') === BRAND_PROGRAMMES.ecovacsFr.store &&
      !url.username && !url.password && !url.port && paths.has(url.pathname)
    return valid ? url.pathname : null
  } catch {
    return null
  }
}

function pathFromAwin(url: string) {
  if (merchantStoreOf(url) !== BRAND_PROGRAMMES.ecovacsFr.store) return null
  return officialProductPath(new URL(url).searchParams.get('ued') ?? '')
}

export function parseEcovacsPrices(csv: string, now: number, feedImportedAt?: string) {
  const prices: Record<string, EcovacsPrice> = {}
  const conflicts = new Set<string>()
  for (const row of parseCsvRecords(csv)) {
    const path = officialProductPath(row.merchant_deep_link ?? '') ?? pathFromAwin(row.aw_deep_link ?? '')
    if (!path || row.currency?.toUpperCase() !== 'EUR' || !/^(?:1|yes|true|in stock)$/i.test(row.in_stock?.trim() ?? '')) continue
    const amount = parsePrice(row.search_price ?? '')
    const checkedAt = parseFeedDate(row.last_updated ?? '') ?? (feedImportedAt ? parseFeedDate(feedImportedAt) : null)
    const price = amount && checkedAt ? freshEcovacsPrice({ amount, checkedAt }, now) : undefined
    if (!price || conflicts.has(path)) continue
    if (prices[path] && prices[path].amount !== amount) {
      delete prices[path]
      conflicts.add(path)
      continue
    }
    if (!prices[path] || price.checkedAt > prices[path].checkedAt) prices[path] = price
  }
  return prices
}

export async function ecovacsFeedPrices() {
  const key = process.env.AWIN_DATAFEED_KEY?.trim()
  if (!key) return {}
  try {
    const response = await fetch(createAFeedUrl(key, FEED_ID, 'fr', COLUMNS), {
      next: { revalidate: 3600 },
      signal: AbortSignal.timeout(6000),
    })
    if (!response.ok) {
      console.info('[ecovacs-awin] feed HTTP', response.status)
      return {}
    }
    const data = Buffer.from(await response.arrayBuffer())
    const csv = (data[0] === 0x1f && data[1] === 0x8b ? gunzipSync(data) : data).toString('utf8')
    const now = Date.now()
    const parsed = parseEcovacsPrices(csv, now)
    const feedList = await fetch(feedListUrl(key), {
      next: { revalidate: 3600 },
      signal: AbortSignal.timeout(3000),
    }).then(async (source) => source.ok ? parseFeedList(await source.text()) : []).catch(() => [])
    const importedAt = feedList.find((entry) => entry.advertiserId === BRAND_PROGRAMMES.ecovacsFr.advertiserId &&
      entry.feedId === FEED_ID)?.lastImported
    const prices = importedAt ? parseEcovacsPrices(csv, now, importedAt) : parsed
    console.info('[ecovacs-awin] feed HTTP', response.status, 'eligible prices', Object.keys(prices).length)
    return prices
  } catch {
    console.info('[ecovacs-awin] feed unavailable')
    return {}
  }
}
