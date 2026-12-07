import { amazonMarketModelUrl } from '@/lib/amazon'
import { hasMarketDecision, isMarketName, marketAsinOf, marketDecision, type NorthAmericanMarket } from '@/lib/market-models'

export const ARTICLE_OFFER_MARKETS = ['us', 'ca'] as const

export interface RegionalArticleOffer {
  name: string
  url: string
}

/** Use the exact local model name with the market's existing Global Earning link. */
export function regionalArticleOffers(models: readonly string[], market: NorthAmericanMarket): RegionalArticleOffer[] {
  const names = new Set<string>()
  for (const model of models) {
    const name = isMarketName(market, model)
      ? model
      : hasMarketDecision(market, model) ? marketDecision(market, model).name : null
    if (name) names.add(name)
  }
  return [...names].map((name) => ({
    name,
    url: amazonMarketModelUrl({ model: name, asin: marketAsinOf(market, name) }, market),
  }))
}
