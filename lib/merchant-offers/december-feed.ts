import 'server-only'

import { DECEMBER_PROGRAMMES, DECEMBER_PRODUCTS } from './december-programmes'
import { getUkAwinOffers, httpsUrl } from './uk-awin-feed'

export async function decemberFeedProducts(advertiser: string) {
  const key = (Object.keys(DECEMBER_PROGRAMMES) as (keyof typeof DECEMBER_PROGRAMMES)[])
    .find((id) => DECEMBER_PROGRAMMES[id].advertiserId === advertiser)
  if (!key) return {}
  const programme = DECEMBER_PROGRAMMES[key]
  const records = await getUkAwinOffers({
    ...programme,
    match(row) {
      const url = httpsUrl(row.merchant_deep_link ?? '')
      if (!url || url.hostname.replace(/^www\./, '') !== programme.store || url.searchParams.has('variant')) return undefined
      return DECEMBER_PRODUCTS[key].find(({ path }) => path === url.pathname.replace(/\/$/, ''))?.path
    },
  }, false)
  return Object.fromEntries(records)
}
