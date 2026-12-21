import 'server-only'
import { DECEMBER_PRODUCTS, DECEMBER_PROGRAMMES } from './december-programmes'
import { freshMerchantDate } from './priority'
import type { UkAwinProduct } from './uk-awin-feed'

type Station = (typeof DECEMBER_PRODUCTS.vevorFr)[number]
const origin = 'https://' + DECEMBER_PROGRAMMES.vevorFr.host
const euros = new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'EUR' })

// Limit the fallback to the single new, French SKU offered by VEVOR itself.
export function vevorObservation(station: Station, html: string, checkedAt: string): UkAwinProduct | undefined {
  if (!freshMerchantDate(checkedAt)) return
  for (const [, json] of html.matchAll(/<script\b[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi)) {
    try {
      const item = JSON.parse(json)
      if (item?.['@type'] !== 'Product' || item.sku !== station.mpn || item.mpn !== station.mpn ||
          !Array.isArray(item.offers) || item.offers.length !== 1) continue
      const [offer] = item.offers
      if (offer?.['@type'] !== 'Offer' || offer.url !== origin + station.path ||
          offer.seller?.name?.toLowerCase() !== 'vevor' || offer.priceCurrency !== 'EUR' ||
          offer.itemCondition !== 'https://schema.org/NewCondition') return
      const product = { name: station.names[0], checkedAt, source: 'vevor-website' as const }
      if (offer.availability !== 'https://schema.org/InStock') return { ...product, stock: 'out' }
      if (!Number.isFinite(offer.price) || offer.price <= 0) return
      return { ...product, stock: 'in', price: euros.format(offer.price), availability: 'En stock' }
    } catch { /* unrelated or incomplete structured data */ }
  }
}

export async function vevorWebsiteOffers(stations: readonly Station[]) {
  const observations = new Map<string, UkAwinProduct>()
  await Promise.all(stations.map(async (station) => {
    try {
      const response = await fetch(origin + station.path, {
        next: { revalidate: 3600 }, redirect: 'error', signal: AbortSignal.timeout(4500),
      })
      if (response.status !== 200) return
      // Preserve origin time across cache hits. Never re-date cached HTML on read.
      const date = Date.parse(response.headers.get('date') ?? '')
      const age = Number(response.headers.get('age') ?? 0)
      if (!Number.isFinite(date) || !Number.isFinite(age) || age < 0) return
      const checkedAt = new Date(Math.min(date, Date.now() - age * 1000)).toISOString()
      const item = vevorObservation(station, await response.text(), checkedAt)
      if (item) observations.set(station.path, item)
    } catch { /* No price when the public shop cannot be checked. */ }
  }))
  return observations
}
