import { offerForEuropeanModel, offerForMarketName } from '@/lib/market-models/offers'
import { hasMarketDecision, isMarketName, type NorthAmericanMarket } from '@/lib/market-models'

export interface RegionalArticleOffer {
  name: string
  url: string
}

/** Project the exact regional models onto the active Global Earning route. */
export function regionalArticleOffers(models: readonly string[], market: NorthAmericanMarket): RegionalArticleOffer[] {
  const offers = new Map<string, RegionalArticleOffer>()
  for (const model of models) {
    const offer = hasMarketDecision(market, model)
      ? offerForEuropeanModel(model, market)
      : isMarketName(market, model) ? offerForMarketName(model, market) : null
    if (offer?.url && !offers.has(offer.name)) offers.set(offer.name, offer)
  }
  return [...offers.values()]
}
