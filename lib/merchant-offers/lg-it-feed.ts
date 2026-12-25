import 'server-only'
import { sameAwinProduct } from './awin-product-scopes'
import { parsePrice } from './feed'
import { LG_IT_PRODUCTS } from './lg-it'
import { hasMerchantPrice } from './priority'

// A generic family name or a merchant's internal ID cannot identify a retail variant.
// Check both identifiers when both are supplied, even if the URL already matches.
export function lgItalyFeedPath(url: URL, row: Record<string, string>): string | undefined {
  if (url.origin !== 'https://www.lg.com' || url.search || url.hash) return
  const product = LG_IT_PRODUCTS.find(({ path }) => path === url.pathname.replace(/\/?$/, '/'))
  if (!product || /\b(?:bundle|kit|ricondizionat[oa]|refurbished|used|usato|pre[ -]?ordine|pre[ -]?order|ricambio|accessori[oa]?)\b/i.test(row.product_name)) return
  const gtin = 'ean' in product ? product.ean : undefined
  const brand = row.brand_name || row.brand
  if (!brand || (row.brand && row.brand.trim().toUpperCase() !== 'LG')) return
  const mpn = row.mpn?.trim()
  const ean = row.ean?.trim()
  if (!sameAwinProduct({ brand: 'LG', mpn: product.mpn, gtin }, { brand, mpn, gtin: ean })) return
  return product.path
}

export function hasLgItalyOffer(row: Record<string, string>): boolean {
  if (row.currency !== 'EUR') return false
  if (row.search_price && !/^\d+(?:[.,]\d{1,2})?$/.test(row.search_price)) return false
  const price = row.display_price || (row.search_price ? row.search_price + ' EUR' : '')
  const amount = price.replace(/€|EUR/i, '').trim()
  if (!hasMerchantPrice(price) || !/(?:€|EUR)/i.test(price) || !parsePrice(price) ||
      !/^(?:\d+(?:[.,]\d{1,2})?|\d{1,3}(?:\.\d{3})+(?:,\d{1,2})?|\d{1,3}(?:,\d{3})+(?:\.\d{1,2})?)$/.test(amount)) return false
  if (row.search_price && parsePrice(row.search_price) !== parsePrice(price)) return false
  const signals = [row.stock_status, row.in_stock].map((s) => s?.trim() ?? '').filter(Boolean)
  return signals.length > 0 && signals.every((s) => /^(?:1|yes|true|in[ _]stock|available|disponibile)$/i.test(s))
}
