const XIAOMI = { store: 'mi.com', host: 'www.mi.com', brand: 'Xiaomi', currency: 'EUR',
  feedOnly: true, secondaryOnly: true, imageSources: [] } as const

export const DECEMBER_PROGRAMMES = {
  bissellUk: { locale: 'en', advertiserId: '110966', store: 'bissell.co.uk', host: 'www.bissell.co.uk',
    brand: 'BISSELL', country: 'GB', currency: 'GBP', imageSources: [] },
  goveeDe: { locale: 'de', advertiserId: '67898', store: 'eu.govee.com', host: 'eu.govee.com', brand: 'Govee',
    country: 'DE', currency: 'EUR', imageSources: [] },
  argendonUs: { locale: 'us', advertiserId: '126513', store: 'argendon.com', host: 'www.argendon.com', brand: 'Argendon',
    country: null, currency: 'USD', feedLanguage: 'en', feedOnly: true, imageSources: [] },
  ankerSolixDe: { locale: 'de', advertiserId: '32623', store: 'ankersolix.com', host: 'www.ankersolix.com',
    brand: 'Anker SOLIX', country: 'DE', currency: 'EUR', imageSources: [] },
  xiaomiNl: { ...XIAOMI, locale: 'nl', advertiserId: '23678', country: 'NL' },
  xiaomiDe: { ...XIAOMI, locale: 'de', advertiserId: '23675', country: 'DE' },
  xiaomiIt: { ...XIAOMI, locale: 'it', advertiserId: '23676', country: 'IT' },
  xiaomiEs: { ...XIAOMI, locale: 'es', advertiserId: '23677', country: 'ES' },
  vevorFr: { locale: 'fr', advertiserId: '28835', store: 'vevor.fr', host: 'www.vevor.fr', brand: 'VEVOR',
    country: null, currency: 'EUR', imageSources: [] },
  beatbotFr: { locale: 'fr', advertiserId: '123172', store: 'fr.beatbot.com', host: 'fr.beatbot.com', brand: 'Beatbot',
    country: 'FR', currency: 'EUR', feedOnly: true, imageSources: [] },
  narwalFr: { locale: 'fr', advertiserId: '114674', store: 'fr.narwal.com', host: 'fr.narwal.com', brand: 'Narwal', country: null, currency: 'EUR',
    imageSources: ['https://fr.narwal.com/cdn/shop/files/'] },
  cosoriDe: { locale: 'de', advertiserId: '112896', feedId: 'F1365', store: 'cosori.de', host: 'cosori.de', brand: 'COSORI', country: null, currency: 'EUR',
    imageSources: ['https://cosori.de/cdn/shop/files/', 'https://cdn.shopify.com/s/files/1/0622/3121/6321/files/'] },
  ecovacsDe: { locale: 'de', advertiserId: '30763', store: 'ecovacs.com', host: 'www.ecovacs.com', brand: 'ECOVACS', country: null, currency: 'EUR',
    imageSources: ['https://site-static.ecovacs.com/upload/', 'https://site-static.ecovacs.com/cdn/'] },
  mibroFr: { locale: 'fr', advertiserId: '131783', feedId: '119094', store: 'mibrofit.com', host: 'www.mibrofit.com', brand: 'Mibro', country: null, currency: 'EUR',
    imageSources: ['https://www.mibrofit.com/cdn/shop/files/'] },
  iciFr: { locale: 'fr', advertiserId: '15685', feedId: 'F5136', store: 'icipresent.com', host: 'www.icipresent.com', brand: 'Ici Présent', country: null, currency: 'EUR',
    imageSources: ['https://www.icipresent.com/cdn/shop/files/', 'https://cdn.shopify.com/s/files/1/0016/7179/0653/'] },
  levoitDe: { locale: 'de', advertiserId: '112902', store: 'levoit.de', host: 'levoit.de', brand: 'Levoit', country: null, currency: 'EUR',
    imageSources: ['https://levoit.de/cdn/shop/files/', 'https://cdn.shopify.com/s/files/1/0840/9373/1138/files/'] },
  ecovacsUk: { locale: 'en', advertiserId: '30761', store: 'ecovacs.com', host: 'www.ecovacs.com', brand: 'ECOVACS', country: 'GB', currency: 'GBP',
    imageSources: ['https://site-static.ecovacs.com/upload/', 'https://site-static.ecovacs.com/cdn/'] },
  narwalNl: { locale: 'nl', advertiserId: '131578', store: 'eu.narwal.com', host: 'eu.narwal.com', brand: 'Narwal', country: null, currency: 'EUR',
    imageSources: ['https://eu.narwal.com/cdn/shop/files/'] },
  yaleFr: { locale: 'fr', advertiserId: '128137', store: 'yalehome.fr', host: 'yalehome.fr', brand: 'Yale', country: 'FR', currency: 'EUR', imageSources: [] },
  shellyDe: { locale: 'de', advertiserId: '121792', store: 'shelly.com', host: 'www.shelly.com', brand: 'Shelly', country: 'DE',
    currency: 'EUR', feedOnly: true, imageSources: ['https://www.shelly.com/cdn/shop/files/'] },
  samsungCa: { locale: 'ca', advertiserId: '18530', store: 'samsung.com', host: 'www.samsung.com', brand: 'Samsung', country: 'CA',
    currency: 'CAD', feedLanguage: 'en', feedOnly: true, imageSources: ['https://images.samsung.com/'] },
  yaleUk: { locale: 'en', advertiserId: '19571', store: 'yalehome.co.uk', host: 'yalehome.co.uk', brand: 'Yale', country: 'GB', currency: 'GBP', imageSources: [] },
} as const

type Product = { path: string; names: readonly string[]; variantId?: string; query?: string; ean?: string; mpn?: string; feedVariant?: string; titlePattern?: RegExp }

export const BEATBOT_FR_PAGES = [
  '/fr/outdoor-connecte/robots-piscine', '/fr/blog/robot-piscine-comparatif', '/fr/blog/piscine-connectee-guide',
] as const

function xiaomiProducts(locale: 'nl' | 'de' | 'it' | 'es'): readonly Product[] {
  return [
    { path: '/' + locale + '/product/xiaomi-robot-vacuum-e5/', names: ['Xiaomi Robot Vacuum E5'],
      titlePattern: /\b(?:robot vacuum e5|robotstofzuiger e5|saugroboter e5|robot aspirapolvere e5|robot aspirador e5)\b/i },
    { path: '/' + locale + '/product/xiaomi-smart-air-purifier-4/', names: ['Xiaomi Smart Air Purifier 4'],
      titlePattern: /\bsmart air purifier 4(?!\s*(?:lite|pro|compact|filter))\b/i },
    { path: '/' + locale + '/product/xiaomi-smart-air-purifier-4-lite/', names: ['Xiaomi Smart Air Purifier 4 Lite'],
      titlePattern: /\bsmart air purifier 4 lite\b/i },
    ...(locale === 'nl' || locale === 'it' ? [{ path: '/' + locale + '/mi-home-security-camera-360-1080P/',
      names: ['Xiaomi Mi 360° Camera (1080p)'], titlePattern: /\b360[°\s]+.*\b1080p\b/i }] : []),
  ]
}

export const DECEMBER_PRODUCTS = {
  bissellUk: [
    { path: '/products/powerfresh-slimsteam', names: ['Bissell PowerFresh Slim Steam'], mpn: '2234E', ean: '11120242324' },
    { path: '/products/spotclean-hydrosteam-3689e', names: ['BISSELL SpotClean HydroSteam 3689E'], mpn: '3689E', ean: '11120271850' },
  ],
  goveeDe: [
    { path: '/de-de/products/govee-rgbic-wi-fi-bluetooth-led-strip-lights-with-protective-coating',
      names: ['Govee RGBIC LED Strip H619A'], mpn: 'H619A3D1', variantId: '42304377946296' },
  ],
  argendonUs: [
    { path: '/products/crawl-space-dehumidifier-shield-35p', names: ['Argendon Shield 35P'],
      variantId: '45743354642729', feedVariant: '45743354642729',
      titlePattern: /\bshield\s+35p\b/i },
  ],
  ankerSolixDe: [
    { path: '/de/products/c1000-gen2', names: ['Anker SOLIX C1000 Gen 2'], variantId: '62459674984797', mpn: 'A17633A1' },
    { path: '/de/products/a17c5', names: ['Anker SOLIX Solarbank 3 E2700 Pro'], variantId: '62616631574877', query: '?o_c=de&s_main=A17C53Z1-20&varId=62616631574877&o_tab=1', mpn: 'A17C53Z1-20' },
  ],
  xiaomiNl: xiaomiProducts('nl'),
  xiaomiDe: xiaomiProducts('de'),
  xiaomiIt: xiaomiProducts('it'),
  xiaomiEs: xiaomiProducts('es'),
  vevorFr: [
    { path: '/station-meteo-c_12074/vevor-station-meteo-sans-fil-wifi-7-en-1-station-meteo-solaire-interieur-exterieur-avec-ecran-tft-177-8-mm-capteur-temperature-humidite-precipitations-vitesse-et-direction-vent-ensoleillement-p_010330118061',
      names: ['VEVOR YT60311'], mpn: 'TYNQXZWIFI75YOYUJ001V2' },
    { path: '/station-meteo-c_12074/vevor-station-meteo-sans-fil-wifi-7-en-1-station-meteo-solaire-interieur-exterieur-avec-app-ecran-va-190-5-mm-capteur-thermometre-de-piscine-humidite-precipitations-vitesse-et-direction-vent-p_010276227240',
      names: ['VEVOR YT60307'], mpn: 'TYNQXZWIFI75Q7O2N001V2' },
    { path: '/station-meteo-c_12074/vevor-station-meteo-wifi-7-en-1-station-meteo-sans-fil-interieur-exterieur-solaire-grand-ecran-couleur-7-5-po-station-meteo-numerique-capteur-pour-temperature-humidite-vitesse-direction-de-vent-pluie-p_010713421113',
      names: ['VEVOR YT60234'], mpn: 'TYNQ75VAWIFI7T9PDV2' },
  ],
  beatbotFr: [
    { path: '/products/aquasense-2-pro', names: ['Beatbot AquaSense 2 Pro'], mpn: 'PRCFDS02-EU-G', feedVariant: '46113663058145' },
  ],
  narwalFr: [
    { path: '/products/narwal-freo-z-ultra-aspirateur', names: ['Narwal Freo Z Ultra'], variantId: '50528879935793', ean: '6972075734590' },
    { path: '/products/narwal-freo-z10-ultra-aspirateur-robot-laveur', names: ['Narwal Freo Z10 Ultra'], variantId: '51248857121073', ean: '6972075735092' },
    { path: '/products/narwal-flow-2-aspirateur-robot-laveur', names: ['Narwal Flow 2'], variantId: '55577178734897', ean: '6972075733470' },
    { path: '/products/narwal-flow-aspirateur-robot-laveur', names: ['Narwal Flow'], variantId: '51730469355825', ean: '6972075736235' },
    { path: '/products/narwal-freo-20', names: ['Narwal Freo 20'], variantId: '56059722367281', ean: '6972075737713' },
    { path: '/products/narwal-freo-20-edge', names: ['Narwal Freo 20 Edge'], variantId: '56064641138993', ean: '6972075736587' },
  ],
  cosoriDe: [
    { path: '/products/cosori-2-liter-heissluftfritteuse', names: ['COSORI Mini 2 L'], variantId: '47489903133019', ean: '810123674725' },
    { path: '/products/cosori-dual-blaze-64-liter-smart-heissluftfrutteuse', names: ['Cosori Dual Blaze Smart Air Fryer - 6.4L', 'Cosori Dual Blaze 6,4 L'], variantId: '49593251070299', ean: '810123676163' },
    { path: '/products/cosori-turboblaze-6-liter-heissluftfritteuse', names: ['COSORI TurboBlaze 6 L (dunkelgrau)'], variantId: '50085922406747', ean: '810123674831' },
    { path: '/products/cosori-dual-blaze-twinfry-10-litre-heissluftfritteuse', names: ['COSORI Dual Blaze TwinFry 10 L (weiß)'], variantId: '50923782078811', ean: '810123678440' },
  ],
  ecovacsDe: [
    { path: '/de/shop/deebot-robotic-vacuum-cleaner/deebot-x8-pro-omni', names: ['Ecovacs Deebot X8 Pro Omni', 'Deebot X8 Pro Omni'] },
    { path: '/de/shop/deebot-robotic-vacuum-cleaner/deebot-t90-pro-omni', names: ['Ecovacs Deebot T90 Pro Omni', 'Deebot T90 Pro Omni'] },
  ],
  mibroFr: [
    { path: '/products/mibro-gs-active2', names: ['Mibro GS Active2 gris foncé'], variantId: '43941310136500', ean: '6976367680954' },
    { path: '/products/fit', names: ['Mibro FIT argent'], variantId: '44108565938356', ean: '6976367682248' },
  ],
  iciFr: [
    { path: '/products/coffret-cadeau-decouverte-artisanat', names: ['Coffret Découverte Ici Présent (e-coffret, un cadeau)'], variantId: '41073977327771' },
    { path: '/products/calendrier-de-lapres-the', names: ['Calendrier de l’Après Thé Bien Être 2026'], variantId: '47104120848715' },
  ],
  levoitDe: [
    { path: '/products/levoit-core-300s-luftreiniger', names: ['Levoit Core 300S'] },
    { path: '/products/levoit-core-400s-luftreiniger', names: ['Levoit Core 400S'] },
    { path: '/products/levoit-core-600s-luftreiniger', names: ['Levoit Core 600S'] },
    { path: '/products/levoit-core-mini-luftreiniger', names: ['Levoit Core Mini'] },
    { path: '/products/levoit-vital-100s-luftreiniger', names: ['Levoit Vital 100S'] },
    { path: '/products/levoit-dual-200s-luftbefeuchter', names: ['Levoit Dual 200S'] },
    { path: '/products/levoit-classic-300s-luftbefeuchter', names: ['Levoit Classic 300S'] },
    { path: '/products/levoit-oasismist-1000s-luftbefeuchter', names: ['Levoit OasisMist 1000S'] },
    { path: '/products/levoit-lv600s-luftbefeuchter', names: ['Levoit LV600S'] },
  ],
  ecovacsUk: [
    { path: '/uk/shop/deebot-robotic-vacuum-cleaner/deebot-x8-pro-omni', names: ['Ecovacs Deebot X8 Pro Omni', 'Deebot X8 Pro Omni'] },
    { path: '/uk/shop/deebot-robotic-vacuum-cleaner/deebot-t50-pro-omni', names: ['Ecovacs Deebot T50 Pro Omni', 'Deebot T50 Pro Omni'] },
    { path: '/uk/shop/deebot-robotic-vacuum-cleaner/deebot-t90-pro-omni', names: ['Ecovacs Deebot T90 Pro Omni', 'Deebot T90 Pro Omni'] },
  ],
  narwalNl: [
    { path: '/nl/products/flow-2-robot-vacuum-and-mop', names: ['Narwal Flow 2'] },
  ],
  yaleFr: [
    { path: '/serrure-connectee-linus-l2', names: ['Yale Linus Smart Lock L2'] },
    { path: '/coffre-fort-connecte', names: ['Yale Smart Safe YSS/250/EB1'] },
  ],
  shellyDe: [
    { path: '/de/products/shelly-plug-s-gen3', names: ['Shelly Plug S Gen3', 'Shelly Plug S MTR Gen3 White'], ean: '3800235261842', feedVariant: '56273482416477' },
    { path: '/de/products/shelly-1-gen4', names: ['Shelly 1 Gen4'], ean: '3800238070687', feedVariant: '55085337706845' },
    { path: '/de/products/shelly-1pm-gen4', names: ['Shelly 1PM Gen4'], ean: '3800238070717', feedVariant: '55579571716445' },
    { path: '/de/products/shelly-2pm-gen4', names: ['Shelly 2PM Gen4'], ean: '3800238070748', feedVariant: '57301971173725' },
    { path: '/de/products/shelly-em-gen3', names: ['Shelly EM Gen3', 'Shelly EM Gen3 (50 A clamp)'], ean: '3800235261873', feedVariant: '56273483202909' },
  ],
  samsungCa: [
    { path: '/ca/vacuum-cleaners/stick/vc9700cl-stick-vacuum-jet-ai-ultra-400w-black-vs90f40dmk-aa/',
      names: ['Samsung Bespoke AI Jet Ultra Cordless Stick Vacuum (VS90F40DMK)', 'Samsung VS90F40DMK/AA'], mpn: 'VS90F40DMK/AA' },
  ],
  yaleUk: [
    { path: '/linus-smart-lock-l2-uk', names: ['Yale Linus Smart Lock L2'] },
    { path: '/smart-safe-medium', names: ['Yale Smart Safe YSS/250/EB1'] },
  ],
} as const satisfies Record<keyof typeof DECEMBER_PROGRAMMES, readonly Product[]>

export function decemberProductPath(product: Product) {
  return product.path + (product.query ?? (product.variantId ? '?variant=' + product.variantId : ''))
}

export const FRENCH_CHRISTMAS_PROGRAMMES = ['131783', '15685'] as const
export const FRENCH_CHRISTMAS_OFFER_PAGES = ['/fr/christmas-gifts', '/fr/christmas-gifts/parents'] as const

export function decemberProgramme(advertiser: string) {
  return Object.values(DECEMBER_PROGRAMMES).find(({ advertiserId }) => advertiser === advertiserId)
}
