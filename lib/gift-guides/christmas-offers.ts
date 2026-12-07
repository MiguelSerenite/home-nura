import { amazonProductUrl } from '@/lib/amazon'
import { amazonPriceAsin, freshAmazonPrices, type AmazonPrice, type CreatorsMarket } from '@/lib/amazon-creators/price'
import type { CategoryPick } from '@/lib/catalog/category-guides'

export const CHRISTMAS_BUDGET_CAPS = [20, 30, 50, 100] as const

export interface GiftReference {
  asin: string
  reference: RegExp
  variant?: RegExp
  exclude?: RegExp
}

const MULTIPACK = /\b(?:lot de [2-9]|[2-9]\s*(?:pezzi|pz|pack|ampoules|st(?:ü|u)ck)|confezione da [2-9]|starter kit|kit de démarrage)\b/i
const TWO_PACK = /(?:\b(?:lot de|confezione da|pack de)\s*2\b|\b2[\s-]*(?:pz|pezzi|pack|er-pack|ampoules|caméras|camere|telecamere|cam)\b)/i

const L535E: GiftReference = { asin: 'B0CKXSYYH2', reference: /\bL535E\b/i, exclude: MULTIPACK }
const C520WS: GiftReference = { asin: 'B0CCW8GHT8', reference: /\bC520WS\b/i, exclude: MULTIPACK }

// A sourced ASIN is only a candidate. The same market's Creators API must
// corroborate the model, variant and public offer before the link can change.
const RECIPIENT_REFERENCES: Readonly<Record<string, GiftReference>> = {
  'Philips Hue White and Color Ambiance E27': {
    asin: 'B0FJ8TQFGP', reference: /\bHue\b/i, variant: /(?=.*\bE27\b)(?=.*colou?r|.*couleur|.*colori)/i, exclude: MULTIPACK,
  },
  'TP-Link Tapo L535E': L535E,
  'Govee RGBIC LED Strip H619A': { asin: 'B098PF7VMT', reference: /\bH619A\b/i },
  'Bresser Wi-Fi ClearView Weather Station 7-in-1': {
    asin: 'B08HR29CPQ', reference: /\b7002586\b/i, variant: /7[\s-]*(?:en|in|in-)?[\s-]*1|7[\s-]*[àa][\s-]*1/i,
    exclude: /\b7902586\b|base aggiuntiva|basisstation|station de base supplémentaire/i,
  },
  'Netatmo Smart Weather Station': { asin: 'B0098MGWA8', reference: /\bNWS01-EC\b/i },
  'eufyCam S3 Pro': {
    asin: 'B0DDSVS5H5', reference: /\bS3\s*Pro\b/i, variant: new RegExp(TWO_PACK.source + '|\\bT88923W1\\b', 'i'),
  },
  'TP-Link Tapo C520WS': C520WS,
  'Cosori Dual Blaze, friggitrice ad aria smart - 6,4 L': {
    asin: 'B0DQ16L5JH', reference: /\bCAF[- ]?P583S\b/i, variant: /\b6[,.]4\s*l\b/i,
  },
}

const ITALIAN_P100: GiftReference = {
  asin: 'B083FF167K', reference: /\bP100\b/i, variant: /(?:\b4\s*(?:pz|pezzi|pack|prese)\b|\bconfezione da 4\b)/i,
}

interface BudgetReference extends GiftReference {
  model: string
}

const BUDGET_REFERENCES: readonly BudgetReference[] = [
  { asin: 'B07BRP6K7H', model: 'Bresser Meteo Temp 7004200', reference: /\b7004200\b/i },
  { asin: 'B07TTH5TMW', model: 'SwitchBot Hub Mini', reference: /\bHub\s+Mini\b/i, exclude: /\bMatter\b/i },
  { asin: 'B0C8NYMBRR', model: 'Tapo C325WB', reference: /\bC325WB\b/i, exclude: MULTIPACK },
  { asin: 'B0B7RZBWLR', model: 'Philips Airfryer HD9252/70', reference: /\bHD9252[\s/-]*70\b/i },
]

export function recipientReference(model: string, market: CreatorsMarket): GiftReference | undefined {
  if (market === 'it' && model === 'TP-Link Tapo P100, confezione da 4 prese smart') return ITALIAN_P100
  return RECIPIENT_REFERENCES[model]
}

export function giftPriceForReference(reference: GiftReference, market: CreatorsMarket, prices: Record<string, AmazonPrice>) {
  const price = prices[reference.asin]
  if (!price?.title || amazonPriceAsin(price.href, market) !== reference.asin) return undefined
  const identity = price.title + ' ' + (price.modelNumber ?? '')
  if (!reference.reference.test(identity) || (reference.variant && !reference.variant.test(identity)) ||
    reference.exclude?.test(price.title)) return undefined
  return price
}

export function christmasPriceLinks(picks: readonly CategoryPick[], market: CreatorsMarket) {
  const alternates = picks.flatMap(({ model }) => recipientReference(model, market)?.asin ?? [])
  return [
    ...picks.map(({ url }) => url),
    ...[...alternates, ...BUDGET_REFERENCES.map(({ asin }) => asin)].map((asin) => amazonProductUrl(asin, market)),
  ]
}

export function christmasRecipientPrice(pick: Pick<CategoryPick, 'model' | 'url'>, market: CreatorsMarket, prices: Record<string, AmazonPrice>, lookupExact: boolean) {
  const originalAsin = amazonPriceAsin(pick.url, market)
  const originalPrice = originalAsin ? prices[originalAsin] : undefined
  if (originalPrice && amazonPriceAsin(originalPrice.href, market) === originalAsin) {
    return { price: originalPrice, status: 'original-asin' }
  }
  const exact = lookupExact ? recipientReference(pick.model, market) : undefined
  if (exact) {
    const price = giftPriceForReference(exact, market, prices)
    if (price) return { price, status: originalAsin ? 'local-asin' : 'verified-asin' }
    return { status: prices[exact.asin] ? 'variant-unconfirmed' : 'candidate-without-eligible-price' }
  }
  return { status: originalAsin ? 'asin-without-eligible-price' : 'search-without-asin' }
}

export function christmasBudgetPicks(picks: readonly CategoryPick[], smallGifts: readonly CategoryPick[], market: CreatorsMarket, prices: Record<string, AmazonPrice>, now = Date.now()) {
  const fresh = freshAmazonPrices(prices, now)
  const entries = new Map<string, { pick: CategoryPick; amount: number }>()
  const existing = picks.map((pick) => ({ pick, price: christmasRecipientPrice(pick, market, fresh, true).price }))
  const small = smallGifts.map((pick) => ({ pick, price: christmasRecipientPrice(pick, market, fresh, false).price }))
  const extras = BUDGET_REFERENCES.map((reference) => ({
    pick: { model: reference.model, url: amazonProductUrl(reference.asin, market) },
    price: giftPriceForReference(reference, market, fresh),
  }))
  for (const { pick, price } of [...existing, ...small, ...extras]) {
    const asin = price && amazonPriceAsin(price.href, market)
    if (asin && price && Number.isFinite(price.amount) && price.amount > 0 && !entries.has(asin)) {
      entries.set(asin, { pick: { ...pick, url: price.href }, amount: price.amount })
    }
  }
  return CHRISTMAS_BUDGET_CAPS.map((cap, index) => {
    const floor = CHRISTMAS_BUDGET_CAPS[index - 1] ?? 0
    return [...entries.values()].filter(({ amount }) => amount >= floor && amount < cap)
      .sort((a, b) => a.amount - b.amount).slice(0, 3).map(({ pick }) => pick)
  })
}
