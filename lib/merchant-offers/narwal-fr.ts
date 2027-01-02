import 'server-only'

import { DECEMBER_PRODUCTS, decemberProductPath } from './december-programmes'
import { freshMerchantDate } from './priority'
import { type UkAwinProduct } from './uk-awin-feed'

type Product = (typeof DECEMBER_PRODUCTS.narwalFr)[number]
const ORIGIN = 'https://fr.narwal.com'
const RECHECK_SECONDS = 30 * 60
const euros = new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'EUR' })

function record(value: unknown): Record<string, unknown> | null {
  return typeof value === 'object' && value !== null && !Array.isArray(value) ? value as Record<string, unknown> : null
}

export function parseNarwalOffer(html: string, product: Product, checkedAt: string): UkAwinProduct | undefined {
  const url = ORIGIN + decemberProductPath(product)
  const offers: Record<string, unknown>[] = []
  for (const script of html.matchAll(/<script\b[^>]*\btype=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi)) {
    let data: Record<string, unknown> | null
    try {
      data = record(JSON.parse(script[1]))
    } catch {
      continue
    }
    if (data?.['@type'] !== 'Product') continue
    for (const value of Array.isArray(data.offers) ? data.offers : [data.offers]) {
      const offer = record(value)
      if (offer?.['@type'] === 'Offer' && offer.url === url &&
          (offer.gtin13 === undefined || offer.gtin13 === product.ean)) offers.push(offer)
    }
  }
  if (offers.length !== 1) return
  const [offer] = offers
  if (offer.priceCurrency !== 'EUR') return
  const name = product.names[0]
  if (typeof offer.availability !== 'string') return
  const availability = offer.availability.replace(/^https?:\/\/schema\.org\//, '')
  if (['OutOfStock', 'SoldOut', 'PreOrder', 'PreSale', 'BackOrder', 'Discontinued'].includes(availability)) {
    return { name, checkedAt, stock: 'out', source: 'narwal-website' }
  }
  const amount = typeof offer.price === 'number' || (typeof offer.price === 'string' && /^\d+(?:\.\d{1,2})?$/.test(offer.price))
    ? Number(offer.price) : NaN
  if (availability !== 'InStock' || !Number.isFinite(amount) || amount <= 0 || amount >= 10_000) return
  return { name, checkedAt, stock: 'in', price: euros.format(amount), availability: 'En stock', source: 'narwal-website' }
}

async function narwalOffer(product: Product) {
  try {
    const response = await fetch(ORIGIN + decemberProductPath(product), {
      headers: { Accept: 'text/html' },
      next: { revalidate: RECHECK_SECONDS },
      redirect: 'error',
      signal: AbortSignal.timeout(4_000),
    })
    if (!response.ok) {
      console.info('[narwal-fr] variant', product.variantId, 'HTTP', response.status)
      return
    }
    // A cached response keeps its original date, including during revalidation failures.
    const originDate = Date.parse(response.headers.get('date') ?? '')
    const age = Math.max(0, Number(response.headers.get('age') ?? 0))
    const now = Date.now()
    if (originDate > now || !Number.isFinite(age)) return
    const observed = Math.min(originDate, now - age * 1000)
    if (!Number.isFinite(observed)) return
    const checkedAt = new Date(observed).toISOString()
    if (!freshMerchantDate(checkedAt, Date.now(), 'narwal-website')) return
    const offer = parseNarwalOffer(await response.text(), product, checkedAt)
    if (!offer) console.info('[narwal-fr] variant', product.variantId, 'no verified offer')
    return offer
  } catch {
    console.info('[narwal-fr] variant', product.variantId, 'unavailable')
  }
}

export async function narwalWebsiteOffers() {
  const offers = await Promise.all(DECEMBER_PRODUCTS.narwalFr.map(narwalOffer))
  return offers.flatMap((offer, index) => offer
    ? [[decemberProductPath(DECEMBER_PRODUCTS.narwalFr[index]), offer] as const] : [])
}
