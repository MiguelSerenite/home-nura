import 'server-only'
import { decemberProductPath } from './december-programmes'
import { MEROSS_UK_PRODUCTS } from './meross-uk'

// Google Shopping can include the model code instead of the full UK SKU.
// In that case the shop's variant ID is mandatory, including for the lamp and hub.
export function merossUkFeedPath(url: URL, row: Record<string, string>) {
  if (url.origin !== 'https://shop.meross.com' || url.username || url.password || url.hash) return
  const product = MEROSS_UK_PRODUCTS.find(({ path }) => path === url.pathname)
  if (!product || (row.brand && row.brand.trim().toLowerCase() !== 'meross')) return
  const { model, mpn, variantId } = product
  const variants = url.searchParams.getAll('variant')
  if (url.searchParams.getAll('country').length > 1 || url.searchParams.getAll('currency').length > 1) return
  if (variants.length > 1 || (variants.length && variants[0] !== variantId)) return
  for (const [key, value] of url.searchParams) {
    if (key === 'variant' || key.startsWith('utm_')) continue
    if (key === 'country' && value === 'GB') continue
    if (key === 'currency' && value === 'GBP') continue
    return
  }
  const code = row.mpn?.trim().toUpperCase()
  if (code && code !== mpn && code !== model) return
  if (!variants.length && code !== mpn) return
  const title = row.product_name
  if (!new RegExp('\\b' + model + '\\b', 'i').test(title) ||
      /\b(?:EU|US|AU|CA|JP|bundle|refurbished|used|replacement|accessories|spare|pre[ _-]?order|back[ _-]?order)\b/i.test(title) ||
      (row.condition && row.condition.toLowerCase() !== 'new')) return
  if (model === 'MSS315MA') {
    const packs = title.match(/\b\d+[ -]?packs?\b/gi)
    if (packs?.length !== 1 || !/^2[ -]?pack$/i.test(packs[0]) || /\b(?:kit|set|pack of)\b/i.test(title)) return
  } else if (/\b(?:pack|kit|set)\b/i.test(title)) return
  // Keep the identity for conflict detection even when a price is ambiguous.
  if (!/^\d+(?:\.\d{1,2})? GBP$/.test(row.display_price) ||
      (row.sale_price && row.sale_price !== row.display_price)) row.stock_status = 'out_of_stock'
  return decemberProductPath(product)
}
