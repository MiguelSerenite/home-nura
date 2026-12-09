import 'server-only'

import { DECEMBER_PROGRAMMES, DECEMBER_PRODUCTS, decemberProductPath } from './december-programmes'
import { awinAdvertiserOf } from './types'
import { getUkAwinOffers, httpsUrl } from './uk-awin-feed'

export async function decemberFeedProducts(advertiser: string) {
  const key = (Object.keys(DECEMBER_PROGRAMMES) as (keyof typeof DECEMBER_PROGRAMMES)[])
    .find((id) => DECEMBER_PROGRAMMES[id].advertiserId === advertiser)
  if (!key) return {}
  const programme = DECEMBER_PROGRAMMES[key]
  const records = await getUkAwinOffers({
    ...programme,
    match(row) {
      const tracked = httpsUrl(row.aw_deep_link ?? '')
      const url = httpsUrl(row.merchant_deep_link ?? '') ??
        (tracked && awinAdvertiserOf(tracked.href) === advertiser ? httpsUrl(tracked.searchParams.get('ued') ?? '') : null)
      if (!url || url.hostname.replace(/^www\./, '') !== programme.store) return undefined
      const products: ReadonlyArray<{ path: string; names: readonly string[]; variantId?: string; ean?: string }> = DECEMBER_PRODUCTS[key]
      const product = products.find(({ path, variantId, ean }) => {
        if (path !== url.pathname.replace(/\/$/, '')) return false
        if (!variantId) return !url.searchParams.has('variant')
        if (url.searchParams.get('variant') !== variantId) return false
        const actualEan = (row.ean || row.upc || '').replace(/^0+/, '')
        return !ean || !actualEan || actualEan === ean
      })
      return product && decemberProductPath(product)
    },
  }, false)
  return Object.fromEntries(records)
}
