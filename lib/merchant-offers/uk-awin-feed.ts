import 'server-only'

import { gunzipSync } from 'node:zlib'
import { connection } from 'next/server'
import { parseCsvRecords } from './csv'
import { awinFeedLastModified, createAFeedUrl, feedListUrl, parseFeedDate, parseFeedList, parsePrice } from './feed'
import { freshMerchantDate, hasMerchantPrice } from './priority'

const COLUMNS = ['merchant_product_id', 'mpn', 'ean', 'upc', 'product_name', 'brand_name', 'condition', 'merchant_deep_link', 'aw_deep_link', 'merchant_image_url', 'display_price', 'search_price', 'currency', 'stock_status', 'in_stock', 'last_updated']
const AWIN_FETCH = { next: { revalidate: 6 * 60 * 60 }, redirect: 'error' } as const

export interface UkAwinProduct {
  name: string
  checkedAt: string
  image?: string
  price?: string
  availability?: string
  stock?: 'in' | 'out'
  source?: 'narwal-website'
}

export function httpsUrl(value: string) {
  try {
    const url = new URL(value)
    return url.protocol === 'https:' && !url.username && !url.password && !url.port ? url : null
  } catch {
    return null
  }
}

type FeedRow = Record<string, string>

export interface UkAwinProgramme {
  advertiserId: string
  imageSources: readonly string[]
  locale?: 'en' | 'de' | 'nl' | 'fr' | 'it' | 'es'
  feedId?: string
  /** Bound both model and import age. A newer product date cannot refresh an old import. */
  requireFreshImport?: boolean
  currency?: 'GBP' | 'EUR' | 'CAD' | 'USD'
  match: (row: FeedRow) => string | undefined
  diagnose?: (row: FeedRow, stage: 'currency' | 'identity' | 'date' | 'matched') => void
}

export function parseUkAwinOffers(csv: string, lastImported: string | null, now: number,
  { advertiserId, imageSources, match, currency = 'GBP', diagnose, requireFreshImport }: UkAwinProgramme,
  conflicts = new Set<string>(),
) {
  const products = new Map<string, UkAwinProduct>()
  const seen = new Set<string>()
  const importedAt = parseFeedDate(lastImported ?? '')
  for (const source of parseCsvRecords(csv)) {
    const google = !source.product_name && Boolean(source.title)
    const row: FeedRow = google ? {
      ...source, product_name: source.title, currency: source.price?.split(/\s+/).at(-1) ?? '',
      display_price: source.price ?? '', merchant_deep_link: source.link ?? '',
      merchant_image_url: source.image_link ?? '', stock_status: source.availability ?? '', ean: source.gtin ?? '',
    } : source
    if (!row.product_name || row.is_bundle === 'true' || Number(row.multipack) > 1) continue
    if (row.currency !== currency) {
      diagnose?.(row, 'currency')
      continue
    }
    const code = match(row)
    if (!code) {
      diagnose?.(row, 'identity')
      continue
    }
    const updated = parseFeedDate(row.last_updated ?? '')
    if (requireFreshImport && !importedAt) continue
    // A newer product timestamp cannot renew a stale (or future) catalogue.
    if (importedAt && !freshMerchantDate(importedAt, now)) continue
    if (row.last_updated && !freshMerchantDate(updated ?? undefined, now)) continue
    const checkedAt = importedAt && updated && importedAt < updated
      ? importedAt : updated ?? importedAt
    if (!checkedAt || !freshMerchantDate(checkedAt, now)) {
      diagnose?.(row, 'date')
      continue
    }
    diagnose?.(row, 'matched')
    // Count identity-confirmed rows even if their stock or price is later rejected.
    if (seen.has(code)) conflicts.add(code)
    seen.add(code)
    // Shelly DE uses "yes" in its condition field. Never apply this to another programme.
    const condition = row.condition?.trim().toLowerCase()
    const shellyYes = advertiserId === '121792' && condition === 'yes' &&
      !/\b(?:refurbished|used|gebraucht|generalüberholt|b-ware)\b/i.test(row.product_name)
    if (condition && !shellyYes && !/^(?:new|neu|neuf|nuovo|nuevo|nieuw)$/.test(condition)) continue
    const image = httpsUrl(row.merchant_image_url ?? '')
    const price = row.display_price || (/^\d+(?:\.\d{1,2})?$/.test(row.search_price ?? '') ? row.search_price + ' ' + currency : undefined)
    const stockText = (row.stock_status || row.in_stock || '').trim().toLowerCase()
    if (price && !hasMerchantPrice(price, currency)) continue
    if (row.stock_status && row.in_stock && /^(?:in[ _]stock|auf lager|lieferbar|op voorraad|en stock|available|1|yes|true)$/.test(stockText) &&
        !/^(?:1|yes|true|in[ _]stock|available|disponibile)$/i.test(row.in_stock.trim())) continue
    if (requireFreshImport) {
      // Never promote a contradictory stock flag, preorder or price in another currency.
      if (!price || !parsePrice(price) ||
          (row.search_price && parsePrice(row.search_price) !== parsePrice(price)) ||
          (row.in_stock && !/^(?:1|yes|true|in[ _]stock|available|disponibile)$/i.test(row.in_stock.trim())) ||
          /\b(?:pre[ -]?order|back[ -]?order|vorbestellung|preordine|preventa|voorbestelling)\b/i.test(row.product_name)) continue
    }
    const stock = /^(?:1|yes|true|in[ _]stock|auf lager|lieferbar|op voorraad|en stock|available)$/.test(stockText) ? 'in'
      : /^(?:0|no|false|out[ _]of[ _]stock|ausverkauft|épuisé)$/.test(stockText) ? 'out' : undefined
    products.set(code, {
      name: row.product_name,
      checkedAt,
      ...(stock ? { stock } : {}),
      image: image && imageSources.some((source) => image.href.startsWith(source)) ? image.href : undefined,
      price,
      availability: row.stock_status || ({
        '1': 'In stock', 'yes': 'In stock', 'true': 'In stock',
        '0': 'Out of stock', 'no': 'Out of stock', 'false': 'Out of stock',
        'in stock': 'In stock', 'out of stock': 'Out of stock',
      } as Record<string, string>)[row.in_stock?.toLowerCase()],
    })
  }
  // Propagate invalid rows as well as local duplicates across all feeds in this request.
  for (const sku of seen) {
    if (!products.has(sku)) conflicts.add(sku)
    if (conflicts.has(sku)) products.delete(sku)
  }
  return products
}

export async function getUkAwinOffers(programme: UkAwinProgramme, requestTimeRender = true) {
  const key = process.env.AWIN_DATAFEED_KEY?.trim()
  const configured = process.env.AWIN_FEED_LIST_URL?.trim()
  const url = httpsUrl(configured || (key ? feedListUrl(key) : ''))
  if (!url || !['ui.awin.com', 'productdata.awin.com'].includes(url.hostname)) return new Map<string, UkAwinProduct>()
  if (requestTimeRender) await connection()

  try {
    const list = await fetch(url, { ...AWIN_FETCH, signal: AbortSignal.timeout(3500) })
    if (!list.ok) {
      console.info('[uk-awin] programme', programme.advertiserId, 'feed list HTTP', list.status)
      return new Map<string, UkAwinProduct>()
    }
    const feeds = parseFeedList(await list.text()).filter(({ advertiserId, feedId }) =>
      advertiserId === programme.advertiserId && (!programme.feedId || programme.feedId === feedId),
    )
    const products = new Map<string, UkAwinProduct>()
    const conflicts = new Set<string>()
    for (const entry of feeds.slice(0, 3)) {
      try {
        if (programme.diagnose) console.info('[uk-awin] programme', programme.advertiserId, 'feed', entry.feedId,
          'import', parseFeedDate(entry.lastImported ?? '') ?? 'unknown')
        const listed = httpsUrl(entry.url ?? '')
        const allowed = listed && (listed.hostname === 'productdata.awin.com' ||
          (listed.hostname === 'ui.awin.com' && listed.pathname.startsWith('/productdata-darwin-download/'))) ? listed : null
        const classic = key && /^\d+$/.test(entry.feedId)
          ? httpsUrl(createAFeedUrl(key, entry.feedId, programme.locale ?? 'en', COLUMNS)) : null
        let response: Response | undefined
        for (const feedUrl of [classic, allowed]) {
          if (!feedUrl || (response?.ok ?? false)) continue
          // Keep separate cache entries when Awin publishes a new feed import.
          if (entry.lastImported) feedUrl.searchParams.set('lastImported', entry.lastImported)
          response = await fetch(feedUrl, { ...AWIN_FETCH, signal: AbortSignal.timeout(5500) }).catch(() => undefined)
        }
        if (!response?.ok) {
          console.info('[uk-awin] programme', programme.advertiserId, 'feed', entry.feedId, 'HTTP', response?.status ?? 'unavailable')
          continue
        }
        const data = Buffer.from(await response.arrayBuffer())
        const csv = (data[0] === 0x1f && data[1] === 0x8b ? gunzipSync(data) : data).toString('utf8')
        const lastModified = awinFeedLastModified(response.headers)
        const listedImport = parseFeedDate(entry.lastImported ?? '')
        const now = Date.now()
        const proofDates = [lastModified, listedImport].filter((date): date is string => !!date)
        if (proofDates.some((date) => !freshMerchantDate(date, now))) continue
        const importDate = proofDates.sort()[0] ?? null
        const rows = parseUkAwinOffers(csv, importDate, now, programme, conflicts)
        console.info(JSON.stringify({ event: 'awin_feed_import', programme: programme.advertiserId,
          feed: entry.feedId, lastModified, listedImport, matchedFresh: rows.size,
          inStockWithPrice: [...rows.values()].filter((row) => row.stock === 'in' && Boolean(row.price)).length }))
        for (const [sku, product] of rows) {
          const prior = products.get(sku)
          if (prior && (prior.name !== product.name || prior.image !== product.image ||
            prior.price !== product.price || prior.availability !== product.availability || prior.stock !== product.stock)) conflicts.add(sku)
          if (!prior || prior.checkedAt < product.checkedAt) products.set(sku, product)
        }
      } catch {
        // Keep the checked merchant link available when a feed cannot be read.
      }
    }
    for (const sku of conflicts) products.delete(sku)
    console.info('[uk-awin] programme', programme.advertiserId, 'feeds', feeds.length, 'matched products', products.size)
    return products
  } catch {
    console.info('[uk-awin] programme', programme.advertiserId, 'feed list unavailable')
    return new Map<string, UkAwinProduct>()
  }
}
