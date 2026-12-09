import { describe, expect, it, vi } from 'vitest'
import { decemberFeedProducts } from '@/lib/merchant-offers/december-feed'
import { awinDeepLinkFor } from '@/lib/merchant-offers/awin-deep-link'
import { affiliateProgramme } from '@/lib/affiliate-click'

describe('December Awin offers', () => {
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
