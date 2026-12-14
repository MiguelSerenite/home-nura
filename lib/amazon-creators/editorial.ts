import 'server-only'

import { connection } from 'next/server'
import { amazonProductUrl } from '@/lib/amazon'
import { giftPriceForReference, recipientReference, type GiftReference } from '@/lib/gift-guides/christmas-offers'
import { christmasAmazonPrices, christmasPriceMarket } from './client'
import type { AnswerFirstHub } from '@/lib/catalog/answer-first'
import { getUkSearchIntent } from '@/lib/editorial/uk-search-intents'
import { ukEditorialReference } from './uk-references'
import { hasEditorialAmazonPrices } from './editorial-cohort'
import { amazonPriceAsin, creatorsProductUrl, type CreatorsMarket, type DatedAmazonOffer } from './price'

interface EditorialModel {
  name: string
  url: string
}

/** Public catalogue references, still conditional on an exact API offer in the reader's market. */
const REFERENCES: Readonly<Record<string, GiftReference>> = {
  'Eufy Video Doorbell E340': { asin: 'B0CF8RPX5M', reference: /\bE340\b|\bT8214(?:311)?\b/i, exclude: /kit|bundle/i },
  'TP-Link Tapo D235': { asin: 'B0DDL95M8Z', reference: /\bD235\b/i },
  'Netatmo Smart Smoke Alarm': { asin: 'B07F3HWJPD', reference: /\bNetatmo\b/i, variant: /fumée|smoke/i },
  'Dreame X50 Ultra Complete': { asin: 'B0DPB7RN2L', reference: /\bX50\s+Ultra\s+Complete\b/i },
  'Roborock Qrevo Curv 2 Flow': { asin: 'B0FS16B394', reference: /\bQrevo\s+Curv\s+2\s+Flow\b/i },
  'Dyson V15 Detect': { asin: 'B0979R48CX', reference: /\bV15\s+Detect\b/i, exclude: /Submarine|accessor|ricambio|batteria per/i },
  'eufy SoloCam S340': { asin: 'B0CF8R2P24', reference: /S340|\bT8170(?:3W1)?\b/i, exclude: /confezione da 2|lot de 2|\b2\s*pack|bundle/i },
  'Dreame H15 Pro': { asin: 'B0DT9Y8RWH', reference: /\bH15\s*Pro\b/i, exclude: /\bheat\b/i },
  'Apple AirTag (2nd generation)': {
    asin: 'B0GJTCB2QM', reference: /\bAirTag\b/i, variant: /2(?:e|ᵉ|ème|nd)\s*g[ée]n[ée]ration/i,
    exclude: /(?:pack|lot)\s*(?:de\s*)?4|\b4\s*(?:pack|pezzi|pcs)\b/i,
  },
  'X-Sense XS01-WX': { asin: 'B0BTPQRBKC', reference: /\bXS01[ -]?WX\b/i, exclude: /(?:lot|pack) de [2-9]/i },
  'Philips Hue Tap Dial Switch': { asin: 'B0B2PSDNV1', reference: /\bTap Dial\b/i },
  'Gardena smart Sensor': { asin: 'B08LNQGB99', reference: /\bsmart\s+Sensor\b/i, exclude: /(?:set|kit|Gateway)/i },
  'Dreame L40 Ultra': { asin: 'B0DCW1WZJ4', reference: /\bL40\s+Ultra\b/i, exclude: /\b(?:AE|Gen\s*2|CE)\b/i },
  'Aqara Hub M3': { asin: 'B0CWLHSKYC', reference: /\bHub\s*M3\b/i },
  'Cecotec Mambo Touch': { asin: 'B0BGSQZW3Q', reference: /\bMambo\s+Touch\b/i, exclude: /\bHabana\b/i },
}

// Confirmed on the local Amazon catalogue on 7 December 2026. A listing
// alone is not evidence of an eligible Creators API price.
const LOCAL_REFERENCES: Partial<Record<CreatorsMarket, Readonly<Record<string, GiftReference>>>> = {
  fr: {
    'Aqara Video Doorbell G4': {
      asin: 'B0BPHTL7MG', reference: /\bG4\b|\bSVD[ -]?C0[12]\b/i, exclude: /kit|bundle|G410/i,
    },
    'Reolink Battery Doorbell': {
      asin: 'B0CYGVPLLT', reference: /\bReolink\b/i,
      variant: /(?=.*(?:doorbell|sonnette))(?=.*(?:batterie|battery))/i, exclude: /home\s*hub|bundle/i,
    },
    'Philips Hue Bridge Pro': {
      asin: 'B0FKH9CD5C', reference: /\bHue\s+Bridge\s+Pro\b/i, exclude: /kit|bundle|starter/i,
    },
  },
  it: {
    'Ecowitt HP2551': {
      asin: 'B07XR745RH', reference: /\bHP2551\b/i,
      variant: /(?:7\s*in\s*1|stazione meteo|weather station)/i,
      exclude: /(?:solo|only) (?:console|sensor)|replacement|accessor|ricambio|915\s*MHz/i,
    },
    'Moulinex i-Companion Touch XL': {
      asin: 'B0B295THZG', reference: /\bHF938(?:E00)?\b/i,
      variant: /\bHF938E00\b|\bTouch\s+XL\b/i, exclude: /\bHF938(?!E00\b)[A-Z0-9]+\b/i,
    },
    'Reolink Argus 4 Pro': {
      asin: 'B0D1BNPRR6', reference: /\bArgus\s+4\s+Pro\b/i,
      exclude: /home\s*hub|ricondizionato/i,
    },
  },
}

function exactReference(name: string, market: CreatorsMarket) {
  return LOCAL_REFERENCES[market]?.[name] ?? REFERENCES[name] ?? recipientReference(name, market)
}

function offerKey({ name, url }: EditorialModel) {
  return JSON.stringify([name, url])
}

export async function editorialAmazonOffers(path: string, lang: string, models: readonly EditorialModel[]) {
  const market = lang === 'en' && getUkSearchIntent(path.slice(3), lang) ? 'en' : christmasPriceMarket(lang)
  const offers = new Map<string, DatedAmazonOffer>()
  if (!market || (market !== 'en' && !hasEditorialAmazonPrices(path))) return offers

  const candidates = models.flatMap<{ model: EditorialModel; url: string; asin: string; reference?: GiftReference; ukModel?: string }>((model) => {
    if (!model.url) return []
    if (market === 'en') {
      const reference = ukEditorialReference(model.name, model.url)
      return reference ? [{ model, url: creatorsProductUrl(reference.asin, market), asin: reference.asin, reference, ukModel: reference.ukModel }] : []
    }
    const asin = amazonPriceAsin(model.url, market)
    if (asin) return [{ model, url: model.url, asin, reference: undefined }]
    const reference = exactReference(model.name, market)
    if (!reference) return []
    return [{ model, url: amazonProductUrl(reference.asin, market), asin: reference.asin, reference }]
  })
  if (!candidates.length) return offers
  await connection()
  const prices = await christmasAmazonPrices(market, candidates.map(({ url }) => url))
  for (const { model, asin, reference, ukModel } of candidates) {
    const price = reference ? giftPriceForReference(reference, market, prices) : prices[asin]
    if (price && amazonPriceAsin(price.href, market) === asin) {
      offers.set(offerKey(model), { href: price.href, asin, market, checkedAt: price.checkedAt, displayAmount: price.displayAmount, ...(ukModel ? { ukModel } : {}) })
    }
  }
  return offers
}

export function editorialAmazonOffer(offers: ReadonlyMap<string, DatedAmazonOffer>, name: string, url: string) {
  return offers.get(offerKey({ name, url }))
}

export function editorialAmazonPick<T extends { model: string; url: string }>(offers: ReadonlyMap<string, DatedAmazonOffer>, pick: T) {
  const offer = editorialAmazonOffer(offers, pick.model, pick.url)
  return offer ? { ...pick, url: offer.href, amazonOffer: offer } : pick
}

export function hubAmazonModels(hub: AnswerFirstHub | null) {
  return [
    ...(hub?.picks ?? []).map(({ model, url }) => ({ name: model, url })),
    ...(hub?.comparison?.rows ?? []).flatMap(({ link }) => link ?? []),
  ]
}
