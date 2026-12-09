import { describe, expect, it } from 'vitest'
import { DECEMBER_PRODUCTS, decemberProductPath } from '@/lib/merchant-offers/december-programmes'
import { parseNarwalOffer } from '@/lib/merchant-offers/narwal-fr'

const product = DECEMBER_PRODUCTS.narwalFr[1]
const checkedAt = '2026-12-09T12:00:00.000Z'
const url = 'https://fr.narwal.com' + decemberProductPath(product)

function page(...offers: object[]) {
  return `<script type="application/ld+json">${JSON.stringify({ '@type': 'Product', offers })}</script>`
}

const inStock = {
  '@type': 'Offer',
  url,
  availability: 'https://schema.org/InStock',
  gtin13: product.ean,
  price: '499.00',
  priceCurrency: 'EUR',
}

describe('Narwal France public stock evidence', () => {
  it('uses the exact URL and keeps the original observation date', () => {
    const offer = parseNarwalOffer(page({ ...inStock, url: url + '9' }, inStock), product, checkedAt)
    expect(offer).toMatchObject({ name: 'Narwal Freo Z10 Ultra', stock: 'in', checkedAt, source: 'narwal-website' })
    expect(offer?.price).toMatch(/^499,00\s€$/)
  })

  it.each(['PreOrder', 'PreSale', 'BackOrder', 'OutOfStock'])('excludes %s from sale', (availability) => {
    const offer = parseNarwalOffer(page({ ...inStock, availability }), product, checkedAt)
    expect(offer).toMatchObject({ stock: 'out', checkedAt })
    expect(offer?.price).toBeUndefined()
  })

  it('rejects different variants, conflicting matches, mismatched EANs and non-EUR offers', () => {
    for (const html of [
      page({ ...inStock, url: url + '9' }),
      page(inStock, { ...inStock, price: '399' }),
      page({ ...inStock, gtin13: '6972075735115' }),
      page({ ...inStock, priceCurrency: 'GBP' }),
    ]) expect(parseNarwalOffer(html, product, checkedAt)).toBeUndefined()
  })
})
