import { amazonProductUrl } from '@/lib/amazon'
import { freshAmazonPrices, type AmazonPrice, type ChristmasPriceMarket } from '@/lib/amazon-creators/price'
import { giftPriceForReference, type GiftReference } from './christmas-offers'

const CAP_EUROS = 20
const FRENCH_HIGH_CAP_EUROS = 30

interface SmallGiftReference extends GiftReference {
  category: string
  model: string
}

const COMMON_CANDIDATES: readonly SmallGiftReference[] = [
  { category: 'stations-meteo', asin: 'B07TV364MZ', model: 'TempPro TP49', reference: /\bTP49\b/i },
  { category: 'eclairage-connecte', asin: 'B08GDC99PX', model: 'Tapo L530E (E27)', reference: /\bL530E\b/i },
]

const ITALIAN_CANDIDATES: readonly SmallGiftReference[] = [
  { category: 'stations-meteo', asin: 'B01H1R0K68', model: 'TempPro TP50', reference: /\bTP50\b/i },
  { category: 'stations-meteo', asin: 'B079JXY1RC', model: 'TempPro TP53', reference: /\bTP53\b/i },
  { category: 'eclairage-connecte', asin: 'B0CKXSYYH2', model: 'Tapo L535E (E27)', reference: /\bL535E\b/i },
  { category: 'eclairage-connecte', asin: 'B09KRVN7XG', model: 'Tapo L520E (E27)', reference: /\bL520E\b/i },
  {
    category: 'eclairage-connecte', asin: 'B08QRPVW9S', model: 'Tapo L510E (2 pezzi)',
    reference: /\bL510E\b/i, variant: /\b2\s*(?:pezzi|pz|pack|er-pack)\b/i,
  },
  { category: 'prises-connectees', asin: 'B09ZBGWYH9', model: 'Tapo P115', reference: /\bP115\b/i },
]

const FRENCH_CANDIDATES: readonly SmallGiftReference[] = [
  ...ITALIAN_CANDIDATES.filter(({ asin }) => asin !== 'B08QRPVW9S'),
  { category: 'stations-meteo', asin: 'B07BRP6K7H', model: 'Bresser Meteo Temp 7004200', reference: /\b7004200\b/i },
  { category: 'eclairage-connecte', asin: 'B08QRPVW9S', model: 'Tapo L510E (lot de 2)', reference: /\bL510E\b/i, variant: /lot de 2|\b2\s*(?:pièces|unités|pack)\b/i },
  {
    category: 'prises-connectees', asin: 'B08HKV28ZR', model: 'Tapo P100 FR (lot de 2)',
    reference: /\bP100\b/i, variant: /\bType E\b|\bP100[ (]+FR\b/i,
    exclude: /\b(?:[134]\s*pack|lot de [134])\b/i,
  },
  { category: 'hubs-domotique', asin: 'B07TTH5TMW', model: 'SwitchBot Hub Mini', reference: /\bHub Mini\b/i, exclude: /Matter/i },
]

export function verifiedFrenchSecretSantaBudgets(prices: Record<string, AmazonPrice>, now = Date.now()) {
  const picks = verifiedSmallGiftOffers('fr', prices, now)
  return [
    { limit: CAP_EUROS, picks: picks.filter(({ price }) => price.amount < CAP_EUROS).slice(0, 6) },
    { limit: FRENCH_HIGH_CAP_EUROS, picks: picks.filter(({ price }) => price.amount >= CAP_EUROS && price.amount < FRENCH_HIGH_CAP_EUROS).slice(0, 6) },
  ]
}

export function secretSantaCandidates(market: ChristmasPriceMarket, includeFrenchBudget = false) {
  const local = market === 'it' ? ITALIAN_CANDIDATES : includeFrenchBudget ? FRENCH_CANDIDATES : []
  const candidates = [...COMMON_CANDIDATES, ...local]
  return candidates.map((candidate) => ({ ...candidate, url: amazonProductUrl(candidate.asin, market) }))
}

export function verifiedSmallGiftOffers(market: ChristmasPriceMarket, prices: Record<string, AmazonPrice>, now = Date.now()) {
  const fresh = freshAmazonPrices(prices, now)
  return secretSantaCandidates(market, true).flatMap((candidate) => {
    const price = giftPriceForReference(candidate, market, fresh)
    if (!price || !Number.isFinite(price.amount) || price.amount <= 0) return []
    return [{ category: candidate.category, model: candidate.model, url: candidate.url, price }]
  })
}

export function verifiedSecretSantaOffers(market: ChristmasPriceMarket, prices: Record<string, AmazonPrice>, now = Date.now()) {
  const qualified = verifiedSmallGiftOffers(market, prices, now).filter(({ price }) => price.amount < CAP_EUROS)
  const categories = new Map<string, { category: string; model: string; url: string }>()
  for (const { category, model, url } of qualified) {
    if (!categories.has(category)) categories.set(category, { category, model, url })
  }
  return [...categories.values()]
}
