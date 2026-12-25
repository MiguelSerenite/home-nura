import { describe, expect, it } from 'vitest'
import { affiliateProgramme } from '@/lib/affiliate-click'
import { ARLO_FR_MODELS, ARLO_FR_PROGRAMME } from '@/lib/merchant-offers/arlo-fr'
import { arloFrFeedProducts } from '@/lib/merchant-offers/arlo-fr-feed'
import { AWIN_APPLICATIONS } from '@/lib/merchant-offers/awin-applications'
import { AWIN_APPLICATIONS_DEC_08 } from '@/lib/merchant-offers/awin-product-scopes'
import { awinDeepLinkFor } from '@/lib/merchant-offers/awin-deep-link'
import { awinAdvertiserOf } from '@/lib/merchant-offers/types'
import { eligibleMerchantEpc, expectedEpc, hasMerchantPrice } from '@/lib/merchant-offers/priority'

const indoor = ARLO_FR_MODELS[1]
const programme = ARLO_FR_PROGRAMME.advertiserId
const target = new URL(indoor.path, 'https://' + ARLO_FR_PROGRAMME.host)
const path = '/fr/securite-maison/' + indoor.category
const now = Date.parse('2026-12-09T18:00:00Z')
const imported = '2026-12-09 16:00:00'
const header = 'merchant_product_id,product_name,merchant_deep_link,merchant_image_url,display_price,currency,stock_status'
const row = [indoor.sku, indoor.name, target.href, 'https://www.arlo.com/content/dam/arlo/example.png', '99.90 EUR', 'EUR', 'in stock'].join(',')

describe('Arlo France and Awin refusals', () => {
  it('scopes Arlo FR correctly and keeps UK attribution distinct', () => {
    const link = awinDeepLinkFor(programme, 'fr', path, 'brand_offer', target)
    expect(link && new URL(link).searchParams.get('ued')).toBe(target.href)
    expect(link && new URL(link).searchParams.get('clickref')).toMatch(/^homenura_fr_/)
    expect(awinDeepLinkFor(programme, 'en', path.replace('/fr/', '/en/'), 'brand_offer', target)).toBeNull()
    expect(awinDeepLinkFor(programme, 'fr', path, 'brand_offer', new URL(target.href.replace('white', 'black')))).toBeNull()
    expect(affiliateProgramme('arlo.com', 'awin-1255925', 'fr')).toEqual({ merchant: 'arlo', network: 'awin', program_id: '108890' })
    expect(affiliateProgramme('arlo.com', 'awin-1255925', 'en').program_id).toBe('122884')
    expect(eligibleMerchantEpc(programme, new Date(now).toISOString(), now)).toBeGreaterThan(expectedEpc('amazon', now))
  })

  it('recognises the confirmed French feed price format without accepting a bare or zero amount', () => {
    expect(hasMerchantPrice('EUR89.99')).toBe(true)
    expect(hasMerchantPrice('1.499,99 EUR', 'EUR')).toBe(true)
    expect(hasMerchantPrice('£1,099.00', 'GBP')).toBe(true)
    expect(hasMerchantPrice('1,09,999 EUR', 'EUR')).toBe(false)
    expect(hasMerchantPrice('EUR1.299,00', 'GBP')).toBe(false)
    expect(hasMerchantPrice('109.99 EUR')).toBe(true)
    expect(hasMerchantPrice('89,99 €')).toBe(true)
    expect(hasMerchantPrice('89.99')).toBe(false)
    expect(hasMerchantPrice('EUR0.00')).toBe(false)
    expect(hasMerchantPrice('EUR preorder')).toBe(false)
  })

  it('keeps Amazon first on conflicting stock, mismatched currency or stale import', () => {
    for (const price of ['USD99.90', '£99.90', 'EUR9...9', '99.9000 EUR', '0 €']) {
      expect(arloFrFeedProducts(header + '\n' + row.replace('99.90 EUR', price), imported, now).size).toBe(0)
    }
    const csv = header + ',in_stock,last_updated\n' + row + ',1,' + imported
    expect(arloFrFeedProducts(csv, imported, now).size).toBe(1)
    expect(arloFrFeedProducts(csv.replace(',1,', ',0,'), imported, now).size).toBe(0)
    expect(arloFrFeedProducts(csv, '2026-12-08 18:00:00', now).size).toBe(0)
    expect(arloFrFeedProducts(csv, '2026-12-09 19:00:00', now).size).toBe(0)
  })

  it('validates the market, variant and date and only keeps official feed imagery', () => {
    const parse = (value: string, importedAt = imported) => arloFrFeedProducts(header + '\n' + value, importedAt, now)
    expect(parse(row).get(indoor.path)).toMatchObject({ price: '99.90 EUR', stock: 'in', image: expect.stringContaining('arlo.com/content/dam/arlo/') })
    expect(parse(row.replace('white', 'black')).size).toBe(0)
    expect(parse(row.replace('fr_fr', 'en_gb')).size).toBe(0)
    expect(parse(row.replace(/EUR/g, 'GBP')).size).toBe(0)
    expect(parse(row, '2026-12-08 16:00:00').size).toBe(0)
    expect(parse(row.replace('www.arlo.com/content', 'images.example.com/content')).get(indoor.path)?.image).toBeUndefined()
    expect(parse(row.replace('in stock', 'preorder')).get(indoor.path)?.stock).toBeUndefined()
  })

  it.each(['31267', '14815', '28937', '23861', '13633'])('blocks refused programme %s at the registry, scope and link layers', (id) => {
    expect(AWIN_APPLICATIONS.filter(({ advertiserId }) => advertiserId === id)).toEqual([expect.objectContaining({ status: 'refused' })])
    expect(Object.values(AWIN_APPLICATIONS_DEC_08).some((rows) => rows.some(([advertiserId]) => advertiserId === id))).toBe(false)
    expect(awinDeepLinkFor(id, 'fr', path, 'brand_offer', target)).toBeNull()
    expect(awinAdvertiserOf('https://www.awin1.com/cread.php?awinaffid=1255925&awinmid=' + id)).toBeNull()
  })
})
