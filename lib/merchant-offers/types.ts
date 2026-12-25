import { DECEMBER_PROGRAMMES } from './december-programmes'
import { ARLO_FR_PROGRAMME } from './arlo-fr'
import { ARLO_UK_PROGRAMME } from './arlo-uk'
import { SHELLY_UK_PROGRAMME } from './shelly-uk'
/**
 * Client-safe part of the merchant offers: the offer props a page passes to
 * components/CoolblueOffer.tsx (plain, already-worded strings built on the
 * server by ./view.ts) and the few constants the click beacon needs to
 * recognise our Awin links. Everything else (merchant table, feeds,
 * matcher, copy, formatting) is server-only and never reaches the browser.
 *
 * The stores and advertisers below mirror the merchant table
 * (./merchants.ts); tests/lib/merchant-offers/merchants.test.ts keeps them
 * in step.
 */
import type { Lang } from '@/lib/i18n'

/** Home Nura's Awin publisher ID (the affiliate ID on every Awin link). */
export const AWIN_PUBLISHER_ID = '1255925'
/** Awin advertiser ID of Coolblue NL. */
export const COOLBLUE_AWIN_ADVERTISER_ID = '85161'
/** Store name logged for a Coolblue NL click (lib/affiliate-click.ts). */
export const COOLBLUE_STORE = 'coolblue.nl'
/** Tracking ID logged for a merchant click: the Awin publisher account. */
export const COOLBLUE_TAG = `awin-${AWIN_PUBLISHER_ID}`

/** Hosts of Awin's tracked links (aw_deep_link). */
export const AWIN_LINK_HOSTS: readonly string[] = ['www.awin1.com', 'awin1.com']

/** Approved direct-link programmes. Their pages use exact records, independent of price feeds. */
export const BRAND_PROGRAMMES = {
  ...DECEMBER_PROGRAMMES,
  it: { locale: 'it', advertiserId: '32299', store: 'sharkninja.it', host: 'www.sharkninja.it', brand: 'Ninja' },
  fr: { locale: 'fr', advertiserId: '103269', store: 'fr.eufy.com', host: 'fr.eufy.com', brand: 'eufy' },
  arloFr: ARLO_FR_PROGRAMME,
  emmaIt: { locale: 'it', advertiserId: '21198', store: 'emma-materasso.it', host: 'www.emma-materasso.it', brand: 'Emma' },
  ecovacsFr: { locale: 'fr', advertiserId: '131716', store: 'ecovacs.com', host: 'www.ecovacs.com', brand: 'ECOVACS' },
} as const

/** Joined French gift programme, independent of the product comparison programmes. */
export const ICI_PRESENT_PROGRAMME = {
  advertiserId: '15685',
  store: 'icipresent.com',
  path: '/products/coffret-cadeau-decouverte-artisanat',
} as const

const XIAOMI_STORE = DECEMBER_PROGRAMMES.xiaomiNl.store

/** Store host of each Awin advertiser of the merchant table. */
export const ADVERTISER_STORES: Readonly<Record<string, string>> = {
  [DECEMBER_PROGRAMMES.xiaomiNl.advertiserId]: XIAOMI_STORE,
  [DECEMBER_PROGRAMMES.xiaomiDe.advertiserId]: XIAOMI_STORE,
  [DECEMBER_PROGRAMMES.xiaomiIt.advertiserId]: XIAOMI_STORE,
  [DECEMBER_PROGRAMMES.xiaomiEs.advertiserId]: XIAOMI_STORE,
  [DECEMBER_PROGRAMMES.bissellUk.advertiserId]: DECEMBER_PROGRAMMES.bissellUk.store,
  [DECEMBER_PROGRAMMES.goveeDe.advertiserId]: DECEMBER_PROGRAMMES.goveeDe.store,
  [DECEMBER_PROGRAMMES.argendonUs.advertiserId]: DECEMBER_PROGRAMMES.argendonUs.store,
  [DECEMBER_PROGRAMMES.ankerSolixDe.advertiserId]: DECEMBER_PROGRAMMES.ankerSolixDe.store,
  [DECEMBER_PROGRAMMES.beatbotFr.advertiserId]: DECEMBER_PROGRAMMES.beatbotFr.store,
  [DECEMBER_PROGRAMMES.narwalFr.advertiserId]: DECEMBER_PROGRAMMES.narwalFr.store,
  [DECEMBER_PROGRAMMES.cosoriDe.advertiserId]: DECEMBER_PROGRAMMES.cosoriDe.store,
  [DECEMBER_PROGRAMMES.ecovacsDe.advertiserId]: DECEMBER_PROGRAMMES.ecovacsDe.store,
  [DECEMBER_PROGRAMMES.mibroFr.advertiserId]: DECEMBER_PROGRAMMES.mibroFr.store,
  [DECEMBER_PROGRAMMES.levoitDe.advertiserId]: DECEMBER_PROGRAMMES.levoitDe.store,
  [DECEMBER_PROGRAMMES.ecovacsUk.advertiserId]: DECEMBER_PROGRAMMES.ecovacsUk.store,
  [DECEMBER_PROGRAMMES.narwalNl.advertiserId]: DECEMBER_PROGRAMMES.narwalNl.store,
  [DECEMBER_PROGRAMMES.yaleFr.advertiserId]: DECEMBER_PROGRAMMES.yaleFr.store,
  [DECEMBER_PROGRAMMES.yaleUk.advertiserId]: DECEMBER_PROGRAMMES.yaleUk.store,
  [DECEMBER_PROGRAMMES.shellyDe.advertiserId]: DECEMBER_PROGRAMMES.shellyDe.store,
  [DECEMBER_PROGRAMMES.merossUk.advertiserId]: DECEMBER_PROGRAMMES.merossUk.store,
  [DECEMBER_PROGRAMMES.lgIt.advertiserId]: DECEMBER_PROGRAMMES.lgIt.store,
  [DECEMBER_PROGRAMMES.samsungCa.advertiserId]: DECEMBER_PROGRAMMES.samsungCa.store,
  '85161': 'coolblue.nl',
  '85171': 'coolblue.de',
  '85165': 'coolblue.be',
  [SHELLY_UK_PROGRAMME.advertiserId]: SHELLY_UK_PROGRAMME.store,
  [ARLO_UK_PROGRAMME.advertiserId]: ARLO_UK_PROGRAMME.store,
  [ARLO_FR_PROGRAMME.advertiserId]: ARLO_FR_PROGRAMME.store,
  [ICI_PRESENT_PROGRAMME.advertiserId]: ICI_PRESENT_PROGRAMME.store,
  [BRAND_PROGRAMMES.it.advertiserId]: BRAND_PROGRAMMES.it.store,
  [BRAND_PROGRAMMES.fr.advertiserId]: BRAND_PROGRAMMES.fr.store,
  [BRAND_PROGRAMMES.emmaIt.advertiserId]: BRAND_PROGRAMMES.emmaIt.store,
  [BRAND_PROGRAMMES.ecovacsFr.advertiserId]: BRAND_PROGRAMMES.ecovacsFr.store,
}

/** Locales whose pages link to each store. */
export const STORE_LANGS: Readonly<Record<string, readonly Lang[]>> = {
  'coolblue.nl': ['nl'],
  'coolblue.de': ['de'],
  'coolblue.be': ['nl', 'fr'],
  [SHELLY_UK_PROGRAMME.store]: ['en', 'de'],
  [ARLO_UK_PROGRAMME.store]: ['en', 'fr'],
  [ICI_PRESENT_PROGRAMME.store]: ['fr'],
  [BRAND_PROGRAMMES.it.store]: ['it'],
  [BRAND_PROGRAMMES.fr.store]: ['fr'],
  [BRAND_PROGRAMMES.emmaIt.store]: ['it'],
  [BRAND_PROGRAMMES.ecovacsFr.store]: ['de', 'en', 'fr'],
  [DECEMBER_PROGRAMMES.narwalFr.store]: ['fr'],
  [XIAOMI_STORE]: ['nl', 'de', 'it', 'es'],
  [DECEMBER_PROGRAMMES.bissellUk.store]: ['en'],
  [DECEMBER_PROGRAMMES.goveeDe.store]: ['de'],
  [DECEMBER_PROGRAMMES.argendonUs.store]: ['us'],
  [DECEMBER_PROGRAMMES.ankerSolixDe.store]: ['de'],
  [DECEMBER_PROGRAMMES.beatbotFr.store]: ['fr'],
  [DECEMBER_PROGRAMMES.cosoriDe.store]: ['de'],
  [DECEMBER_PROGRAMMES.mibroFr.store]: ['fr'],
  [DECEMBER_PROGRAMMES.levoitDe.store]: ['de'],
  [DECEMBER_PROGRAMMES.narwalNl.store]: ['nl'],
  [DECEMBER_PROGRAMMES.yaleFr.store]: ['fr'],
  [DECEMBER_PROGRAMMES.yaleUk.store]: ['en'],
  [DECEMBER_PROGRAMMES.merossUk.store]: ['en'],
  [DECEMBER_PROGRAMMES.lgIt.store]: ['it'],
  [DECEMBER_PROGRAMMES.samsungCa.store]: ['ca'],
}

export function awinProgrammeForStore(store: string, lang?: string): string | undefined {
  if (store === XIAOMI_STORE) return [
    DECEMBER_PROGRAMMES.xiaomiNl, DECEMBER_PROGRAMMES.xiaomiDe, DECEMBER_PROGRAMMES.xiaomiIt, DECEMBER_PROGRAMMES.xiaomiEs,
  ].find((p) => p.locale === lang)?.advertiserId
  if (store === SHELLY_UK_PROGRAMME.store) {
    if (lang === 'de') return DECEMBER_PROGRAMMES.shellyDe.advertiserId
    return lang === 'en' || !lang ? SHELLY_UK_PROGRAMME.advertiserId : undefined
  }
  if (store === ARLO_UK_PROGRAMME.store) {
    if (lang === 'fr') return ARLO_FR_PROGRAMME.advertiserId
    return lang === 'en' || !lang ? ARLO_UK_PROGRAMME.advertiserId : undefined
  }
  if (store === BRAND_PROGRAMMES.ecovacsFr.store) {
    if (lang === 'de') return BRAND_PROGRAMMES.ecovacsDe.advertiserId
    return lang === 'en' ? BRAND_PROGRAMMES.ecovacsUk.advertiserId : BRAND_PROGRAMMES.ecovacsFr.advertiserId
  }
  return Object.keys(ADVERTISER_STORES).find((id) => ADVERTISER_STORES[id] === store)
}

/** Store hosts of the merchant table. */
export function affiliateMerchantName(store: string) {
  if (store.startsWith('amazon.')) return 'amazon'
  if (store.startsWith('coolblue.')) return 'coolblue'
  return ({
    'ecovacs.com': 'ecovacs', 'fr.eufy.com': 'eufy', 'sharkninja.it': 'sharkninja',
    'emma-materasso.it': 'emma', 'shelly.com': 'shelly', 'arlo.com': 'arlo',
    'levoit.de': 'levoit', 'eu.narwal.com': 'narwal', 'fr.narwal.com': 'narwal',
    'bissell.co.uk': 'bissell', 'eu.govee.com': 'govee', 'argendon.com': 'argendon', 'ankersolix.com': 'anker_solix', 'fr.beatbot.com': 'beatbot', [XIAOMI_STORE]: 'xiaomi',
    'yalehome.fr': 'yale', 'yalehome.co.uk': 'yale',
    'shop.meross.com': 'meross',
    'cosori.de': 'cosori', 'lg.com': 'lg', 'samsung.com': 'samsung', 'mibrofit.com': 'mibro', 'icipresent.com': 'ici_present',
  } as Record<string, string>)[store] ?? store
}

export const MERCHANT_STORES: readonly string[] = Object.keys(STORE_LANGS)

/**
 * A merchant offer as a component renders it: every word already in the
 * page's language, so the browser needs neither the merchant table nor the
 * copy (lib/merchant-offers/view.ts builds it).
 */
export interface CoolblueOffer {
  /** Row of the merchant table ("coolblue-de"), the React key. */
  merchant: string
  /** Store host ("coolblue.be"). */
  store: string
  /** Awin tracked link, checked on the server to carry our publisher ID and the merchant's advertiser ID. */
  url: string
  /** Freshness evidence from the feed, only with confirmed stock and reference. */
  priorityPriceAt?: string
  /** The merchant's own price in euros (click log only; the text is `priceText`). */
  price: number
  /** "€ 139,99", "129,99 €". */
  priceText: string
  /** After the price: "bij Coolblue", "chez Coolblue (Belgique)". */
  atStore: string
  /** Button label, naming the store. */
  button: string
  /** Price date and disclosure ("Prijs op …, prijzen kunnen wijzigen. Home Nura is geen Coolblue…"). */
  note: string
  /** Commission disclosure for cards that display only the merchant button. */
  disclosure: string
  /** Shown to this country's visitors only (lib/merchant-offers/audience.ts). */
  onlyCountry?: string
  /** Hidden for these countries' visitors (space-separated). */
  exceptCountries?: string
}

/** Offers keyed by the model name the page shows; several merchants may have one for a model (table order). */
export type CoolblueOffers = Readonly<Record<string, readonly CoolblueOffer[]>>

function searchParam(url: URL, ...names: string[]): string | null {
  // Ambiguous identifiers may resolve differently at the network.
  const values = names.flatMap((name) => url.searchParams.getAll(name))
  return values.length === 1 ? values[0] : null
}

/** Approved advertiser ID from a Home Nura Awin link. */
export function awinAdvertiserOf(value: string): string | null {
  try {
    const url = new URL(value)
    if (url.protocol !== 'https:' || !AWIN_LINK_HOSTS.includes(url.hostname)) return null
    if (searchParam(url, 'awinaffid', 'a') !== AWIN_PUBLISHER_ID) return null
    const advertiser = searchParam(url, 'awinmid', 'm')
    return advertiser && Object.hasOwn(ADVERTISER_STORES, advertiser) ? advertiser : null
  } catch {
    return null
  }
}

/**
 * True when `url` is an Awin tracked link of Home Nura (https, awin1.com,
 * our publisher ID) to an approved Coolblue advertiser. When provided,
 * `advertiserId` must match. Both feed link shapes are supported: pclick.php
 * (`a`, `m`) and cread.php (`awinaffid`, `awinmid`).
 */
export function isCoolblueAwinLink(value: string, advertiserId?: string): boolean {
  const advertiser = awinAdvertiserOf(value)
  if (advertiser === null) return false
  return ADVERTISER_STORES[advertiser].startsWith('coolblue.') && (advertiserId === undefined || advertiser === advertiserId)
}

/** Store host of an Awin link of ours to a merchant of the table ("coolblue.de"), or null. */
export function merchantStoreOf(value: string): string | null {
  const advertiser = awinAdvertiserOf(value)
  return advertiser === null ? null : ADVERTISER_STORES[advertiser]
}

/** Locales whose pages link to `store` (none for a store outside the table). */
export function langsOfStore(store: string): readonly Lang[] {
  return STORE_LANGS[store] ?? []
}
