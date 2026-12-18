import { describe, it, expect, vi, beforeEach } from 'vitest'

const track = vi.fn()
vi.mock('@vercel/analytics', () => ({ track: (...args: unknown[]) => track(...args) }))

import { CLICK_PLACEMENTS, affiliateProgramme, parseAffiliateClick } from '@/lib/affiliate-click'
import { ADVERTISER_STORES, AWIN_PUBLISHER_ID, awinProgrammeForStore, langsOfStore } from '@/lib/merchant-offers/types'
import { trackEvent, trackAffiliateClick, EVENTS, VERCEL_PROPERTIES, VERCEL_MAX_PROPERTIES } from '@/lib/analytics'

describe('trackEvent → Vercel Web Analytics', () => {
  beforeEach(() => {
    track.mockReset()
    vi.stubGlobal('window', {})
  })

  it('forwards only the listed properties that are defined', () => {
    trackEvent(EVENTS.CLICK_AFFILIATE, { asin: 'B0TEST', lang: 'fr', location: 'article_inline', placement: 'body_link', merchant: 'amazon', market: 'fr' })
    expect(track).toHaveBeenCalledWith(EVENTS.CLICK_AFFILIATE, { market: 'fr', placement: 'body_link' })
  })

  it('stays within the Pro plan property limit for every event', () => {
    for (const keys of Object.values(VERCEL_PROPERTIES)) {
      expect(keys.length).toBeLessThanOrEqual(VERCEL_MAX_PROPERTIES)
    }
  })

  it('never sends the search text typed by the reader', () => {
    trackEvent(EVENTS.SEARCH_QUERY, { query: 'jean dupont', results: 0, lang: 'fr' })
    expect(track).toHaveBeenCalledWith(EVENTS.SEARCH_QUERY, { results: 0 })
  })

  it.each(CLICK_PLACEMENTS)('records market and placement for placement %s', (placement) => {
    vi.stubGlobal('navigator', { sendBeacon: () => true })
    trackAffiliateClick({
      asin: 'B0TEST', productName: 'Airfryer X', location: 'article_inline',
      placement, lang: 'fr', url: 'https://www.amazon.fr/dp/B0TEST?tag=homenuraen05-21',
    })
    expect(track).toHaveBeenLastCalledWith(EVENTS.CLICK_AFFILIATE, { market: 'fr', placement })
  })

  it.each([
    { lang: 'fr', id: '108890', merchant: 'arlo', placement: 'brand_offer' },
    { lang: 'it', id: '32299', merchant: 'sharkninja', placement: 'quick_answer' },
    { lang: 'nl', id: '85161', merchant: 'coolblue', placement: 'coolblue_offer' },
  ] as const)('records the destination merchant $merchant from a tracked Awin link', ({ lang, id, merchant, placement }) => {
    vi.stubGlobal('window', { dataLayer: [] })
    vi.stubGlobal('navigator', { sendBeacon: () => true })
    trackAffiliateClick({ asin: '', productName: 'Fixture', location: 'brand_offer', placement, lang,
      url: 'https://www.awin1.com/cread.php?awinaffid=1255925&awinmid=' + id })
    expect(track).toHaveBeenLastCalledWith(EVENTS.CLICK_AFFILIATE, { market: lang, placement })
    expect(window.dataLayer).toEqual([expect.objectContaining({ merchant, market: lang, placement })])
  })

  it.each([
    ['accepted by the browser-tracking protocol', { 'x-hn-click-accepted': '1', 'x-hn-click-analytics': 'client', 'x-hn-click-country': 'CA' }, 1],
    ['accepted by an older server', { 'x-hn-click-accepted': '1' }, 0],
    ['rejected or opted out', {}, 0],
  ] as const)('reports once or skips when %s', async (_label, headers, expected) => {
    vi.stubEnv('NODE_ENV', 'production')
    const fetch = vi.fn().mockResolvedValue(new Response(null, { status: 204, headers }))
    vi.stubGlobal('fetch', fetch)
    const dataLayer: unknown[] = []
    vi.stubGlobal('window', { location: { pathname: '/en/guides/airfryers' }, dataLayer })
    try {
      trackAffiliateClick({
        asin: '', productName: 'Ninja SL401', lang: 'en', placement: 'picks', location: 'category_picks',
        url: 'https://www.amazon.fr/s?k=Ninja+SL401&tag=homenuraca-21',
      })
      expect(track).not.toHaveBeenCalled()
      await vi.waitFor(() => {
        expect(fetch).toHaveBeenCalledTimes(1)
        expect(track).toHaveBeenCalledTimes(expected)
      })
      await Promise.resolve()
      expect(track).toHaveBeenCalledTimes(expected)
      if (expected) {
        expect(track).toHaveBeenCalledWith('click_affiliate', { market: 'ca', placement: 'picks' })
        expect(dataLayer).toEqual([expect.objectContaining({ country: 'CA', store: 'amazon.fr', targetStore: 'amazon.ca', placement: 'picks' })])
      }
    } finally {
      vi.unstubAllEnvs()
      vi.unstubAllGlobals()
    }
  })

  // The actual production handshake must preserve the three required dimensions.
  // Vercel's plan receives market + placement; the journal/dataLayer retains merchant.
  const partnerCases = Object.entries(ADVERTISER_STORES).flatMap(([id, store]) => {
    const lang = langsOfStore(store).find((locale) => awinProgrammeForStore(store, locale) === id)
    return lang ? [{ lang, id, url: 'https://www.awin1.com/cread.php?awinaffid=' + AWIN_PUBLISHER_ID + '&awinmid=' + id }] : []
  })
  it('covers every configured Awin advertiser in the production attribution contract', () => {
    expect(new Set(partnerCases.map(({ id }) => id))).toEqual(new Set(Object.keys(ADVERTISER_STORES)))
  })
  const destinations = [
    { lang: 'fr', id: 'homenuraen05-21', url: 'https://www.amazon.fr/dp/B000000001?tag=homenuraen05-21' },
    ...partnerCases,
  ]

  it.each(destinations.flatMap((destination) => CLICK_PLACEMENTS.map((placement) => ({ ...destination, placement }))))(
    'preserves market, merchant and placement after accepting $id / $placement',
    async ({ lang, id, url, placement }) => {
      vi.stubEnv('NODE_ENV', 'production')
      const dataLayer: unknown[] = []
      const path = '/' + lang + '/guides/airfryers'
      vi.stubGlobal('window', { location: { pathname: path }, dataLayer })
      const fetch = vi.fn().mockImplementation((_endpoint, init) => {
        const accepted = parseAffiliateClick(JSON.parse(init.body))
        expect(accepted).not.toBeNull()
        const programme = affiliateProgramme(accepted!.store, accepted!.tag, accepted!.lang)
        expect(programme.program_id).toBe(id)
        expect(programme.merchant).toBeTruthy()
        expect(accepted!.market).toBeTruthy()
        expect(accepted!.placement).toBe(placement)
        return Promise.resolve(new Response(null, { status: 204, headers: {
          'x-hn-click-accepted': '1', 'x-hn-click-analytics': 'client',
        } }))
      })
      vi.stubGlobal('fetch', fetch)
      try {
        await trackAffiliateClick({ asin: '', productName: 'Fixture model', lang, placement,
          location: 'brand_offer', url })
        expect(fetch).toHaveBeenCalledOnce()
        expect(track).toHaveBeenCalledOnce()
        expect(track).toHaveBeenCalledWith(EVENTS.CLICK_AFFILIATE, {
          market: expect.any(String), placement,
        })
        expect(dataLayer).toEqual([expect.objectContaining({
          market: expect.any(String), merchant: expect.any(String), placement, program_id: id,
        })])
      } finally {
        vi.unstubAllEnvs()
        vi.unstubAllGlobals()
      }
    },
  )

  it('drops a legacy call missing its placement', () => {
    // @ts-expect-error simulate a caller outside the typed application
    trackEvent(EVENTS.CLICK_AFFILIATE, { market: 'fr', merchant: 'amazon' })
    expect(track).not.toHaveBeenCalled()
  })

  it('drops a legacy call missing its merchant', () => {
    // @ts-expect-error simulate a caller outside the typed application
    trackEvent(EVENTS.CLICK_AFFILIATE, { placement: 'table' })
    expect(track).not.toHaveBeenCalled()
  })

  it('drops a legacy call missing its market', () => {
    // @ts-expect-error simulate a caller outside the typed application
    trackEvent(EVENTS.CLICK_AFFILIATE, { merchant: 'amazon', placement: 'table' })
    expect(track).not.toHaveBeenCalled()
  })

  it('records the country choice: entry page views and choices, suggestion shown / accepted / dismissed', () => {
    trackEvent(EVENTS.ENTRY_VIEW, { basis: 'country', proposed: 'us' })
    expect(track).toHaveBeenLastCalledWith('entry_view', { basis: 'country', proposed: 'us' })
    trackEvent(EVENTS.ENTRY_CHOOSE, { locale: 'nl', proposed: true })
    expect(track).toHaveBeenLastCalledWith('entry_choose', { locale: 'nl', proposed: true })
    trackEvent(EVENTS.LOCALE_SUGGESTION, { action: 'dismiss', locale: 'es' })
    expect(track).toHaveBeenLastCalledWith('locale_suggestion', { action: 'dismiss', locale: 'es' })
  })

  it('queues an event sent before the Vercel script is ready instead of dropping it', () => {
    const win: { va?: unknown; vaq?: unknown[] } = {}
    vi.stubGlobal('window', win)
    trackEvent(EVENTS.ENTRY_VIEW, { basis: 'none', proposed: 'none' })
    expect(typeof win.va).toBe('function')
  })

  it('never lets an analytics failure break the click', () => {
    track.mockImplementation(() => {
      throw new Error('blocked by an ad blocker')
    })
    expect(() => trackEvent(EVENTS.CLICK_AFFILIATE, { asin: 'B0TEST', market: 'fr', merchant: 'amazon', placement: 'table' })).not.toThrow()
  })
})
