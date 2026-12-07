export const ARTICLE_OFFER_MARKETS = ['us', 'ca'] as const
export type ArticleOfferMarket = (typeof ARTICLE_OFFER_MARKETS)[number]

const VARIANT = /^([a-z0-9-]+)--hn-(us|ca)$/i

export function articleOfferVariant(slug: string, market: ArticleOfferMarket) {
  return slug + '--hn-' + market
}

export function parseArticleOfferVariant(slug: string) {
  const match = VARIANT.exec(slug)
  return match ? { slug: match[1], market: match[2].toLowerCase() as ArticleOfferMarket } : { slug, market: undefined }
}

export function articleOfferMarket(country: string | undefined): ArticleOfferMarket | undefined {
  return country === 'US' ? 'us' : country === 'CA' ? 'ca' : undefined
}
