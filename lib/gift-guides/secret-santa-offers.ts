import { amazonProductUrl } from '@/lib/amazon'
import { amazonPriceAsin, freshAmazonPrices, type AmazonPrice, type CreatorsMarket } from '@/lib/amazon-creators/price'

const CAP_EUROS = 20

// One thermometer and one single E27 bulb. Market availability, exact model
// and price still have to be confirmed by Creators API before display.
const CANDIDATES = [
  { category: 'stations-meteo', asin: 'B07TV364MZ', model: 'TempPro TP49', modelCode: /\bTP49\b/i },
  { category: 'eclairage-connecte', asin: 'B08GDC99PX', model: 'Tapo L530E (E27)', modelCode: /\bL530E\b/i },
] as const

export function secretSantaCandidates(market: CreatorsMarket) {
  return CANDIDATES.map((candidate) => ({ ...candidate, url: amazonProductUrl(candidate.asin, market) }))
}

export function verifiedSecretSantaOffers(market: CreatorsMarket, prices: Record<string, AmazonPrice>, now = Date.now()) {
  const fresh = freshAmazonPrices(prices, now)
  return secretSantaCandidates(market).flatMap(({ category, model, modelCode, asin, url }) => {
    const price = fresh[asin]
    if (!price?.title || !modelCode.test(price.title) || !Number.isFinite(price.amount) ||
      price.amount <= 0 || price.amount >= CAP_EUROS || amazonPriceAsin(price.href, market) !== asin) return []
    return [{ category, model, url }]
  })
}
