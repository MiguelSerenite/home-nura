import { afterEach, describe, expect, it, vi } from 'vitest'
import { affiliateProgramme } from '@/lib/affiliate-click'
import { AWIN_APPLICATIONS } from '@/lib/merchant-offers/awin-applications'
import { awinDeepLinkFor } from '@/lib/merchant-offers/awin-deep-link'
import { decemberFeedProducts } from '@/lib/merchant-offers/december-feed'
import { LG_IT_PRODUCTS } from '@/lib/merchant-offers/lg-it'
import { expectedEpc } from '@/lib/merchant-offers/priority'
import { ADVERTISER_STORES } from '@/lib/merchant-offers/types'

const now = Date.parse('2026-12-22T09:00:00Z')
const fresh = '2026-12-22 08:00:00'
const expired = '2026-12-21 09:00:00'
const origin = 'https://www.lg.com'
const id = '116027'
function row(product: typeof LG_IT_PRODUCTS[number], overrides: Record<string, string> = {}) {
  return {
    product_name: product.names[0], merchant_deep_link: origin + product.path, brand_name: 'LG',
    mpn: product.mpn, ean: 'ean' in product ? product.ean : '', currency: 'EUR', display_price: '399 EUR',
    search_price: '399.00', stock_status: 'disponibile', in_stock: '1', last_updated: fresh, ...overrides,
  }
}
function feed(rows: ReturnType<typeof row>[], imported = fresh, modified = '') {
  vi.stubEnv('AWIN_FEED_LIST_URL', 'https://ui.awin.com/test-feed-list')
  vi.stubEnv('AWIN_DATAFEED_KEY', '')
  vi.spyOn(Date, 'now').mockReturnValue(now)
  const csv = [Object.keys(rows[0]), ...rows.map(Object.values)].map((fields) => fields.join(',')).join('\n')
  vi.stubGlobal('fetch', vi.fn(async (url: URL) => url.hostname === 'ui.awin.com'
    ? new Response('Advertiser ID,Feed ID,Last Imported,URL\n116027,F123,' + imported + ',https://productdata.awin.com/test-feed')
    : new Response(csv, { headers: modified ? { 'Last-Modified': modified } : {} })))
  return decemberFeedProducts(id)
}
afterEach(() => {
  vi.unstubAllEnvs()
  vi.unstubAllGlobals()
  vi.restoreAllMocks()
})

describe('LG Italia', () => {
  it('uses the joined programme and treats the network EPC as a fallback', () => {
    expect(AWIN_APPLICATIONS.filter((app) => app.advertiserId === id)).toEqual([
      expect.objectContaining({ market: 'IT', status: 'joined' }),
    ])
    expect(expectedEpc(id, now)).toBe(0.19)
    expect(expectedEpc(id, now, [{ programme: id, through: new Date(now).toISOString(), clicks: 10, approvedEur: 1 }]))
      .toBeLessThan(expectedEpc('amazon', now))
    expect(affiliateProgramme('lg.com', 'awin-1255925', 'it').program_id).toBe(id)
  })
  it('accepts all four exact variants and bounds freshness by the older proof', async () => {
    const offers = await feed(LG_IT_PRODUCTS.map((p) => row(p)), fresh, 'Tue, 22 Dec 2026 07:00:00 GMT')
    for (const product of LG_IT_PRODUCTS) {
      expect(offers[product.path]).toMatchObject({
        checkedAt: '2026-12-22T07:00:00.000Z', price: '399 EUR', stock: 'in', availability: 'Disponibile',
      })
      const target = new URL(origin + product.path)
      for (const page of product.pages) {
        expect(awinDeepLinkFor(id, 'it', page, 'brand_offer_1', target)).toContain('awinmid=116027')
        expect(awinDeepLinkFor(id, 'fr', page.replace('/it/', '/fr/'), 'brand_offer_1', target)).toBeNull()
      }
      expect(awinDeepLinkFor(id, 'it', '/it/blog/other', 'brand_offer_1', target)).toBeNull()
    }
  })
  it('accepts a matching EAN without an MPN and an HTTP import date without a list date', async () => {
    const p = LG_IT_PRODUCTS[2]
    expect((await feed([row(p, { mpn: '' })], '', 'Tue, 22 Dec 2026 07:00:00 GMT'))[p.path]?.stock).toBe('in')
  })
  it.each<Record<string, string>>([
    { condition: 'refurbished' }, { brand_name: '' }, { mpn: 'A9K' }, { mpn: 'A9K-CORE3S-X' }, { ean: '8806096065525' }, { brand_name: 'Other' },
    { mpn: '', ean: '' }, { merchant_deep_link: origin + LG_IT_PRODUCTS[1].path },
    { product_name: 'Ricambio LG A9K-CORE3S' }, { currency: 'GBP' }, { display_price: '0 EUR' },
    { display_price: '-399 EUR' }, { display_price: '3..99 EUR' }, { search_price: '-399' }, { search_price: '400' }, { display_price: '', search_price: '' },
    { stock_status: '', in_stock: '' }, { stock_status: 'preorder' }, { in_stock: '0' },
    { last_updated: expired }, { last_updated: '2026-12-22 10:00:00' }, { last_updated: 'invalid' },
  ])('does not publish an ambiguous or unavailable row %j', async (changes) => {
    expect(await feed([row(LG_IT_PRODUCTS[2], changes)])).toEqual({})
  })
  it('rejects conflicting stock for the same model', async () => {
    const p = LG_IT_PRODUCTS[1]
    expect(await feed([row(p), row(p, { in_stock: '0' })])).toEqual({})
  })
  it.each([['', ''], [expired, ''], [expired, 'Tue, 22 Dec 2026 07:00:00 GMT'],
    [fresh, 'Mon, 21 Dec 2026 09:00:00 GMT']])('rejects missing or stale import evidence %s %s', async (a, b) => {
    expect(await feed([row(LG_IT_PRODUCTS[0])], a, b)).toEqual({})
  })
})

it.each([['26720', 'NL'], ['123746', 'FR'], ['13348', 'FR']])('denies refused advertiser %s', (advertiserId, market) => {
  expect(AWIN_APPLICATIONS.filter((app) => app.advertiserId === advertiserId)).toEqual([
    expect.objectContaining({ market, status: 'refused' }),
  ])
  expect(Object.hasOwn(ADVERTISER_STORES, advertiserId)).toBe(false)
  const lang = market.toLowerCase()
  expect(awinDeepLinkFor(advertiserId, lang, '/' + lang, 'card_1', new URL('https://www.lg.com/'))).toBeNull()
})

it('requests both brand and condition from the classic Awin export', async () => {
  vi.stubEnv('AWIN_FEED_LIST_URL', 'https://ui.awin.com/test-feed-list')
  vi.stubEnv('AWIN_DATAFEED_KEY', 'unit-test-only')
  vi.spyOn(Date, 'now').mockReturnValue(now)
  const fetch = vi.fn(async (url: URL) => new Response(url.hostname === 'ui.awin.com'
    ? 'Advertiser ID,Feed ID,Last Imported,URL\n116027,123,' + fresh + ',https://productdata.awin.com/test-feed'
    : 'product_name,brand_name,condition'))
  vi.stubGlobal('fetch', fetch)
  await decemberFeedProducts(id)
  const columns = fetch.mock.calls[1][0].pathname.split('/columns/')[1].split('/')[0].split(',')
  expect(columns).toEqual(expect.arrayContaining(['brand_name', 'condition']))
})
