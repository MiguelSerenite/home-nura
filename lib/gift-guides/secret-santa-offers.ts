import { amazonProductUrl } from '@/lib/amazon'
import { freshAmazonPrices, type AmazonPrice, type CreatorsMarket } from '@/lib/amazon-creators/price'
import { giftPriceForReference, type GiftReference } from './christmas-offers'

const CAP_EUROS = 20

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

export function secretSantaCandidates(market: CreatorsMarket) {
  const candidates = market === 'it' ? [...COMMON_CANDIDATES, ...ITALIAN_CANDIDATES] : COMMON_CANDIDATES
  return candidates.map((candidate) => ({ ...candidate, url: amazonProductUrl(candidate.asin, market) }))
}

export function verifiedSmallGiftOffers(market: CreatorsMarket, prices: Record<string, AmazonPrice>, now = Date.now()) {
  const fresh = freshAmazonPrices(prices, now)
  return secretSantaCandidates(market).flatMap((candidate) => {
    const price = giftPriceForReference(candidate, market, fresh)
    if (!price || !Number.isFinite(price.amount) || price.amount <= 0) return []
    return [{ category: candidate.category, model: candidate.model, url: candidate.url, price }]
  })
}

export function verifiedSecretSantaOffers(market: CreatorsMarket, prices: Record<string, AmazonPrice>, now = Date.now()) {
  const qualified = verifiedSmallGiftOffers(market, prices, now).filter(({ price }) => price.amount < CAP_EUROS)
  const categories = new Map<string, { category: string; model: string; url: string }>()
  for (const { category, model, url } of qualified) {
    if (!categories.has(category)) categories.set(category, { category, model, url })
  }
  return [...categories.values()]
}
