import { describe, expect, it, vi } from 'vitest'
import { decemberFeedProducts } from '@/lib/merchant-offers/december-feed'
import { awinDeepLinkFor } from '@/lib/merchant-offers/awin-deep-link'
import { brandOfferFor } from '@/lib/merchant-offers/brand-offers'
import { amazonSearchUrl } from '@/lib/amazon'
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
    const header = 'product_name,merchant_deep_link,ean,mpn,currency,display_price,stock_status,last_updated,condition\n'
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
      const available = csv
      csv = available + ',yes'
      if (id === '121792') {
        expect((await decemberFeedProducts(id))[path]).toMatchObject({ price: '100 EUR', stock: 'in' })
      } else {
        expect(await decemberFeedProducts(id)).toEqual({})
      }
      csv = available.replace('Exact model', 'Exact model refurbished') + ',yes'
      expect(await decemberFeedProducts(id)).toEqual({})
      csv = available + ',refurbished'
      expect(await decemberFeedProducts(id)).toEqual({})
      csv = available + ',no'
      expect(await decemberFeedProducts(id)).toEqual({})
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

  it.each([
    ['110966', 'en', 'https://www.bissell.co.uk', '/products/powerfresh-slimsteam', 'Bissell PowerFresh Slim Steam', '2234E', 'GBP'],
    ['110966', 'en', 'https://www.bissell.co.uk', '/products/spotclean-hydrosteam-3689e', 'BISSELL SpotClean HydroSteam 3689E', '3689E', 'GBP'],
    ['67898', 'de', 'https://eu.govee.com', '/de-de/products/govee-rgbic-wi-fi-bluetooth-led-strip-lights-with-protective-coating?variant=42304377946296', 'Govee RGBIC LED Strip H619A', 'H619A3D1', 'EUR'],
    ['126513', 'us', 'https://www.argendon.com', '/products/crawl-space-dehumidifier-shield-35p?variant=45743354642729', 'Argendon Shield 35P', 'Shield35P', 'USD'],
  ])('checks exact standalone offers and locale for programme %s', async (id, lang, origin, path, name, mpn, currency) => {
    vi.stubEnv('AWIN_FEED_LIST_URL', 'https://ui.awin.com/test-feed-list')
    vi.spyOn(Date, 'now').mockReturnValue(Date.parse('2026-12-16T12:00:00Z'))
    const row = (title: string, url: string, stock: string, at: string) =>
      [title, url, mpn, currency, '100 ' + currency, stock, at].join(',')
    let csv = ''
    vi.stubGlobal('fetch', vi.fn(async (url: URL) => new Response(url.hostname === 'ui.awin.com'
      ? 'Advertiser ID,Feed ID,Last Imported,URL\n' + id + ',F123,2026-12-16 08:00:00,https://productdata.awin.com/test-feed'
      : 'product_name,merchant_deep_link,mpn,currency,display_price,stock_status,last_updated\n' + csv)))
    try {
      csv = row(name + ' bundle', origin + path, 'in_stock', '2026-12-16 08:00:00')
      expect(await decemberFeedProducts(id)).toEqual({})
      csv = row(name, origin + path, 'in_stock', '2026-12-15 08:00:00')
      expect(await decemberFeedProducts(id)).toEqual({})
      csv = row(name, origin + path, 'in_stock', '2026-12-16 08:00:00')
      expect((await decemberFeedProducts(id))[path]).toMatchObject({ stock: 'in', price: '100 ' + currency })
      expect(brandOfferFor(name, lang, '/' + lang + '/guides/model')).toMatchObject({ advertiserId: id, feedOnly: id === '126513' })
      if (id === '110966') {
        expect(brandOfferFor(name, 'en', '/en/guides/model')).toMatchObject({ country: 'GB' })
        expect(brandOfferFor(name, 'us', '/us/guides/model')).toBeNull()
        csv = row(name + ' replacement pads', origin + path, 'in_stock', '2026-12-16 08:00:00')
        expect(await decemberFeedProducts(id)).toEqual({})
      } else {
        expect(brandOfferFor(name, 'en', '/en/guides/model')).toBeNull()
      }
    } finally {
      vi.unstubAllEnvs()
      vi.unstubAllGlobals()
      vi.restoreAllMocks()
    }
  })

  it('accepts fresh offers for the exact standalone German Anker SOLIX SKU', async () => {
    vi.stubEnv('AWIN_FEED_LIST_URL', 'https://ui.awin.com/test-feed-list')
    vi.stubEnv('AWIN_DATAFEED_KEY', '')
    vi.spyOn(Date, 'now').mockReturnValue(Date.parse('2026-12-15T12:00:00Z'))
    const path = '/de/products/c1000-gen2?variant=62459674984797'
    const destination = 'https://www.ankersolix.com' + path
    const name = 'Anker SOLIX C1000 Gen 2'
    const row = (title: string, href: string, mpn: string, stock: string, at = '2026-12-15 08:00:00') =>
      [title, href, mpn, 'EUR', '499 EUR', stock, at].join(',')
    let csv = ''
    vi.stubGlobal('fetch', vi.fn(async (url: URL) => new Response(url.hostname === 'ui.awin.com'
      ? 'Advertiser ID,Feed ID,Last Imported,URL\n32623,F123,2026-12-15 08:00:00,https://productdata.awin.com/test-feed'
      : 'product_name,merchant_deep_link,mpn,currency,display_price,stock_status,last_updated\n' + csv)))
    try {
      csv = [
        row(name + ' mit Solarpanel', destination, 'A17633A1', 'in_stock'),
        row(name, destination + '&o_c=at', 'A17633A1', 'in_stock'),
        row(name, destination.replace('62459674984797', '123456789'), 'A17633A1', 'in_stock'),
        row(name, destination, 'A17633A1', 'in_stock', '2026-12-14 08:00:00'),
      ].join('\n')
      expect(await decemberFeedProducts('32623')).toEqual({})
      csv = row(name + ' ohne Solarpanel', destination, 'A17633A1', 'in_stock')
      expect((await decemberFeedProducts('32623'))[path]).toMatchObject({ price: '499 EUR', stock: 'in' })
      csv = row(name, destination, 'A17633A1', 'out_of_stock')
      expect((await decemberFeedProducts('32623'))[path]).toMatchObject({ stock: 'out' })
      expect(brandOfferFor(name, 'de', '/de/blog/station-electrique-portable-comparatif')).toMatchObject({
        destination, advertiserId: '32623',
      })
      expect(brandOfferFor(name, 'en', '/en/blog/station-electrique-portable-comparatif')).toBeNull()
      expect(affiliateProgramme('ankersolix.com', 'awin-1255925', 'de')).toEqual({
        merchant: 'anker_solix', network: 'awin', program_id: '32623',
      })
    } finally {
      vi.unstubAllEnvs()
      vi.unstubAllGlobals()
      vi.restoreAllMocks()
    }
  })

  it.each([
    ['COSORI Mini 2 L', '47489903133019'],
    ['COSORI TurboBlaze 6 L (dunkelgrau)', '50085922406747'],
    ['COSORI Dual Blaze TwinFry 10 L (weiß)', '50923782078811'],
  ])('pairs the precise German variant with an Amazon search for %s', (model, variant) => {
    const offer = brandOfferFor(model, 'de', '/de/guides/airfryers', undefined, 'brand_offer_1')
    expect(offer?.advertiserId).toBe('112896')
    const destination = new URL(new URL(offer!.url).searchParams.get('ued')!)
    expect(destination.hostname).toBe('cosori.de')
    expect(destination.searchParams.get('variant')).toBe(variant)
    const amazon = new URL(amazonSearchUrl(model, 'de'))
    expect(amazon.searchParams.get('k')).toBe(model)
    expect(amazon.searchParams.get('tag')).toBe('homenurade-21')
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

  it.each([['23678', 'nl'], ['23675', 'de'], ['23676', 'it'], ['23677', 'es']])('matches only fresh Xiaomi %s listings of the local exact model', async (id, locale) => {
    vi.stubEnv('AWIN_FEED_LIST_URL', 'https://ui.awin.com/test-feed-list')
    vi.stubEnv('AWIN_DATAFEED_KEY', '')
    vi.spyOn(Date, 'now').mockReturnValue(Date.parse('2026-12-14T17:00:00Z'))
    const path = '/' + locale + '/product/xiaomi-robot-vacuum-e5/'
    const href = 'https://www.mi.com' + path
    let row = ''
    vi.stubGlobal('fetch', vi.fn(async (url: URL) => new Response(url.hostname === 'ui.awin.com'
      ? 'Advertiser ID,Feed ID,Last Imported,URL\n' + id + ',F123,2026-12-14 08:00:00,https://productdata.awin.com/test-feed'
      : 'product_name,merchant_deep_link,currency,display_price,stock_status,last_updated,mpn,condition\n' + row)))
    const line = (name: string, url: string, stock: string, at: string) => [name, url, 'EUR', '100 EUR', stock, at].join(',')
    try {
      row = line('Xiaomi Robot Vacuum E5 replacement filter', href, 'in_stock', '2026-12-14 08:00:00')
      expect(await decemberFeedProducts(id)).toEqual({})
      row = line('Xiaomi Robot Vacuum E5', href.replace('/' + locale + '/', '/fr/'), 'in_stock', '2026-12-14 08:00:00')
      expect(await decemberFeedProducts(id)).toEqual({})
      row = line('Xiaomi Robot Vacuum E5', href, 'in_stock', '2026-12-13 17:00:00')
      expect(await decemberFeedProducts(id)).toEqual({})
      row = line('Xiaomi Robot Vacuum E5', href + 'buy/', 'in_stock', '2026-12-14 08:00:00')
      expect((await decemberFeedProducts(id))[path]).toMatchObject({ price: '100 EUR', stock: 'in' })
      const offer = brandOfferFor('Xiaomi Robot Vacuum E5', locale, '/' + locale + '/blog/model')
      expect(offer).toMatchObject({ destination: href, secondaryOnly: true, feedOnly: true, advertiserId: id })
      for (const suffix of [' Plus', ' Black', ' Refurbished']) {
        row = line('Xiaomi Robot Vacuum E5' + suffix, href, 'in_stock', '2026-12-14 08:00:00') + ',ANY,new'
        expect(await decemberFeedProducts(id)).toEqual({})
      }
      const fryer = 'Xiaomi Smart Air Fryer Pro 4L'
      const fryerPath = '/' + locale + '/product/xiaomi-smart-air-fryer-pro-4l/'
      const fryerUrl = 'https://www.mi.com' + fryerPath
      row = line(fryer + ' Kit', fryerUrl, 'in_stock', '2026-12-14 08:00:00')
      expect(await decemberFeedProducts(id)).toEqual({})
      row = line(fryer, fryerUrl, 'in_stock', '2026-12-14 08:00:00')
      for (const fields of [',,new', ',WRONG,new', ',BHR6943EU,refurbished']) {
        const original = row
        row += fields
        expect(await decemberFeedProducts(id)).toEqual({})
        row = original
      }
      row += ',BHR6943EU,new'
      const matches = await decemberFeedProducts(id)
      if (locale === 'nl') expect(matches).toEqual({})
      else {
        expect(matches[fryerPath]).toMatchObject({ price: '100 EUR', stock: 'in' })
        expect(brandOfferFor(fryer, locale, '/' + locale + '/blog/model')).toMatchObject({ destination: fryerUrl, advertiserId: id, secondaryOnly: false })
      }
      expect(affiliateProgramme('mi.com', 'awin-1255925', locale)).toEqual({ merchant: 'xiaomi', network: 'awin', program_id: id })
      expect(awinDeepLinkFor(id, 'fr', '/fr/blog/model', 'card_1', new URL(href))).toBeNull()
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

it.each(['Xiaomi Robot Vacuum E5', 'Xiaomi Smart Air Purifier 4', 'Xiaomi Smart Air Purifier 4 Lite', 'Xiaomi Mi 360° Camera (1080p)'])('keeps %s secondary without a registered identifier despite a high Dutch EPC', (name) => {
  expect(brandOfferFor(name, 'nl', '/nl/blog/model')).toMatchObject({ advertiserId: '23678', secondaryOnly: true })
})
