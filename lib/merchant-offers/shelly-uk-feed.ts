import 'server-only'

import { SHELLY_UK_IMAGE_SOURCES, SHELLY_UK_MODELS, SHELLY_UK_PROGRAMME } from './shelly-uk'
import { getUkAwinOffers, httpsUrl, parseUkAwinOffers, type UkAwinProgramme } from './uk-awin-feed'

const programme: UkAwinProgramme = {
  advertiserId: SHELLY_UK_PROGRAMME.advertiserId,
  imageSources: SHELLY_UK_IMAGE_SOURCES,
  match(row) {
    const url = httpsUrl(row.merchant_deep_link ?? '')
    if (!url || !/^(?:[^.]+\.)*shelly\.com$/.test(url.hostname)) return undefined
    return SHELLY_UK_MODELS.find(({ ean, productPath }) =>
      url.pathname.replace(/^\/(?:en-)?gb(?=\/)/i, '').replace(/\/$/, '') === productPath &&
      [row.ean, row.upc, row.mpn, row.merchant_product_id].some(value => value === ean || value === 'FG' + ean),
    )?.ean
  },
}

export function shellyFeedProducts(csv: string, lastImported: string | null, now: number) {
  return parseUkAwinOffers(csv, lastImported, now, programme)
}

export function getShellyUkFeed() {
  return getUkAwinOffers(programme)
}
