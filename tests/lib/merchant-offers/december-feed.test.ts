import { describe, expect, it, vi } from 'vitest'
import { decemberFeedProducts } from '@/lib/merchant-offers/december-feed'
import { awinDeepLinkFor } from '@/lib/merchant-offers/awin-deep-link'
import { affiliateProgramme } from '@/lib/affiliate-click'

describe('December Awin offers', () => {
  it.each([
    ['121792', 'de', 'shelly.com', '/de/products/shelly-1pm-gen4', '3800238070717', 'EUR'],
    ['123172', 'fr', 'fr.beatbot.com', '/products/aquasense-2-pro', 'PRCFDS02-EU-G', 'EUR'],
    ['18530', 'ca', 'samsung.com', '/ca/vacuum-cleaners/stick/vc9700cl-stick-vacuum-jet-ai-ultra-400w-black-vs90f40dmk-aa/', 'VS90F40DMK/AA', 'CAD'],
  ])('binds programme %s to a fresh feed and exact product in its market', async (id, lang, host, path, code, currency) => {
    vi.stubEnv('AWIN_FEED_LIST_URL', 'https://ui.awin.com/test-feed-list')
    vi.spyOn(Date, 'now').mockReturnValue(Date.parse('2026-12-11T12:00:00Z'))
    const destination = new URL('https://' + (host === 'fr.beatbot.com' ? host : 'www.' + host) + path)
    const row = (identity: string, money: string, at: string) =>
      ['Exact model', destination.href, identity, identity, money, '100 ' + money, 'in_stock', at].join(',')
    const header = 'product_name,merchant_deep_link,ean,mpn,currency,display_price,stock_status,last_updated\n'
    let csv = ''
    vi.stubGlobal('fetch', vi.fn(async (url: URL) => new Response(url.hostname === 'ui.awin.com'
      ? 'Advertiser ID,Feed ID,Last Imported,URL\n' + id + ',F123,2026-12-11 08:00:00,https://productdata.awin.com/test-feed'
      : header + csv)))
    try {
      csv = row('OTHER', currency, '2026-12-11 08:00:00')
      expect(await decemberFeedProducts(id)).toEqual({})
      csv = row(code, 'GBP', '2026-12-11 08:00:00')
      expect(await decemberFeedProducts(id)).toEqual({})
      csv = row(code, currency, '2026-12-10 12:00:00')
      expect(await decemberFeedProducts(id)).toEqual({})
      csv = row(code, currency, '2026-12-11 08:00:00')
      expect((await decemberFeedProducts(id))[path]).toMatchObject({ price: '100 ' + currency, stock: 'in' })
      const page = id === '123172' ? '/fr/blog/robot-piscine-comparatif' : '/' + lang + '/blog/model'
      expect(awinDeepLinkFor(id, lang, page, 'card_1', destination)).toContain('awinmid=' + id)
      expect(awinDeepLinkFor(id, 'en', '/en/blog/model', 'card_1', destination)).toBeNull()
      if (id === '123172') expect(awinDeepLinkFor(id, 'fr', '/fr/blog/model', 'card_1', destination)).toBeNull()
      expect(affiliateProgramme(host, 'awin-1255925', lang).program_id).toBe(id)
    } finally {
      vi.unstubAllEnvs()
      vi.unstubAllGlobals()
      vi.restoreAllMocks()
    }
  })

  it('uses the listed Google feed and matches the exact local variant and EAN', async () => {
    vi.stubEnv('AWIN_FEED_LIST_URL', 'https://ui.awin.com/test-feed-list')
    vi.stubEnv('AWIN_DATAFEED_KEY', 'test-key')
    vi.spyOn(Date, 'now').mockReturnValue(Date.parse('2026-12-09T12:00:00Z'))
    const path = '/products/cosori-turboblaze-6-liter-heissluftfritteuse?variant=50085922406747'
    const csv = [
      'title,link,image_link,gtin,price,availability',
      'COSORI TurboBlaze dunkelgrau,https://cosori.de' + path + ',https://cosori.de/cdn/shop/files/cosori.png,810123674831,139.99 EUR,in_stock',
      'COSORI TurboBlaze weiß,https://cosori.de' + path.replace('50085922406747', '50555396555099') + ',,810123674145,139.99 EUR,in_stock',
    ].join('\n')
    const fetch = vi.fn(async (url: URL) => new Response(url.hostname === 'ui.awin.com'
      ? 'Advertiser ID,Feed ID,Last Imported,URL\n112896,F1365,2026-12-09 07:00:00,https://productdata.awin.com/test-feed'
      : csv))
    vi.stubGlobal('fetch', fetch)
    try {
      expect(await decemberFeedProducts('112896')).toEqual({
        [path]: {
          name: 'COSORI TurboBlaze dunkelgrau', checkedAt: '2026-12-09T07:00:00.000Z',
          image: 'https://cosori.de/cdn/shop/files/cosori.png', price: '139.99 EUR', availability: 'in_stock', stock: 'in',
        },
      })
      expect(String(fetch.mock.calls[1][0])).toContain('https://productdata.awin.com/test-feed')
    } finally {
      vi.unstubAllEnvs()
      vi.unstubAllGlobals()
      vi.restoreAllMocks()
    }
  })

  it('binds ECOVACS Germany to its route and reports each ECOVACS programme distinctly', () => {
    const exact = new URL('https://www.ecovacs.com/de/shop/deebot-robotic-vacuum-cleaner/deebot-x8-pro-omni')
    expect(awinDeepLinkFor('30763', 'de', '/de/blog/comparatif-robot-aspirateur-laveur', 'card_1', exact)).toContain('awinmid=30763')
    expect(awinDeepLinkFor('30761', 'en', '/en/blog/comparatif-robot-aspirateur-laveur', 'card_1', exact)).toBeNull()
    expect(affiliateProgramme('ecovacs.com', 'awin-1255925', 'de')).toEqual({ merchant: 'ecovacs', network: 'awin', program_id: '30763' })
    expect(affiliateProgramme('ecovacs.com', 'awin-1255925', 'en').program_id).toBe('30761')
    expect(affiliateProgramme('ecovacs.com', 'awin-1255925', 'fr').program_id).toBe('131716')
  })
})
