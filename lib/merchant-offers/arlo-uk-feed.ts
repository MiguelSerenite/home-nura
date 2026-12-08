import 'server-only'

import { gunzipSync } from 'node:zlib'
import { connection } from 'next/server'
import { ARLO_UK_IMAGE_SOURCE, ARLO_UK_MODELS, ARLO_UK_PROGRAMME } from './arlo-uk'
import { parseCsvRecords } from './csv'
import { createAFeedUrl, feedListUrl, parseFeedDate, parseFeedList } from './feed'
import { freshMerchantDate } from './priority'

const COLUMNS = ['merchant_product_id', 'mpn', 'product_name', 'merchant_deep_link', 'merchant_image_url', 'display_price', 'search_price', 'currency', 'stock_status', 'in_stock', 'last_updated']
const AWIN_FETCH = { next: { revalidate: 6 * 60 * 60 }, redirect: 'error' } as const

export interface ArloFeedProduct {
  name: string
  checkedAt: string
  image?: string
  price?: string
  availability?: string
}

function httpsUrl(value: string) {
  try {
    const url = new URL(value)
    return url.protocol === 'https:' && !url.username && !url.password && !url.port ? url : null
  } catch {
    return null
  }
}

export function arloFeedProducts(csv: string, lastImported: string | null, now: number) {
  const products = new Map<string, ArloFeedProduct>()
  const duplicates = new Set<string>()
  const importedAt = parseFeedDate(lastImported ?? '')
  for (const row of parseCsvRecords(csv)) {
    const model = ARLO_UK_MODELS.find(({ sku }) => row.merchant_product_id === sku || row.mpn === sku)
    if (!model || !row.product_name || row.currency !== 'GBP') continue
    const productUrl = httpsUrl(row.merchant_deep_link ?? '')
    if (!productUrl || !/^(?:[^.]+\.)*arlo\.com$/.test(productUrl.hostname) ||
        productUrl.pathname.replace(/\/$/, '') !== new URL(model.destination).pathname) continue
    const checkedAt = importedAt ?? parseFeedDate(row.last_updated ?? '')
    if (!checkedAt || !freshMerchantDate(checkedAt, now)) continue
    if (products.has(model.sku)) duplicates.add(model.sku)
    const image = httpsUrl(row.merchant_image_url ?? '')
    products.set(model.sku, {
      name: row.product_name,
      checkedAt,
      image: image?.href.startsWith(ARLO_UK_IMAGE_SOURCE) ? image.href : undefined,
      price: row.display_price || (/^\d+(?:\.\d{1,2})?$/.test(row.search_price ?? '') ? row.search_price + ' GBP' : undefined),
      availability: row.stock_status || ({
        '1': 'In stock', 'yes': 'In stock', 'true': 'In stock',
        '0': 'Out of stock', 'no': 'Out of stock', 'false': 'Out of stock',
        'in stock': 'In stock', 'out of stock': 'Out of stock',
      } as Record<string, string>)[row.in_stock?.toLowerCase()],
    })
  }
  for (const sku of duplicates) products.delete(sku)
  return products
}

export async function getArloUkFeed() {
  const key = process.env.AWIN_DATAFEED_KEY?.trim()
  const configured = process.env.AWIN_FEED_LIST_URL?.trim()
  const url = httpsUrl(configured || (key ? feedListUrl(key) : ''))
  if (!url || !['ui.awin.com', 'productdata.awin.com'].includes(url.hostname)) return new Map<string, ArloFeedProduct>()
  await connection()

  try {
    const list = await fetch(url, { ...AWIN_FETCH, signal: AbortSignal.timeout(3500) })
    if (!list.ok) {
      console.info('[arlo-awin] feed list HTTP', list.status)
      return new Map<string, ArloFeedProduct>()
    }
    const feeds = parseFeedList(await list.text()).filter(({ advertiserId }) => advertiserId === ARLO_UK_PROGRAMME.advertiserId)
    const products = new Map<string, ArloFeedProduct>()
    const conflicts = new Set<string>()
    for (const entry of feeds.slice(0, 3)) {
      try {
        const feedUrl = httpsUrl(key ? createAFeedUrl(key, entry.feedId, 'en', COLUMNS) : (entry.url ?? ''))
        if (!feedUrl || feedUrl.hostname !== 'productdata.awin.com') continue
        // Keep separate cache entries when Awin publishes a new feed import.
        if (entry.lastImported) feedUrl.searchParams.set('lastImported', entry.lastImported)
        const response = await fetch(feedUrl, { ...AWIN_FETCH, signal: AbortSignal.timeout(4000) })
        if (!response.ok) continue
        const data = Buffer.from(await response.arrayBuffer())
        const csv = (data[0] === 0x1f && data[1] === 0x8b ? gunzipSync(data) : data).toString('utf8')
        for (const [sku, product] of arloFeedProducts(csv, entry.lastImported, Date.now())) {
          const prior = products.get(sku)
          if (prior && (prior.name !== product.name || prior.image !== product.image ||
            prior.price !== product.price || prior.availability !== product.availability)) conflicts.add(sku)
          if (!prior || prior.checkedAt < product.checkedAt) products.set(sku, product)
        }
      } catch {
        // Keep the checked merchant link available when a feed cannot be read.
      }
    }
    for (const sku of conflicts) products.delete(sku)
    console.info('[arlo-awin] feeds', feeds.length, 'matched products', products.size)
    return products
  } catch {
    console.info('[arlo-awin] feed list unavailable')
    return new Map<string, ArloFeedProduct>()
  }
}
