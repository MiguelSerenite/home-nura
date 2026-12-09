import 'server-only'

import { ARLO_FR_MODELS, ARLO_FR_PROGRAMME } from './arlo-fr'
import { ARLO_UK_IMAGE_SOURCE as ARLO_IMAGE_SOURCE } from './arlo-uk'
import { getUkAwinOffers, httpsUrl, parseUkAwinOffers, type UkAwinProgramme } from './uk-awin-feed'

const programme: UkAwinProgramme = {
  ...ARLO_FR_PROGRAMME,
  currency: 'EUR',
  imageSources: [ARLO_IMAGE_SOURCE],
  match(row) {
    const model = ARLO_FR_MODELS.find(({ sku }) => row.merchant_product_id === sku || row.mpn === sku)
    const url = httpsUrl(row.merchant_deep_link ?? '')
    if (!model || !url || !/^(?:[^.]+\.)*arlo\.com$/.test(url.hostname)) return
    const exact = new URL(model.path, 'https://' + ARLO_FR_PROGRAMME.host)
    if (url.pathname.replace(/\/$/, '') !== exact.pathname) return
    for (const [key, value] of url.searchParams) {
      if (key !== 'c' && key !== 't') continue
      if (value !== (exact.searchParams.get(key) ?? (key === 'c' ? 'white' : 'one.camera.kit'))) return
    }
    return model.path
  },
}

export function arloFrFeedProducts(csv: string, lastImported: string | null, now: number) {
  return parseUkAwinOffers(csv, lastImported, now, programme)
}

export async function getArloFrFeed() {
  return Object.fromEntries(await getUkAwinOffers(programme, false))
}
