import { hasMarketDecision, isMarketName, marketDecision, marketModelUrl, type NorthAmericanMarket } from '@/lib/market-models'

export interface RegionalArticleOffer {
  name: string
  url: string
}

/** Use verified local offers for the exact regional models. */
export function regionalArticleOffers(models: readonly string[], market: NorthAmericanMarket): RegionalArticleOffer[] {
  const names = new Set<string>()
  for (const model of models) {
    const name = isMarketName(market, model)
      ? model
      : hasMarketDecision(market, model) ? marketDecision(market, model).name : null
    if (name) names.add(name)
  }
  return [...names].flatMap((name) => {
    const url = marketModelUrl(market, name)
    return url ? [{ name, url }] : []
  })
}
