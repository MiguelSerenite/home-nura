import { amazonMarket } from '@/lib/amazon'

export type CreatorsMarket = 'fr' | 'it'

export const AMAZON_PRICE_COPY = {
  fr: {
    zone: 'Europe/Paris', label: 'Prix sur Amazon.fr', checked: 'relevé le', terms: 'Conditions du prix',
    disclaimer: 'Le prix et la disponibilité peuvent changer. Le prix et la disponibilité affichés sur Amazon.fr au moment de l’achat s’appliquent.',
    attribution: 'Les prix affichés proviennent d’Amazon. Amazon peut les modifier ou les retirer à tout moment.',
  },
  it: {
    zone: 'Europe/Rome', label: 'Prezzo su Amazon.it', checked: 'rilevato il', terms: 'Condizioni del prezzo',
    disclaimer: 'Prezzo e disponibilità possono cambiare. Si applicano il prezzo e la disponibilità indicati su Amazon.it al momento dell’acquisto.',
    attribution: 'I prezzi visualizzati provengono da Amazon, che può modificarli o rimuoverli in qualunque momento.',
  },
} as const

export interface AmazonPrice {
  displayAmount: string
  amount: number
  title?: string
  modelNumber?: string
  checkedAt: string
  href: string
}

export interface DatedAmazonOffer {
  href: string
  asin: string
  market: CreatorsMarket
  checkedAt: string
  displayAmount: string
}

export const PRICE_MAX_AGE_SECONDS = 60 * 60
const ASIN_PATH = /(?:^|\/)dp\/([A-Z0-9]{10})\/?$/

export function amazonPriceAsin(href: string, market: CreatorsMarket): string | undefined {
  try {
    const url = new URL(href)
    const { baseUrl, tag } = amazonMarket(market)
    if (url.origin !== baseUrl || url.username || url.password || url.searchParams.get('tag') !== tag) return undefined
    return url.pathname.match(ASIN_PATH)?.[1]
  } catch {
    return undefined
  }
}

interface OfferListing {
  availability?: { type?: string; minOrderQuantity?: number }
  condition?: { value?: string }
  isBuyBoxWinner?: boolean
  violatesMAP?: boolean
  dealDetails?: object | null
  type?: string | null
  price?: { money?: { amount?: number; currency?: string; displayAmount?: string } }
}

interface ItemsResponse {
  itemsResult?: { items?: unknown }
  itemResults?: { items?: unknown }
}

interface Item {
  asin: string
  detailPageURL: string
  itemInfo?: {
    title?: { displayValue?: string }
    manufactureInfo?: { model?: { displayValue?: string }; itemPartNumber?: { displayValue?: string } }
  }
  offersV2?: { listings?: OfferListing[] }
}

/** Return only the visible public price of a new, in-stock featured offer for the exact ASIN. */
export function parseAmazonPrices(
  body: unknown,
  market: CreatorsMarket,
  requested: readonly string[],
  checkedAt: string,
): Record<string, AmazonPrice> {
  const response = body as ItemsResponse | null
  const items = response?.itemsResult?.items ?? response?.itemResults?.items
  if (!Array.isArray(items)) return {}
  const prices: Record<string, AmazonPrice> = {}
  for (const item of items as (Item | null)[]) {
    if (!item || !requested.includes(item.asin) || typeof item.detailPageURL !== 'string' ||
      amazonPriceAsin(item.detailPageURL, market) !== item.asin || !Array.isArray(item.offersV2?.listings)) continue
    for (const listing of item.offersV2.listings) {
      if (!listing?.isBuyBoxWinner || listing.violatesMAP || listing.type || listing.dealDetails ||
        listing.condition?.value !== 'New' || (listing.availability?.minOrderQuantity ?? 1) > 1 || !['IN_STOCK', 'INSTOCK', 'INSTOCKSCARCE', 'IN_STOCK_SCARCE'].includes(listing.availability?.type ?? '')) continue
      const money = listing.price?.money
      if (money?.currency !== 'EUR' || typeof money.amount !== 'number' || !Number.isFinite(money.amount) || money.amount <= 0 ||
        typeof money.displayAmount !== 'string' || !money.displayAmount.trim()) continue
      const title = item.itemInfo?.title?.displayValue
      const modelNumber = item.itemInfo?.manufactureInfo?.model?.displayValue
      const partNumber = item.itemInfo?.manufactureInfo?.itemPartNumber?.displayValue
      prices[item.asin] = {
        displayAmount: money.displayAmount, amount: money.amount, checkedAt, href: item.detailPageURL,
        ...(typeof title === 'string' && title.trim() ? { title } : {}),
        ...([modelNumber, partNumber].some((value) => typeof value === 'string' && value.trim())
          ? { modelNumber: [modelNumber, partNumber].filter((value) => typeof value === 'string' && value.trim()).join(' ') }
          : {}),
      }
      break
    }
  }
  return prices
}

export function freshAmazonPrices(prices: Record<string, AmazonPrice>, now = Date.now()): Record<string, AmazonPrice> {
  return Object.fromEntries(Object.entries(prices).filter(([, price]) => {
    const age = now - Date.parse(price.checkedAt)
    return age >= 0 && age < PRICE_MAX_AGE_SECONDS * 1000
  }))
}
