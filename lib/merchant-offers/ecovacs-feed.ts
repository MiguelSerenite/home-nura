import 'server-only'

import { gunzipSync } from 'node:zlib'
import { parseCsvRecords } from './csv'
import { awinFeedLastModified, createAFeedUrl, feedListUrl, parseFeedDate, parseFeedList, parsePrice } from './feed'
import { brandProductPaths, ECOVACS_PRODUCT_PATHS } from './brand-offers'
import { BRAND_PROGRAMMES, merchantStoreOf } from './types'
import { freshMerchantDate } from './priority'
import { freshEcovacsPrice, type EcovacsPrice } from './ecovacs-price'

const FEED_ID = '119005'
const COLUMNS = ['merchant_deep_link', 'aw_deep_link', 'search_price', 'currency', 'in_stock', 'last_updated']
const paths = new Set(ECOVACS_PRODUCT_PATHS)

function officialProductPath(value: string, host: string, paths: ReadonlySet<string>) {
  try {
    const url = new URL(value)
    if (url.protocol !== 'https:' || url.username || url.password || url.port) return null
    if (url.hostname.replace(/^www\./, '') === host.replace(/^www\./, '')) {
      if (paths.has(url.pathname)) return url.pathname
      if (host === BRAND_PROGRAMMES.emmaIt.host && paths.has(url.pathname + '/')) return url.pathname + '/'
    }
    // eufy's French store moved to /eu-fr; its product reference is still in the path.
    if (host === 'fr.eufy.com' && url.hostname === 'www.eufy.com' && url.pathname.startsWith('/eu-fr/')) {
      const path = url.pathname.slice('/eu-fr'.length)
      return paths.has(path) ? path : null
    }
    return null
  } catch {
    return null
  }
}

function pathFromAwin(url: string, store: string, host: string, paths: ReadonlySet<string>) {
  if (merchantStoreOf(url) !== store) return null
  return officialProductPath(new URL(url).searchParams.get('ued') ?? '', host, paths)
}

function parseBrandPrices(csv: string, now: number, store: string, host: string,
  paths: ReadonlySet<string>, feedImportedAt?: string, lastModified?: string | null,
) {
  const prices: Record<string, EcovacsPrice> = {}
  // The directory may have re-imported an unchanged file. No newer timestamp
  // (including the product row) can extend the lifetime of older evidence.
  const dates = [parseFeedDate(feedImportedAt ?? ''), lastModified].filter((date): date is string => !!date)
  if (dates.some(date => !freshMerchantDate(date, now))) return prices
  const feedDate = dates.sort()[0]
  const conflicts = new Set<string>()
  for (const row of parseCsvRecords(csv)) {
    const path = officialProductPath(row.merchant_deep_link ?? '', host, paths) ?? pathFromAwin(row.aw_deep_link ?? '', store, host, paths)
    if (!path || row.currency?.toUpperCase() !== 'EUR' || !/^(?:1|yes|true|in stock)$/i.test(row.in_stock?.trim() ?? '')) continue
    const amount = parsePrice(row.search_price ?? '')
    const rowDate = parseFeedDate(row.last_updated ?? '')
    if (rowDate && !freshMerchantDate(rowDate, now)) continue
    const checkedAt = rowDate && (!feedDate || rowDate < feedDate) ? rowDate : feedDate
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

export function parseEcovacsPrices(csv: string, now: number, feedImportedAt?: string) {
  const { store, host } = BRAND_PROGRAMMES.ecovacsFr
  return parseBrandPrices(csv, now, store, host, paths, feedImportedAt)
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
    const lastModified = awinFeedLastModified(response.headers)
    const feedList = await fetch(feedListUrl(key), {
      next: { revalidate: 3600 },
      signal: AbortSignal.timeout(3000),
    }).then(async (source) => source.ok ? parseFeedList(await source.text()) : []).catch(() => [])
    const importedAt = feedList.find((entry) => entry.advertiserId === BRAND_PROGRAMMES.ecovacsFr.advertiserId &&
      entry.feedId === FEED_ID)?.lastImported
    const { store, host } = BRAND_PROGRAMMES.ecovacsFr
    const prices = parseBrandPrices(csv, now, store, host, paths, importedAt ?? undefined, lastModified)
    console.info('[ecovacs-awin] feed HTTP', response.status, 'eligible prices', Object.keys(prices).length)
    return prices
  } catch {
    console.info('[ecovacs-awin] feed unavailable')
    return {}
  }
}

export async function brandFeedPrices(advertiser: string) {
  const known = brandProductPaths(advertiser)
  const key = process.env.AWIN_DATAFEED_KEY?.trim()
  if (!key || !known) return {}
  const { programme, paths } = known
  try {
    const response = await fetch(feedListUrl(key), {
      next: { revalidate: 3600 },
      signal: AbortSignal.timeout(3500),
    })
    if (!response.ok) return {}
    const entries = parseFeedList(await response.text()).filter((entry) => entry.advertiserId === advertiser)
    const result: Record<string, EcovacsPrice> = {}
    const conflicts = new Set<string>()
    const validPaths = new Set(paths)
    for (const entry of entries.slice(0, 6)) {
      try {
        const feed = await fetch(createAFeedUrl(key, entry.feedId, 'feedLanguage' in programme ? programme.feedLanguage : programme.locale, COLUMNS), {
          next: { revalidate: 3600 },
          signal: AbortSignal.timeout(4000),
        })
        if (!feed.ok) continue
        const data = Buffer.from(await feed.arrayBuffer())
        const csv = (data[0] === 0x1f && data[1] === 0x8b ? gunzipSync(data) : data).toString('utf8')
        const lastModified = awinFeedLastModified(feed.headers)
        const listedImport = parseFeedDate(entry.lastImported ?? '')
        const prices = parseBrandPrices(csv, Date.now(), programme.store, programme.host, validPaths, listedImport ?? undefined, lastModified)
        console.info(JSON.stringify({ event: 'awin_feed_import', programme: advertiser, feed: entry.feedId,
          lastModified, listedImport, matchedFresh: Object.keys(prices).length, inStockWithPrice: Object.keys(prices).length }))
        for (const [path, price] of Object.entries(prices)) {
          if (conflicts.has(path)) continue
          if (result[path] && result[path].amount !== price.amount) {
            conflicts.add(path)
            delete result[path]
          } else if (!result[path] || result[path].checkedAt < price.checkedAt) {
            result[path] = price
          }
        }
      } catch {
        // A failed download never publishes a price.
      }
    }
    console.info('[brand-awin] programme', advertiser, 'feeds', entries.length, 'eligible prices', Object.keys(result).length)
    return result
  } catch {
    return {}
  }
}
