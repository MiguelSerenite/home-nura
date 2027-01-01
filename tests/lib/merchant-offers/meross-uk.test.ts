import { afterEach, describe, expect, it, vi } from 'vitest'
import { affiliateProgramme } from '@/lib/affiliate-click'
import { AWIN_APPLICATIONS } from '@/lib/merchant-offers/awin-applications'
import { brandOfferFor } from '@/lib/merchant-offers/brand-offers'
import { decemberFeedProducts } from '@/lib/merchant-offers/december-feed'
import { decemberProductPath } from '@/lib/merchant-offers/december-programmes'
import { MEROSS_UK_PRODUCTS } from '@/lib/merchant-offers/meross-uk'
import { expectedEpc } from '@/lib/merchant-offers/priority'
import { merchantStoreOf } from '@/lib/merchant-offers/types'

const now = Date.parse('2026-12-25T10:00:00Z')
const fresh = '2026-12-25 09:00:00'
const expired = '2026-12-24 10:00:00'
const shop = 'shop.meross.com'
const id = '107077'
const [plug, lamp] = MEROSS_UK_PRODUCTS
const link = (p: typeof MEROSS_UK_PRODUCTS[number]) => 'https://' + shop + decemberProductPath(p)

function row(p: typeof MEROSS_UK_PRODUCTS[number]): Record<string, string> {
  return { title: p.names[0], price: '24.99 GBP', link: link(p), availability: 'in_stock', mpn: p.mpn,
    last_updated: fresh, brand: 'Meross', condition: 'new', sale_price: '', in_stock: '' }
}

async function feed(rows: ReturnType<typeof row>[], imported = fresh, modified = '', feedId = 'F2664') {
  vi.stubEnv('AWIN_FEED_LIST_URL', 'https://ui.awin.com/test-feed-list')
  vi.stubEnv('AWIN_DATAFEED_KEY', '')
  vi.spyOn(Date, 'now').mockReturnValue(now)
  const csv = [Object.keys(rows[0]), ...rows.map(Object.values)].map((fields) => fields.join(',')).join('\n')
  vi.stubGlobal('fetch', vi.fn(async (url: URL) => url.hostname === 'ui.awin.com'
    ? new Response('Advertiser ID,Feed ID,Last Imported,URL\n107077,' + feedId + ',' + imported + ',https://productdata.awin.com/test-feed')
    : new Response(csv, { headers: modified ? { 'Last-Modified': modified } : {} })))
  return decemberFeedProducts(id)
}
afterEach(() => {
  vi.unstubAllEnvs()
  vi.unstubAllGlobals()
  vi.restoreAllMocks()
})

describe('Meross UK', () => {
  it('limits the approved secondary links to the correct page and model', () => {
    expect(AWIN_APPLICATIONS.filter((app) => app.advertiserId === id)).toMatchObject([{ market: 'GB', status: 'joined' }])
    expect(expectedEpc(id, now)).toBeLessThan(expectedEpc('amazon', now))
    for (const p of MEROSS_UK_PRODUCTS) {
      for (const path of p.pages) {
        const offer = brandOfferFor(p.names[0], 'en', path)
        expect(offer).toMatchObject({ advertiserId: id, country: 'GB', feedOnly: true, secondaryOnly: true, destination: link(p) })
        expect(new URL(offer!.url).searchParams.get('ued')).toBe('https://shop.meross.com' + p.path + '?variant=' + p.variantId + '&country=GB&currency=GBP')
        expect(merchantStoreOf(offer!.url)).toBe(shop)
        expect(affiliateProgramme(shop, 'awin-1255925', 'en')).toEqual({ merchant: 'meross', network: 'awin', program_id: id })
        expect(brandOfferFor(p.names[0], 'fr', path.replace('/en/', '/fr/'))).toBeNull()
      }
    }
    expect(brandOfferFor(plug.names[0], 'en', lamp.pages[0])).toBeNull()
    expect(brandOfferFor('Meross MSS210P HomeKit Smart Plug 16A (Pack of 2)', 'en', plug.pages[0])).toBeNull()
  })
  it('uses the oldest valid proof across the Google feed, item and HTTP dates', async () => {
    const offers = await feed(MEROSS_UK_PRODUCTS.map(row), fresh, 'Fri, 25 Dec 2026 08:00:00 GMT')
    for (const p of MEROSS_UK_PRODUCTS) {
      expect(offers[decemberProductPath(p)]).toMatchObject({ stock: 'in', price: '24.99 GBP', checkedAt: '2026-12-25T08:00:00.000Z' })
    }
  })
  it.each<Record<string, string>>([
    { title: 'Meross MSS315MA UK 2 pack or 4-pack' }, { title: 'Meross MSS315MA UK 2-pack starter kit' },
    { mpn: 'MSS315CFHKIT-EU' }, { title: 'Meross MSS315MA UK 4 pack' }, { title: 'Meross MSS315MA EU 2 pack' },
    { link: link(plug).replace(plug.variantId, lamp.variantId) }, { link: link(plug) + '&variant=999' },
    { link: link(plug) + '&country=DE' }, { link: link(plug) + '&currency=GBP' }, { link: link(plug).replace(shop, 'example.org') },
    { link: 'https://' + shop + plug.path, mpn: plug.model }, { condition: 'used' }, { brand: 'Other' },
    { price: '24.99 USD' }, { price: '0 GBP' }, { price: '9..99 GBP' }, { sale_price: '15 GBP' },
    { availability: 'preorder' }, { availability: '' }, { availability: 'out_of_stock' }, { in_stock: '0' },
    { last_updated: expired }, { last_updated: '2026-12-26 09:00:00' },
  ])('discards an unverified offer %j', async (changes) => {
    expect(await feed([{ ...row(plug), ...changes }])).toEqual({})
  })
  it('rejects a stale or absent import, ambiguous duplicates and the old feed', async () => {
    expect(await feed([row(plug)], expired)).toEqual({})
    expect(await feed([row(plug)], '')).toEqual({})
    expect(await feed([row(plug)], fresh, 'Thu, 24 Dec 2026 10:00:00 GMT')).toEqual({})
    expect(await feed([row(plug), { ...row(plug), availability: 'out_of_stock' }])).toEqual({})
    expect(await feed([{ ...row(plug), sale_price: '15 GBP' }, row(plug)])).toEqual({})
    expect(await feed([row(plug)], fresh, '', '109756')).toEqual({})
  })
})
