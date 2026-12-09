import { describe, expect, it } from 'vitest'
import { ARLO_UK_MODELS, ARLO_UK_PROGRAMME } from '@/lib/merchant-offers/arlo-uk'
import { arloFeedProducts } from '@/lib/merchant-offers/arlo-uk-feed'
import { awinDeepLinkFor } from '@/lib/merchant-offers/awin-deep-link'

const doors = ARLO_UK_MODELS[2]
const now = Date.parse('2026-12-08T17:00:00Z')
const header = 'merchant_product_id,product_name,merchant_deep_link,merchant_image_url,display_price,currency,stock_status'
const row = [
  doors.sku, 'Arlo Essential 2K Wireless Video Doorbell', doors.destination,
  'https://www.arlo.com/content/dam/arlo/example.png', '£99.90', 'GBP', 'Out of stock',
].join(',')

describe('Arlo UK affiliate offers', () => {
  it('only links the exact model and page in the UK edition', () => {
    const route = '/en/securite-maison/' + doors.category
    const programme = ARLO_UK_PROGRAMME.advertiserId
    const target = new URL(doors.destination)
    const result = awinDeepLinkFor(programme, 'en', route, 'brand_offer', target)
    expect(result && new URL(result).searchParams.get('ued')).toBe(doors.destination)
    expect(awinDeepLinkFor(programme, 'fr', route.replace('/en/', '/fr/'), 'brand_offer', target)).toBeNull()
    expect(awinDeepLinkFor(programme, 'en', '/en/securite-maison', 'brand_offer', target)).toBeNull()
    expect(awinDeepLinkFor(programme, 'en', route, 'brand_offer', new URL('https://www.arlo.com/en_gb/'))).toBeNull()
    expect(awinDeepLinkFor(programme, 'en', route, 'brand_offer', new URL(ARLO_UK_MODELS[0].destination))).toBeNull()
  })

  it('uses the original price, name, image and availability from a fresh exact GBP record', () => {
    const importAt = '2026-12-08 12:00:00'
    expect(arloFeedProducts(header + '\n' + row, importAt, now).get(doors.sku)).toEqual({
      name: doors.name,
      checkedAt: '2026-12-08T12:00:00.000Z',
      image: 'https://www.arlo.com/content/dam/arlo/example.png',
      price: '£99.90',
      availability: 'Out of stock',
      stock: 'out',
    })
    const stockFlag = header.replace('stock_status', 'in_stock') + '\n' + row.replace('Out of stock', '1')
    expect(arloFeedProducts(stockFlag, importAt, now).get(doors.sku)?.availability).toBe('In stock')
    expect(arloFeedProducts(header + '\n' + row, '2026-12-07 17:00:00', now).size).toBe(0)
    expect(arloFeedProducts(header + '\n' + row.replace('-100EUS', '-200EUS'), importAt, now).size).toBe(0)
    expect(arloFeedProducts(header + '\n' + row.replace('GBP', 'EUR'), importAt, now).size).toBe(0)
    expect(arloFeedProducts(header + '\n' + row.replace('/en_gb/', '/de_de/'), importAt, now).size).toBe(0)
  })
})
