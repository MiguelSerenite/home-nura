import 'server-only'

import { ARLO_UK_IMAGE_SOURCE, ARLO_UK_MODELS, ARLO_UK_PROGRAMME } from './arlo-uk'
import { getUkAwinOffers, httpsUrl, parseUkAwinOffers, type UkAwinProgramme } from './uk-awin-feed'

const programme: UkAwinProgramme = {
  advertiserId: ARLO_UK_PROGRAMME.advertiserId,
  imageSources: [ARLO_UK_IMAGE_SOURCE],
  match(row) {
    const model = ARLO_UK_MODELS.find(({ sku }) => row.merchant_product_id === sku || row.mpn === sku)
    if (!model) return undefined
    const url = httpsUrl(row.merchant_deep_link ?? '')
    return url && /^(?:[^.]+\.)*arlo\.com$/.test(url.hostname) &&
      url.pathname.replace(/\/$/, '') === new URL(model.destination).pathname ? model.sku : undefined
  },
}

export function arloFeedProducts(csv: string, lastImported: string | null, now: number) {
  return parseUkAwinOffers(csv, lastImported, now, programme)
}

export function getArloUkFeed() {
  return getUkAwinOffers(programme)
}
