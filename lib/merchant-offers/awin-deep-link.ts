import { DECEMBER_PRODUCTS, DECEMBER_PROGRAMMES } from './december-programmes'
import { ARLO_UK_MODELS, ARLO_UK_PROGRAMME } from './arlo-uk'
import { SHELLY_UK_PROGRAMME, shellyUkProductsFor } from './shelly-uk'
import { awinClickref } from './awin-clickref'
import { EMMA_GUIDE_PATH, EMMA_MATTRESSES, IT_HEATED_BEDDING_PATH } from './emma-it'
import { ADVERTISER_STORES, AWIN_PUBLISHER_ID, BRAND_PROGRAMMES, ICI_PRESENT_PROGRAMME, langsOfStore } from './types'

/** Only approved advertisers can generate a link, on their configured store and locale. */
export function awinDeepLinkFor(advertiserId: string, lang: string, pagePath: string, placement: string, destination: URL): string | null {
  if (!Object.hasOwn(ADVERTISER_STORES, advertiserId)) return null
  const store = ADVERTISER_STORES[advertiserId]
  if (!langsOfStore(store).some((supported) => supported === lang)) return null
  if (pagePath !== '/' + lang && !pagePath.startsWith('/' + lang + '/')) return null
  if (destination.protocol !== 'https:' || destination.username || destination.password ||
      destination.port || destination.hostname.replace(/^www\./, '') !== store) return null
  const market = (Object.keys(DECEMBER_PROGRAMMES) as (keyof typeof DECEMBER_PROGRAMMES)[])
    .find((key) => DECEMBER_PROGRAMMES[key].advertiserId === advertiserId)
  if (market && (DECEMBER_PROGRAMMES[market].locale !== lang ||
    !DECEMBER_PRODUCTS[market].some(({ path }) => destination.pathname === path) ||
    destination.search || destination.hash)) return null
  if (advertiserId === ICI_PRESENT_PROGRAMME.advertiserId &&
      (pagePath !== '/fr/christmas-gifts' || placement !== 'gift_secondary' ||
       destination.pathname !== ICI_PRESENT_PROGRAMME.path || destination.search || destination.hash)) return null
  if (advertiserId === BRAND_PROGRAMMES.ecovacsFr.advertiserId &&
      (!/^\/fr\/shop\/(?:deebot-robotic-vacuum-cleaner|winbot-window-cleaning-robot|goat-robotic-lawn-mower)\/[a-z0-9-]+$/.test(destination.pathname) ||
       destination.search || destination.hash)) return null

  if (advertiserId === BRAND_PROGRAMMES.emmaIt.advertiserId &&
      ((pagePath !== '/it' + EMMA_GUIDE_PATH && pagePath !== IT_HEATED_BEDDING_PATH) ||
       !EMMA_MATTRESSES.some(({ path }) => path === destination.pathname) ||
       destination.search || destination.hash)) return null

  if (advertiserId === ARLO_UK_PROGRAMME.advertiserId &&
      !ARLO_UK_MODELS.some((model) =>
        pagePath === '/en/securite-maison/' + model.category && destination.href === model.destination,
      )) return null

  if (advertiserId === SHELLY_UK_PROGRAMME.advertiserId &&
      !shellyUkProductsFor(pagePath.slice('/en'.length)).some((model) => destination.href === model.destination)) return null

  const link = new URL('https://www.awin1.com/cread.php')
  link.search = new URLSearchParams({
    awinmid: advertiserId,
    awinaffid: AWIN_PUBLISHER_ID,
    clickref: awinClickref(lang, pagePath, placement),
    ued: destination.href,
  }).toString()
  return link.href
}
