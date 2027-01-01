import { describe, it, expect } from 'vitest'
import { DIRECT_MERCHANTS, GATED_COUNTRIES, MERCHANTS, audienceIncludes, merchantById, merchantsForLang } from '@/lib/merchant-offers/merchants'
import { AWIN_APPLICATIONS } from '@/lib/merchant-offers/awin-applications'
import { AWIN_APPLICATIONS_DEC_08, AWIN_MARKET_LANGUAGES, sameAwinProduct } from '@/lib/merchant-offers/awin-product-scopes'
import { awinDeepLinkFor } from '@/lib/merchant-offers/awin-deep-link'
import { COOLBLUE_FEED_IDS, createAFeedUrl } from '@/lib/merchant-offers/feed'
import {
  ADVERTISER_STORES,
  COOLBLUE_AWIN_ADVERTISER_ID,
  COOLBLUE_STORE,
  MERCHANT_STORES,
  STORE_LANGS,
  ICI_PRESENT_PROGRAMME,
  isCoolblueAwinLink,
  langsOfStore,
  merchantStoreOf,
} from '@/lib/merchant-offers/types'
import { LANGUAGES } from '@/lib/i18n'
import { ARLO_UK_PROGRAMME } from '@/lib/merchant-offers/arlo-uk'
import { SHELLY_UK_PROGRAMME } from '@/lib/merchant-offers/shelly-uk'

describe('merchant table', () => {
  it('lists Coolblue NL, DE and BE (Dutch and French feeds) with their Awin programmes', () => {
    expect(MERCHANTS.map((m) => [m.id, m.advertiserId, m.feedIds, m.feedLanguage, m.store, m.langs])).toEqual([
      ['coolblue-nl', '85161', ['96636'], 'nl', 'coolblue.nl', ['nl']],
      ['coolblue-de', '85171', ['95921'], 'de', 'coolblue.de', ['de']],
      ['coolblue-be-nl', '85165', ['96638'], 'nl', 'coolblue.be', ['nl']],
      ['coolblue-be-fr', '85165', ['96637'], 'fr', 'coolblue.be', ['fr']],
    ])
    expect(new Set(MERCHANTS.map((m) => m.id)).size).toBe(MERCHANTS.length)
    expect(MERCHANTS.every((m) => m.langs.every((lang) => (LANGUAGES as readonly string[]).includes(lang)))).toBe(true)
  })

  it('keeps Coolblue NL’s programme, store and audience, now on its full feed', () => {
    expect(COOLBLUE_AWIN_ADVERTISER_ID).toBe('85161')
    expect(COOLBLUE_STORE).toBe('coolblue.nl')
    expect(COOLBLUE_FEED_IDS).toEqual(['96636'])
  })

  it('mirrors the table in the client-safe store constants', () => {
    const merchants = [
      ...MERCHANTS,
      { ...ICI_PRESENT_PROGRAMME, langs: ['fr'] },
      { ...ARLO_UK_PROGRAMME, langs: ['en'] },
      { ...SHELLY_UK_PROGRAMME, langs: ['en'] },
      ...Object.values(DIRECT_MERCHANTS).map((programme) => ({ ...programme, langs: [programme.locale] })),
    ]
    expect(ADVERTISER_STORES).toEqual(Object.fromEntries(merchants.map((m) => [m.advertiserId, m.store])))
    const langs = (store: string) => [...new Set(merchants.filter((m) => m.store === store).flatMap<string>((m) => m.langs))]
    expect(STORE_LANGS).toEqual(Object.fromEntries(MERCHANT_STORES.map((store) => [store, langs(store)])))
    expect(new Set(MERCHANT_STORES)).toEqual(new Set(merchants.map((m) => m.store)))
  })

  it('names the store of every offer before the click', () => {
    expect(MERCHANTS.every((m) => m.label.startsWith('Coolblue'))).toBe(true)
    expect(merchantById('coolblue-be-fr').label).toBe('Coolblue (Belgique)')
    expect(merchantById('coolblue-be-nl').label).toBe('Coolblue (België)')
  })

  it('shows NL and BE on /nl, DE on /de, BE on /fr and nothing elsewhere', () => {
    expect(merchantsForLang('nl').map((m) => m.id)).toEqual(['coolblue-nl', 'coolblue-be-nl'])
    expect(merchantsForLang('de').map((m) => m.id)).toEqual(['coolblue-de'])
    expect(merchantsForLang('fr').map((m) => m.id)).toEqual(['coolblue-be-fr'])
    for (const lang of LANGUAGES.filter((l) => !['nl', 'de', 'fr'].includes(l))) expect(merchantsForLang(lang)).toEqual([])
  })

  it('gives Coolblue BE to Belgian visitors only, and Coolblue NL to everyone else', () => {
    const nl = merchantById('coolblue-nl').audience
    const be = merchantById('coolblue-be-nl').audience
    expect(merchantById('coolblue-be-fr').audience).toEqual(be)
    expect(merchantById('coolblue-de').audience).toEqual({ kind: 'all' })
    for (const country of ['NL', 'DE', 'FR', null]) {
      expect(audienceIncludes(nl, country)).toBe(true)
      expect(audienceIncludes(be, country)).toBe(false)
    }
    expect(audienceIncludes(nl, 'BE')).toBe(false)
    expect(audienceIncludes(be, 'BE')).toBe(true)
    expect(audienceIncludes(be, 'be')).toBe(true)
    expect(GATED_COUNTRIES).toEqual(['BE'])
  })

  it('maps stores and advertisers', () => {
    expect(MERCHANT_STORES).toEqual(['coolblue.nl', 'coolblue.de', 'coolblue.be', 'shelly.com', 'arlo.com', 'icipresent.com', 'sharkninja.it', 'fr.eufy.com', 'emma-materasso.it', 'ecovacs.com', 'fr.narwal.com', 'mi.com', 'bissell.co.uk', 'eu.govee.com', 'argendon.com', 'ankersolix.com', 'fr.beatbot.com', 'cosori.de', 'mibrofit.com', 'levoit.de', 'eu.narwal.com', 'yalehome.fr', 'yalehome.co.uk', 'shop.meross.com', 'lg.com', 'samsung.com'])
    expect(langsOfStore('coolblue.be')).toEqual(['nl', 'fr'])
    expect(langsOfStore('coolblue.de')).toEqual(['de'])
    expect(langsOfStore('amazon.fr')).toEqual([])
  })

  it('accepts our Awin links to each merchant, and only to the advertiser asked for', () => {
    const de = 'https://www.awin1.com/pclick.php?p=1&a=1255925&m=85171'
    const be = 'https://www.awin1.com/cread.php?awinmid=85165&awinaffid=1255925&ued=x'
    expect(isCoolblueAwinLink(de)).toBe(true)
    expect(isCoolblueAwinLink(be)).toBe(true)
    expect(isCoolblueAwinLink(de, '85171')).toBe(true)
    expect(isCoolblueAwinLink(de, '85161')).toBe(false)
    expect(isCoolblueAwinLink('https://www.awin1.com/pclick.php?p=1&a=1255925&m=99999')).toBe(false)
    expect(merchantStoreOf(de)).toBe('coolblue.de')
    expect(merchantStoreOf(be)).toBe('coolblue.be')
    expect(merchantStoreOf('https://www.awin1.com/pclick.php?p=1&a=42&m=85171')).toBeNull()
  })

  it('keeps applications outside the approved feed, deep link and click registries', () => {
    const ids = AWIN_APPLICATIONS.map(({ advertiserId }) => advertiserId)
    expect(new Set(ids).size).toBe(ids.length)

    const joined = AWIN_APPLICATIONS.filter((app) => app.status === 'joined').map((app) => app.advertiserId)
    expect(joined).toHaveLength(51)
    expect(joined).toEqual(expect.arrayContaining(Object.keys(ADVERTISER_STORES)))
    expect(ids).toHaveLength(311)
    for (const [id] of Object.values(AWIN_APPLICATIONS_DEC_08).flat()) {
      expect(['joined', 'pending']).toContain(AWIN_APPLICATIONS.find((app) => app.advertiserId === id)?.status)
    }
    for (const { advertiserId, name } of AWIN_APPLICATIONS.filter(({status}) => status !== 'joined')) {
      expect(advertiserId).toMatch(/^\d+$/)
      expect(name).not.toBe('')
      expect(ADVERTISER_STORES).not.toHaveProperty(advertiserId)
      expect(MERCHANTS.some((merchant) => merchant.advertiserId === advertiserId)).toBe(false)
      const tracked = 'https://www.awin1.com/cread.php?awinaffid=1255925&awinmid=' + advertiserId
      expect(merchantStoreOf(tracked)).toBeNull()
      expect(isCoolblueAwinLink(tracked, advertiserId)).toBe(false)
      expect(merchantStoreOf('https://www.awin1.com/pclick.php?a=1255925&m=' + advertiserId)).toBeNull()
      expect(merchantStoreOf('https://www.awin1.com/cread.php?awinaffid=1255925&awinmid=85161&m=' + advertiserId)).toBeNull()
      for (const lang of LANGUAGES) {
        expect(awinDeepLinkFor(advertiserId, lang, '/' + lang + '/guides/airfryers', 'card_1', new URL('https://fr.eufy.com/products/t8410'))).toBeNull()
      }
    }
  })

  it('records the refused programmes by advertiser and market', () => {
    const refused = AWIN_APPLICATIONS.filter(({ status }) => status === 'refused')
    expect(Object.fromEntries(refused.map(({ advertiserId, market }) => [advertiserId, market]))).toEqual({
      '11667': 'CH', '15934': 'CH', '116345': 'FR', '116343': 'FR', '14021': 'FR',
      '99887': 'DE', '121978': 'FR', '107055': 'GB', '122214': 'FR', '25183': 'SE',
      '13877': 'DE/AT/CH', '25783': 'GB', '120431': 'FR', '105029': 'FR', '1528': 'GB',
      '130039': 'FR', '21710': 'SE', '128673': 'FR', '99405': 'FR', '90851': 'GLOBAL',
      '128039': 'DE', '7222': 'FR', '15613': 'CH', '10949': 'ES', '39622': 'GB',
      '3090': 'GB',
      '26720': 'NL', '123746': 'FR', '13348': 'FR',
      '18417': 'FR', '122208': 'GB', '20982': 'ES', '131906': 'DE',
      '104943': 'NL', '16503': 'DE', '57165': 'GB', '25779': 'GB', '74372': 'GB', '31651': 'PL',
      '6948': 'FR', '6964': 'FR', '20612': 'DE', '6878': 'GB',
      '1599': 'GB', '7735': 'FR', '8059': 'GB', '12665': 'FR', '14336': 'DE',
      '17547': 'FR', '19810': 'DE', '22916': 'FR', '23309': 'IT', '25781': 'GB',
      '32297': 'ES', '33739': 'US', '33741': 'CA', '81679': 'SE', '103189': 'PL',
      '119839': 'GB', '121790': 'FR', '122484': 'ES', '128655': 'GB',
      '119845': 'FR', '131249': 'ES', '119831': 'GB', '125148': 'ES', '16860': 'GB', '30007': 'DE', '12677': 'BE', '11792': 'DE', '127985': 'FR', '80048': 'DE', '128037': 'FR', '82873': 'IT',
      '31267': 'ES', '14815': 'DE', '28937': 'FR', '23861': 'DE', '13633': 'DE',
      '102205': 'DE', '14433': 'DE',
      '128973': 'ES', '34689': 'DE', '11348': 'DE', '22897': 'FR', '121642': 'DE',
      '8330': 'NL', '11125': 'ES', '27381': 'SE', '23652': 'NL',
      '20823': 'GB', '25897': 'NL', '122798': 'FR', '11731': 'DE', '11657': 'DE', '74734': 'GB', '43489': 'GB', '18546': 'GB',
      '19790': 'GB', '121794': 'IT', '127655': 'NL', '25898': 'NL',
      '9294': 'ES', '9322': 'IT', '19336': 'FR', '6901': 'FR', '81675': 'BE', '81677': 'NL', '12648': 'BE', '21707': 'ES',
      '77630': 'ES', '13301': 'FR', '23680': 'GB', '34687': 'GB', '115194': 'GB',
    })
    expect(AWIN_APPLICATIONS.filter(({ status }) => status === 'pending')).toHaveLength(143)
    expect(Object.keys(ADVERTISER_STORES).sort()).toEqual(['103269', '107077', '108890', '110966', '112896', '112902', '114674', '116027', '121792', '121796', '122884', '123172', '126513', '128137', '131578', '131716', '131783', '15685', '18530', '19571', '21198', '23675', '23676', '23677', '23678', '30761', '30763', '32299', '32623', '67898', '85161', '85165', '85171'])
  })

  it('records Vevor FR as joined and requires an exact product before authorizing links', () => {
    expect(AWIN_APPLICATIONS).toContainEqual({ advertiserId: '28835', name: 'Vevor FR', market: 'FR', status: 'joined' })
    expect(ADVERTISER_STORES).not.toHaveProperty('28835')
    expect(awinDeepLinkFor('28835', 'fr', '/fr/guides/airfryers', 'card_1', new URL('https://vevor.fr/'))).toBeNull()
  })

  it('records Epeda France without authorizing Home Nura links', () => {
    expect(AWIN_APPLICATIONS).toContainEqual({ advertiserId: '122802', name: 'Epeda FR', market: 'FR', status: 'joined' })
    expect(ADVERTISER_STORES).not.toHaveProperty('122802')
  })

  it('keeps accepted AliExpress France disabled pending an exact listing', () => {
    expect(AWIN_APPLICATIONS).toContainEqual({ advertiserId: '26009', name: 'AliExpress FR', market: 'FR', status: 'joined' })
    expect(ADVERTISER_STORES).not.toHaveProperty('26009')
  })

  it('binds an approved deep link to its merchant host and market', () => {
    const destination = new URL('https://fr.eufy.com/products/t8410?variant=a%2Bb&source=guide')
    const page = '/fr/guides/airfryers'
    const link = awinDeepLinkFor('103269', 'fr', page, 'card_1', destination)
    expect(link).toBeTruthy()
    expect(new URL(link!).searchParams.get('ued')).toBe(destination.href)
    expect(awinDeepLinkFor('32299', 'fr', page, 'card_1', destination)).toBeNull()
    expect(awinDeepLinkFor('103269', 'fr', '/it/guides/airfryers', 'card_1', destination)).toBeNull()
    expect(awinDeepLinkFor('103269', 'fr', page, 'card_1', new URL('https://example.com/products/t8410'))).toBeNull()
  })

  it('stages all ten editions and matches only complete, consistent product identifiers', () => {
    expect(Object.values(AWIN_MARKET_LANGUAGES).sort()).toEqual([...LANGUAGES].sort())
    expect(Object.values(AWIN_APPLICATIONS_DEC_08).flat()).toHaveLength(46)
    const product = { brand: 'Philips', mpn: 'EP3347/90' }
    expect(sameAwinProduct(product, { brand: 'PHILIPS', mpn: 'ep3347/90' })).toBe(true)
    expect(sameAwinProduct(product, { brand: 'Philips', mpn: 'EP3347/91' })).toBe(false)
    expect(sameAwinProduct(product, { brand: 'Philips', mpn: 'EP3347' })).toBe(false)
    expect(sameAwinProduct({ ...product, gtin: '4006381333931' }, { ...product, gtin: '04006381333931' })).toBe(true)
    expect(sameAwinProduct({ ...product, gtin: '4006381333931' }, { ...product, gtin: '9501101530003' })).toBe(false)
  })

  it('limits Ici Présent to verified gift variants on the French Christmas guides', () => {
    const path = '/fr/christmas-gifts'
    const exact = new URL('https://www.icipresent.com' + ICI_PRESENT_PROGRAMME.path + '?variant=41073977327771')
    const link = awinDeepLinkFor('15685', 'fr', path, 'gift_secondary', exact)
    expect(link && new URL(link).searchParams.get('ued')).toBe(exact.href)
    expect(link && new URL(link).searchParams.get('clickref')).toBe('homenura_fr_christmas-gifts_gift_secondary')
    expect(awinDeepLinkFor('15685', 'fr', path, 'quick_answer', exact)).toBeNull()
    expect(awinDeepLinkFor('15685', 'fr', path, 'gift_secondary', new URL(exact.origin + exact.pathname))).toBeNull()
    expect(awinDeepLinkFor('15685', 'fr', path, 'gift_secondary', new URL('https://www.icipresent.com/'))).toBeNull()
    expect(awinDeepLinkFor('15685', 'fr', path, 'gift_secondary', new URL('https://example.com' + exact.pathname))).toBeNull()
    expect(awinDeepLinkFor('15685', 'fr', path + '/secret-santa', 'gift_secondary', exact)).toBeNull()
  })

  it('downloads each merchant feed in its own language, with our columns only', () => {
    expect(createAFeedUrl('K', '95921', 'de')).toContain('/language/de/fid/95921/columns/aw_deep_link,product_name,brand_name,search_price,')
    expect(createAFeedUrl('K', '96637', 'fr')).toContain('/language/fr/fid/96637/')
    expect(createAFeedUrl('K', '96636')).toContain('/language/nl/fid/96636/')
  })
})
