import { BEATBOT_FR_PAGES, DECEMBER_PRODUCTS, DECEMBER_PROGRAMMES, decemberProductPath, FRENCH_CHRISTMAS_OFFER_PAGES, FRENCH_CHRISTMAS_PROGRAMMES } from './december-programmes'
import { merossUkModelFor } from './meross-uk'
import { lgItalyModelFor } from './lg-it'
import { ARLO_FR_MODELS, ARLO_FR_PROGRAMME } from './arlo-fr'
import { ARLO_UK_MODELS, ARLO_UK_PROGRAMME } from './arlo-uk'
import { SHELLY_UK_PROGRAMME, shellyUkProductsFor } from './shelly-uk'
import { awinClickref } from './awin-clickref'
import { EMMA_GUIDE_PATH, EMMA_MATTRESSES, IT_HEATED_BEDDING_PATH } from './emma-it'
import { ADVERTISER_STORES, AWIN_PUBLISHER_ID, BRAND_PROGRAMMES, langsOfStore } from './types'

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
    !DECEMBER_PRODUCTS[market].some((product) => destination.pathname + destination.search === decemberProductPath(product)) ||
    destination.hash)) return null
  if (advertiserId === DECEMBER_PROGRAMMES.merossUk.advertiserId &&
      (destination.hostname !== DECEMBER_PROGRAMMES.merossUk.host || merossUkModelFor(pagePath)?.path !== destination.pathname)) return null
  if (advertiserId === DECEMBER_PROGRAMMES.lgIt.advertiserId &&
      (destination.hostname !== DECEMBER_PROGRAMMES.lgIt.host || lgItalyModelFor(pagePath)?.path !== destination.pathname)) return null
  if (advertiserId === DECEMBER_PROGRAMMES.beatbotFr.advertiserId &&
      !BEATBOT_FR_PAGES.some((path) => path === pagePath)) return null
  if (FRENCH_CHRISTMAS_PROGRAMMES.some((id) => id === advertiserId) &&
      (!FRENCH_CHRISTMAS_OFFER_PAGES.some((path) => path === pagePath) || placement !== 'gift_secondary')) return null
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

  if (advertiserId === ARLO_FR_PROGRAMME.advertiserId &&
      !ARLO_FR_MODELS.some((model) =>
        pagePath === '/fr/securite-maison/' + model.category &&
        destination.href === 'https://' + ARLO_FR_PROGRAMME.host + model.path,
      )) return null

  if (advertiserId === SHELLY_UK_PROGRAMME.advertiserId &&
      (lang !== 'en' || !shellyUkProductsFor(pagePath.slice('/en'.length)).some((model) => destination.href === model.destination))) return null

  const link = new URL('https://www.awin1.com/cread.php')
  link.search = new URLSearchParams({
    awinmid: advertiserId,
    awinaffid: AWIN_PUBLISHER_ID,
    clickref: awinClickref(lang, pagePath, placement),
    ued: destination.href,
  }).toString()
  return link.href
}
