import { awinClickref } from './awin-clickref'
import { ADVERTISER_STORES, AWIN_PUBLISHER_ID, BRAND_PROGRAMMES, langsOfStore } from './types'

/** Only approved advertisers can generate a link, on their configured store and locale. */
export function awinDeepLinkFor(advertiserId: string, lang: string, pagePath: string, placement: string, destination: URL): string | null {
  if (!Object.hasOwn(ADVERTISER_STORES, advertiserId)) return null
  const store = ADVERTISER_STORES[advertiserId]
  if (!langsOfStore(store).some((supported) => supported === lang)) return null
  if (pagePath !== '/' + lang && !pagePath.startsWith('/' + lang + '/')) return null
  if (destination.protocol !== 'https:' || destination.username || destination.password ||
      destination.port || destination.hostname.replace(/^www\./, '') !== store) return null
  if (advertiserId === BRAND_PROGRAMMES.ecovacsFr.advertiserId &&
      (!/^\/fr\/shop\/(?:deebot-robotic-vacuum-cleaner|winbot-window-cleaning-robot|goat-robotic-lawn-mower)\/[a-z0-9-]+$/.test(destination.pathname) ||
       destination.search || destination.hash)) return null

  const link = new URL('https://www.awin1.com/cread.php')
  link.search = new URLSearchParams({
    awinmid: advertiserId,
    awinaffid: AWIN_PUBLISHER_ID,
    clickref: awinClickref(lang, pagePath, placement),
    ued: destination.href,
  }).toString()
  return link.href
}
