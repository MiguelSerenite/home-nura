import { expect, it } from 'vitest'
import { awinDeepLinkFor } from '@/lib/merchant-offers/awin-deep-link'
import { brandOfferFor } from '@/lib/merchant-offers/brand-offers'
import { DECEMBER_PRODUCTS } from '@/lib/merchant-offers/december-programmes'
import { vevorObservation } from '@/lib/merchant-offers/vevor-fr'

const path = '/fr/guides/station-meteo-vevor'
const station = DECEMBER_PRODUCTS.vevorFr[0]
const url = 'https://www.vevor.fr' + station.path
const now = new Date().toISOString()
const offer = {
  '@type': 'Offer', url, price: 99.9, priceCurrency: 'EUR', seller: { name: 'Vevor' },
  itemCondition: 'https://schema.org/NewCondition', availability: 'https://schema.org/InStock',
}
function fixture(change = {}, sku: string = station.mpn) {
  const product = { '@type': 'Product', sku, mpn: station.mpn, offers: [{ ...offer, ...change }] }
  return '<script type="application/ld+json">' + JSON.stringify(product) + '</script>'
}

it('limits the three VEVOR links to their actual FR guide and exact product pages', () => {
  for (const product of DECEMBER_PRODUCTS.vevorFr) {
    const name = product.names[0]
    const destination = new URL('https://www.vevor.fr' + product.path)
    const result = brandOfferFor(name, 'fr', path, undefined, 'table_1')
    const link = new URL(result!.url)
    expect(link.searchParams.get('ued')).toBe(destination.href)
    expect(link.searchParams.get('awinmid')).toBe('28835')
    expect(link.searchParams.get('awinaffid')).toBe('1255925')
    expect(link.searchParams.get('clickref')).toMatch(/_table_1$/)
    expect(brandOfferFor(name, 'de', '/de/guides/station-meteo-vevor')).toBeNull()
    expect(brandOfferFor(name, 'fr', '/fr')).toBeNull()
    destination.searchParams.set('variant', 'other')
    expect(awinDeepLinkFor('28835', 'fr', path, 'table', destination)).toBeNull()
  }
})

it('only accepts a matching new VEVOR station with an unexpired, independent price observation', () => {
  expect(vevorObservation(station, fixture(), now)).toMatchObject({
    source: 'vevor-website', stock: 'in', price: expect.stringMatching(/^99,90\s€$/), checkedAt: now,
  })
  expect(vevorObservation(station, fixture(), new Date(Date.now() - 86400000).toISOString())).toBeUndefined()
  expect(vevorObservation(station, fixture({}, 'different'), now)).toBeUndefined()
  for (const change of [{ url: url + '?variant=b' }, { priceCurrency: 'USD' }, { price: 0 }, { seller: { name: 'other' } }]) {
    expect(vevorObservation(station, fixture(change), now)).toBeUndefined()
  }
  const preorder = vevorObservation(station, fixture({ availability: 'https://schema.org/PreOrder' }), now)
  expect(preorder?.stock).toBe('out')
  expect(preorder?.price).toBeUndefined()
})
