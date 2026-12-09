import 'server-only'

import { DECEMBER_PROGRAMMES, DECEMBER_PRODUCTS, decemberProductPath } from './december-programmes'
import { parsePrice } from './feed'
import { narwalWebsiteOffers } from './narwal-fr'
import { awinAdvertiserOf } from './types'
import { getUkAwinOffers, httpsUrl } from './uk-awin-feed'

export async function decemberFeedProducts(advertiser: string) {
  const key = (Object.keys(DECEMBER_PROGRAMMES) as (keyof typeof DECEMBER_PROGRAMMES)[])
    .find((id) => DECEMBER_PROGRAMMES[id].advertiserId === advertiser)
  if (!key) return {}
  const programme = DECEMBER_PROGRAMMES[key]
  const narwal = key === 'narwalFr'
  const zUltraStages = { currency: 0, identity: 0, date: 0, matched: 0 }
  const [records, website] = await Promise.all([getUkAwinOffers({
    ...programme,
    diagnose: narwal ? (row, stage) => {
      if (/freo[\s-]+z[\s-]+ultra/i.test(row.product_name ?? '')) zUltraStages[stage]++
    } : undefined,
    match(row) {
      const tracked = httpsUrl(row.aw_deep_link ?? '')
      const url = httpsUrl(row.merchant_deep_link ?? '') ??
        (tracked && awinAdvertiserOf(tracked.href) === advertiser ? httpsUrl(tracked.searchParams.get('ued') ?? '') : null)
      if (!url || url.hostname.replace(/^www\./, '') !== programme.store) return undefined
      const products: ReadonlyArray<{ path: string; names: readonly string[]; variantId?: string; ean?: string }> = DECEMBER_PRODUCTS[key]
      const product = products.find(({ path, names, variantId, ean }) => {
        if (path !== url.pathname.replace(/\/$/, '')) return false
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
  return Object.fromEntries(records)
}
