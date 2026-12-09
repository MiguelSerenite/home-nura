import { describe, expect, it } from 'vitest'
import { awinDeepLinkFor } from '@/lib/merchant-offers/awin-deep-link'
import { shellyFeedProducts } from '@/lib/merchant-offers/shelly-uk-feed'
import { SHELLY_UK_IMAGE_SOURCES, SHELLY_UK_PROGRAMME, shellyUkProductsFor } from '@/lib/merchant-offers/shelly-uk'

const path = '/cuisine-connectee/prises-connectees'
const [plug] = shellyUkProductsFor(path)
const header = 'merchant_product_id,ean,product_name,merchant_deep_link,merchant_image_url,display_price,currency,stock_status'
const image = SHELLY_UK_IMAGE_SOURCES[1] + 'plug.png'
const row = ['merchant-ref', plug.ean, plug.name, plug.destination, image, '£22.99', 'GBP', 'Out of stock'].join(',')
const now = Date.parse('2026-12-08T17:00:00Z')
const imported = '2026-12-08 12:00:00'

describe('Shelly UK offers', () => {
  it('only links the exact approved UK model from its selected UK pages', () => {
    const { advertiserId } = SHELLY_UK_PROGRAMME
    const dest = new URL(plug.destination)
    const result = awinDeepLinkFor(advertiserId, 'en', '/en' + path, 'brand_offer_1', dest)
    expect(result && new URL(result).searchParams.get('ued')).toBe(plug.destination)
    expect(awinDeepLinkFor(advertiserId, 'fr', '/fr' + path, 'brand_offer_1', dest)).toBeNull()
    expect(awinDeepLinkFor(advertiserId, 'en', '/en/energie-domotique/interrupteurs', 'brand_offer_1', dest)).toBeNull()
    expect(awinDeepLinkFor(advertiserId, 'en', '/en' + path, 'brand_offer_1', new URL('https://www.shelly.com/products/shelly-plug-s-gen3'))).toBeNull()
  })

  it('preserves the GBP price and availability and rejects stale or different references', () => {
    expect(shellyFeedProducts(header + '\n' + row, imported, now).get(plug.ean)).toEqual({
      name: plug.name, image, price: '£22.99', availability: 'Out of stock', stock: 'out', checkedAt: '2026-12-08T12:00:00.000Z',
    })
    expect(shellyFeedProducts(header + '\n' + row.replace(plug.ean, '3800235261675'), imported, now).size).toBe(0)
    expect(shellyFeedProducts(header + '\n' + row.replace('GBP', 'EUR'), imported, now).size).toBe(0)
    expect(shellyFeedProducts(header + '\n' + row, '2026-12-07 17:00:00', now).size).toBe(0)
  })
})
