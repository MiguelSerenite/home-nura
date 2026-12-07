/**
 * Amazon affiliate links — single source of truth.
 *
 * Every outbound Amazon URL on the site (catalog cards, article blocks,
 * in-text CTAs, comparison tables, quick answers, category picks, Black
 * Friday pages) is built here, for the reader's language. Nothing else may
 * hard-code an Amazon store domain or a tracking ID (enforced by
 * tests/lib/affiliate-tags.test.ts).
 *
 * One French Associates account (store ID homenuraen05-21) with one
 * tracking ID per market, created and verified on 06/12/2026 in Associates Central
 * ("Gérez vos ID de suivi"). The market table below maps each language
 * version to a store and a tracking ID:
 *
 * - French keeps its existing homenuraen05-21 tracking ID.
 * - International IDs use the homenura prefix exclusively. The old
 *   homavise IDs remain on Homavise; their historical reports are mixed.
 *   The cutover is documented in docs/amazon-site-attribution.md.
 * - Italian links go straight to amazon.it with homenurait-21: SiteStripe
 *   on amazon.it (Store ID homenuraen05-21) offers that tracking ID, so
 *   direct amazon.it links are verified. Catalog ASINs amazon.it does not
 *   carry (AMAZON_MISSING_ASINS) link to a search for the model instead.
 * - US and Canadian links use the local storefront and an ASIN documented
 *   for that market. The catalog's European ASIN is never a fallback.
 * - The other international locales use Amazon France with Global Earning.
 */

import type { Lang } from '@/lib/i18n'

/** Market of a language version, as its tracking ID names it ("uk" for English, "se" for Swedish). */
export type AmazonMarketCode = 'fr' | 'uk' | 'de' | 'es' | 'it' | 'nl' | 'pl' | 'se' | 'us' | 'ca'

export interface AmazonMarket {
  /** Market the version is written for, reported with every affiliate click. */
  readonly market: AmazonMarketCode
  /** Store origin the links of this language version point to. */
  readonly baseUrl: string
  /** Store host as reported in click analytics ("amazon.fr"). */
  readonly marketplace: string
  /** Tracking ID of this language version on the French Associates account. */
  readonly tag: string
}

/** Store ID of the French Associates account, also the tracking ID of the French version. */
export const AMAZON_STORE_ID = 'homenuraen05-21'

const AMAZON_FR = { baseUrl: 'https://www.amazon.fr', marketplace: 'amazon.fr' } as const
const AMAZON_IT = { baseUrl: 'https://www.amazon.it', marketplace: 'amazon.it' } as const
const AMAZON_US = { baseUrl: 'https://www.amazon.com', marketplace: 'amazon.com' } as const
const AMAZON_CA = { baseUrl: 'https://www.amazon.ca', marketplace: 'amazon.ca' } as const

/** Store and tracking ID of every language version. */
export const AMAZON_MARKETS: Readonly<Record<Lang, AmazonMarket>> = {
  fr: { ...AMAZON_FR, market: 'fr', tag: AMAZON_STORE_ID },
  en: { ...AMAZON_FR, market: 'uk', tag: 'homenurauk-21' },
  de: { ...AMAZON_FR, market: 'de', tag: 'homenurade-21' },
  es: { ...AMAZON_FR, market: 'es', tag: 'homenuraes-21' },
  it: { ...AMAZON_IT, market: 'it', tag: 'homenurait-21' },
  nl: { ...AMAZON_FR, market: 'nl', tag: 'homenuranl03-21' },
  pl: { ...AMAZON_FR, market: 'pl', tag: 'homenurapl-21' },
  sv: { ...AMAZON_FR, market: 'se', tag: 'homenurase-21' },
  us: { ...AMAZON_US, market: 'us', tag: 'homenuraus-21' },
  ca: { ...AMAZON_CA, market: 'ca', tag: 'homenuraca-21' },
}

/**
 * Catalog ASINs a market's store does not carry (its product page is a
 * 404), each with the model name searched on that store instead. amazon.it,
 * checked on 31/10/2026: these two are missing, the other 22 catalog ASINs
 * exist. tests/lib/amazon-search.test.ts keeps each entry tied to a catalog
 * product whose French title contains the model name.
 */
export const AMAZON_MISSING_ASINS: Readonly<Partial<Record<Lang, Readonly<Record<string, string>>>>> = {
  it: {
    B0BYT67H2S: 'Instant Pot Duo Plus WhisperQuiet',
    B0FPWSDF86: 'Cosori Dual Blaze Smart',
  },
}

/** Every store host the site links to, for click validation. */
export const AMAZON_MARKETPLACES: readonly string[] = [
  ...new Set(Object.values(AMAZON_MARKETS).map((market) => market.marketplace)),
]

/** Every market code, for click validation and reports. */
export const AMAZON_MARKET_CODES: readonly AmazonMarketCode[] = Object.values(AMAZON_MARKETS).map((market) => market.market)

/** Every tracking ID the site links with, for click validation. */
export const AMAZON_TAGS: readonly string[] = Object.values(AMAZON_MARKETS).map((market) => market.tag)

/** Intended store for a North American offer routed via Global Earning. */
export function northAmericanTargetStore(market: 'us' | 'ca'): string {
  return AMAZON_MARKETS[market].marketplace
}

export function amazonMarket(lang: Lang): AmazonMarket {
  return AMAZON_MARKETS[lang]
}

/** Store host the links of `lang` point to ("amazon.it" for Italian). */
export function amazonMarketplace(lang: Lang): string {
  return AMAZON_MARKETS[lang].marketplace
}

/**
 * Search-results page for a model name on the reader's store, used for
 * models cited in articles that have no catalog entry and for catalog
 * products the store does not carry.
 */
export function amazonSearchUrl(query: string, lang: Lang): string {
  if (lang === 'us' || lang === 'ca') return ''
  const { baseUrl, tag } = AMAZON_MARKETS[lang]
  const params = new URLSearchParams({ k: query, tag })
  return `${baseUrl}/s?${params.toString()}`
}

/**
 * Product page on the reader's store ({store}/dp/{ASIN}?tag={tracking ID}),
 * or a search for the model when that store lacks the ASIN.
 */
export function amazonProductUrl(asin: string, lang: Lang): string {
  if (lang === 'us' || lang === 'ca') return ''
  const missingModel = AMAZON_MISSING_ASINS[lang]?.[asin]
  if (missingModel) return amazonSearchUrl(missingModel, lang)
  const { baseUrl, tag } = AMAZON_MARKETS[lang]
  return `${baseUrl}/dp/${encodeURIComponent(asin)}?tag=${tag}`
}

export const AMAZON_OWN_STORE_MARKETS: readonly Lang[] = ['fr', 'it', 'us', 'ca']

/** Regional electrical variants that must never appear in a North American offer. */
export function isEuropeanVoltageModel(value: string): boolean {
  return /\b(?:220|230|240)(?:\s*[–—-]\s*(?:230|240))?\s*(?:V\b|volts?\b)|\bSL400EU\b/i.test(value)
}

/** A local product listing from market-specific data, or no offer. */
export function amazonNorthAmericanProductUrl(asin: string | null, market: 'us' | 'ca'): string {
  if (!asin || !/^[A-Z0-9]{10}$/.test(asin) || asin === 'B0CZPJ1HFP') return ''
  const { baseUrl, tag } = AMAZON_MARKETS[market]
  return `${baseUrl}/dp/${asin}?tag=${tag}`
}

/** Market-specific links require a local ASIN in North America. */
export function amazonMarketModelUrl(
  { model, asin }: { readonly model: string; readonly asin: string | null },
  lang: Lang,
): string {
  if (lang === 'us' || lang === 'ca') return isEuropeanVoltageModel(model) ? '' : amazonNorthAmericanProductUrl(asin, lang)
  if (asin && AMAZON_OWN_STORE_MARKETS.includes(lang)) return amazonProductUrl(asin, lang)
  return amazonSearchUrl(model, lang)
}

/**
 * Any other page of the reader's store (Black Friday event page, Prime free
 * trial), with the tracking ID appended after the page's own parameters.
 */
export function amazonPageUrl(path: `/${string}`, lang: Lang, query: Readonly<Record<string, string>> = {}): string {
  const { baseUrl, tag } = AMAZON_MARKETS[lang]
  const params = new URLSearchParams({ ...query, tag })
  return `${baseUrl}${path}?${params.toString()}`
}
