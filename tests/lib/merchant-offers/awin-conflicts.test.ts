import { afterEach, expect, it, vi } from 'vitest'
import { decemberFeedProducts } from '@/lib/merchant-offers/december-feed'
import { LG_IT_PRODUCTS } from '@/lib/merchant-offers/lg-it'

afterEach(() => {
  vi.unstubAllEnvs()
  vi.unstubAllGlobals()
  vi.restoreAllMocks()
})

const lg = LG_IT_PRODUCTS[1]
it.each([
  ['116027', lg.names[0], lg.mpn, 'https://www.lg.com' + lg.path, 'EUR', 'LG'],
  ['18530', 'Samsung Jet Ultra', 'VS90F40DMK/AA', 'https://www.samsung.com/ca/vacuum-cleaners/stick/vc9700cl-stick-vacuum-jet-ai-ultra-400w-black-vs90f40dmk-aa/', 'CAD', 'Samsung'],
  ['23678', 'Xiaomi Robot Vacuum E5', '', 'https://www.mi.com/nl/product/xiaomi-robot-vacuum-e5/', 'EUR', 'Xiaomi'],
])('rejects conflicting offers in either order and across feeds for %s', async (id, name, mpn, link, currency, brand) => {
  vi.stubEnv('AWIN_FEED_LIST_URL', 'https://ui.awin.com/test-feed-list')
  vi.stubEnv('AWIN_DATAFEED_KEY', '')
  vi.spyOn(Date, 'now').mockReturnValue(Date.parse('2026-12-25T10:00:00Z'))
  const header = 'product_name,mpn,merchant_deep_link,currency,brand_name,stock_status,in_stock,display_price,search_price'
  const prefix = [name, mpn, link, currency, brand, 'in_stock'].join(',') + ','
  const valid = prefix + '1,399 ' + currency + ',399'
  let feeds = [[valid]]
  vi.stubGlobal('fetch', vi.fn(async (url: URL) => new Response(url.hostname === 'ui.awin.com'
    ? ['Advertiser ID,Feed ID,Last Imported,URL', ...feeds.map((_, i) => id + ',F12' + i + ',2026-12-25 09:00:00,https://productdata.awin.com/' + i)].join('\n')
    : [header, ...feeds[Number(url.pathname.slice(1))]].join('\n'))))
  expect(Object.keys(await decemberFeedProducts(id))).toEqual([new URL(link).pathname])
  for (const invalid of [prefix + '0,399 ' + currency + ',399', prefix + '1,0 ' + currency + ',0', prefix + '1,399 ' + currency + ',499']) {
    for (feeds of [[[invalid, valid]], [[valid, invalid]], [[valid], [invalid]], [[invalid], [valid]]]) {
      expect(await decemberFeedProducts(id)).toEqual({})
    }
  }
  feeds = [[valid, valid], [valid]]
  expect(await decemberFeedProducts(id)).toEqual({})
})
