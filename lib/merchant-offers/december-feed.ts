import 'server-only'

import { DECEMBER_PROGRAMMES, DECEMBER_PRODUCTS, decemberProductPath } from './december-programmes'
import { parsePrice } from './feed'
import { vevorWebsiteOffers } from './vevor-fr'
import { narwalWebsiteOffers } from './narwal-fr'
import { awinAdvertiserOf } from './types'
import { getUkAwinOffers, httpsUrl } from './uk-awin-feed'

export async function decemberFeedProducts(advertiser: string) {
  const key = (Object.keys(DECEMBER_PROGRAMMES) as (keyof typeof DECEMBER_PROGRAMMES)[])
    .find((id) => DECEMBER_PROGRAMMES[id].advertiserId === advertiser)
  if (!key) return {}
  const programme = DECEMBER_PROGRAMMES[key]
  const narwal = key === 'narwalFr'
  const feedOnly = 'feedOnly' in programme && programme.feedOnly
  const zUltraStages = { currency: 0, identity: 0, date: 0, matched: 0 }
  const [records, website] = await Promise.all([getUkAwinOffers({
    ...programme,
    locale: 'feedLanguage' in programme ? programme.feedLanguage : programme.locale,
    diagnose: narwal ? (row, stage) => {
      if (/freo[\s-]+z[\s-]+ultra/i.test(row.product_name ?? '')) zUltraStages[stage]++
    } : undefined,
    match(row) {
      const tracked = httpsUrl(row.aw_deep_link ?? '')
      const url = httpsUrl(row.merchant_deep_link ?? '') ??
        (tracked && awinAdvertiserOf(tracked.href) === advertiser ? httpsUrl(tracked.searchParams.get('ued') ?? '') : null)
      if (!url) return undefined
      const host = url.hostname.replace(/^www\./, '')
      if (host !== programme.store && !(key === 'samsungCa' && host === 'shop.samsung.com')) return undefined
      const products: ReadonlyArray<{ path: string; names: readonly string[]; variantId?: string; query?: string; ean?: string; mpn?: string; feedVariant?: string; titlePattern?: RegExp }> = DECEMBER_PRODUCTS[key]
      const product = products.find(({ path, names, variantId, ean, mpn, feedVariant, titlePattern }) => {
        const feedPath = url.pathname.replace(/\/$/, '')
        const officialPath = path.replace(/\/$/, '')
        const samePage = officialPath === feedPath || (programme.store === 'mi.com' && officialPath + '/buy' === feedPath)
        if (!samePage && !(key === 'shellyDe' && path.slice('/de'.length) === feedPath)) return false
        if (key === 'vevorFr') {
          return !url.hash && !url.search && !!mpn && [row.mpn, row.merchant_product_id].includes(mpn)
        }
        if (key === 'ankerSolixDe') {
          // A product page may also sell panel kits, extensions or an Austrian VAT variant.
          const selection = url.searchParams.get('s_main')
          const variant = url.searchParams.get('varId') ?? url.searchParams.get('variant')
          return !url.hash && (!selection || selection === mpn) &&
            (!variant || variant === variantId) && (!url.searchParams.has('o_c') || url.searchParams.get('o_c') === 'de') &&
            Boolean(mpn && ([row.mpn, row.merchant_product_id, selection].includes(mpn) || variant === variantId)) &&
            !/\b(?:bundle|kit|set|solarpanel|erweiterungsakku|zubehör|ersatz)\b/i.test(row.product_name.replace(/ohne solarpanel/ig, ''))
        }
        if (programme.store === 'mi.com') {
          const country = url.searchParams.get('country')
          return !url.hash && !url.searchParams.has('variant') && (!country || country.toUpperCase() === programme.country) &&
            !!titlePattern?.test(row.product_name) &&
            !/\b(?:bundle|multipack|lot|accessor(?:io|ios|y|ies)|ersatz|spare|repuesto|ricambi[oi]|filter|filtro|filtre|recharge|replacement|kit)\b/i.test(row.product_name)
        }
        if (key === 'argendonUs') {
          const variant = url.searchParams.get('variant')
          return !url.hash && (!variant || variant === variantId) &&
            !!titlePattern?.test(row.product_name) &&
            (variant === variantId || /^(?:argendon)?shield35p$/i.test((row.mpn ?? '').replace(/[^a-z0-9]/gi, ''))) &&
            !/\b(?:bundle|kit|pack|filter|parts|pre[- ]?order|back[- ]?order)\b/i.test(row.product_name)
        }
        if (key === 'bissellUk') {
          const exactModel = [row.mpn, row.merchant_product_id].some((code) => code?.trim().toUpperCase() === mpn) ||
            (row.ean || row.upc || '').replace(/^0+/, '') === ean
          return !url.hash && !url.searchParams.has('variant') && exactModel &&
            !/\b(?:bundle|kit|pads?|filter|spare|replacement|formula|detergent|accessor(?:y|ies))\b/i.test(row.product_name)
        }
        if (key === 'goveeDe') {
          const variant = url.searchParams.get('variant')
          return !url.hash && (!variant || variant === variantId) &&
            [row.mpn, row.merchant_product_id].some((code) => code === mpn) &&
            !/\b(?:bundle|kit|set|pack|10\s*m|20\s*m)\b/i.test(row.product_name)
        }
        if (feedOnly) {
          const variant = url.searchParams.get('variant')
          const country = url.searchParams.get('country')
          if (url.hash || (variant && variant !== feedVariant) || (country && country !== programme.country)) return false
          if (mpn) return [row.mpn, row.merchant_product_id].some((code) =>
            code?.toUpperCase().replace(/[^A-Z0-9]/g, '') === mpn.replace(/[^A-Z0-9]/g, ''))
          return Boolean(ean && (row.ean || row.upc || '').replace(/^0+/, '') === ean)
        }
        if (!variantId) return !url.searchParams.has('variant')
        const listedVariant = url.searchParams.get('variant')
        const actualEan = (row.ean || row.upc || '').replace(/^0+/, '')
        if (narwal && !listedVariant) {
          // Some bundles reuse the base EAN. Also require the exact unbundled title.
          const model = row.product_name.toLowerCase().trim().replace(/^narwal\s+/, '')
            .replace(/\s+(?:aspirateur robot laveur|robot aspirateur laveur)$/, '')
          return actualEan === ean && names.some((name) => model === name.toLowerCase().replace(/^narwal /, ''))
        }
        return listedVariant === variantId && (!ean || !actualEan || actualEan === ean)
      })
      return product && decemberProductPath(product)
    },
  }, false), narwal ? narwalWebsiteOffers() : []])
  if (narwal) console.info('[narwal-fr] Freo Z Ultra feed rows', zUltraStages)
  for (const [path, offer] of website) {
    const fromFeed = records.get(path)
    if (offer.stock === 'out' || fromFeed?.stock !== 'in' || !parsePrice(fromFeed.price ?? '')) records.set(path, offer)
  }
  if (key === 'vevorFr') {
    // Official shop observations never displace a feed stock refusal or qualify for priority.
    const missing = DECEMBER_PRODUCTS.vevorFr.filter(({ path }) => {
      const feed = records.get(path)
      return feed?.stock !== 'out' && !(feed?.stock === 'in' && parsePrice(feed.price ?? ''))
    })
    for (const [path, item] of await vevorWebsiteOffers(missing)) records.set(path, item)
  }
  return Object.fromEntries(records)
}
