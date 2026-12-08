import 'server-only'

/**
 * Research scope for the 8 December applications. These rows never authorize a link.
 * Retailer profiles describe which local products to look up in the merchant's feed.
 */
export const AWIN_PRODUCT_SCOPES = {
  'hors-catalogue': [],
  'atelier': ['stations-recharge-outdoor', 'barbecues-connectes'],
  'exterieur': ['stations-recharge-outdoor', 'barbecues-connectes'],
  'piscine': ['robots-piscine'],
  'tondeuses': ['tondeuses-robots'],
  'cuisine': ['cuisine-connectee'],
  'electromenager': ['cuisine-connectee', 'entretien-maison', 'confort-air'],
  'multimarque': ['catalogue'],
  'narwal': ['aspirateurs-robots', 'aspirateurs-laveurs'],
  'zwilling': ['blenders', 'balances', 'sous-vide'],
  'joseph-joseph': ['balances', 'thermometres-viande'],
  'dreo': ['chauffages-appoint', 'ventilateurs', 'purificateurs-air', 'humidificateurs'],
  'coway': ['purificateurs-air'],
  'dimplex': ['chauffages-appoint'],
  'meaco': ['deshumidificateurs', 'ventilateurs', 'purificateurs-air'],
  'nutribullet': ['blenders', 'extracteurs-de-jus'],
  'brita': ['cafetieres'],
  'lg': ['frigos-connectes', 'lave-linge-connectes', 'aspirateurs-balais', 'climatiseurs-mobiles'],
  'nespresso': ['cafetieres'],
  'samsung': ['frigos-connectes', 'lave-linge-connectes', 'aspirateurs-balais', 'aspirateurs-robots', 'hubs-domotique'],
  'wmf': ['cafetieres', 'blenders', 'balances', 'robots-multifonctions'],
  'ugreen': ['stations-recharge-outdoor', 'batteries-domestiques'],
  'anker-solix': ['solaire-balcon', 'batteries-domestiques', 'stations-recharge-outdoor'],
  'kenwood': ['robots-multifonctions', 'blenders', 'balances', 'machines-a-pain'],
  'aeg': ['lave-linge-connectes', 'lave-vaisselle-connectes', 'aspirateurs-balais', 'fours-connectes'],
  'electrolux': ['lave-linge-connectes', 'lave-vaisselle-connectes', 'aspirateurs-balais', 'purificateurs-air', 'fours-connectes'],
  'irobot': ['aspirateurs-robots', 'aspirateurs-laveurs'],
  'dyson': ['aspirateurs-balais', 'aspirateurs-laveurs', 'purificateurs-air', 'ventilateurs'],
} as const

export const AWIN_APPLICATIONS_DEC_08 = {
  FR: [
    ['122802', 'Epeda', 'hors-catalogue'],
    ['114674', 'Narwal', 'narwal'],
    ['122798', 'Bultex', 'hors-catalogue'],
    ['123172', 'Beatbot', 'piscine'],
    ['13301', 'Camif', 'hors-catalogue'],
    ['13212', 'Zwilling', 'zwilling'],
    ['19336', 'Emma', 'hors-catalogue'],
    ['32619', 'Joseph Joseph', 'joseph-joseph'],
    ['6901', 'RueDuCommerce', 'multimarque'],
    ['123746', 'Navimow', 'tondeuses'],
    ['28835', 'Vevor', 'atelier'],
    ['26009', 'AliExpress', 'multimarque'],
    ['72227', 'JBL', 'hors-catalogue'],
    ['129491', 'DREO', 'dreo'],
    ['131754', 'Coway', 'coway'],
    ['127985', 'Conrad', 'multimarque'],
  ],
  GB: [
    ['74734', 'Appliances Direct', 'electromenager'],
    ['79336', 'Coway UK', 'coway'],
    ['129493', 'DREO UK', 'dreo'],
    ['130445', 'Dimplex UK', 'dimplex'],
    ['19790', 'Emma UK', 'hors-catalogue'],
    ['30663', 'Joseph Joseph UK', 'joseph-joseph'],
    ['1751', 'Lakeland', 'cuisine'],
    ['34687', 'Zwilling UK', 'zwilling'],
    ['6878', 'Simba', 'hors-catalogue'],
    ['31711', 'Meaco UK', 'meaco'],
    ['57165', 'Nutribullet', 'nutribullet'],
    ['1528', 'Robert Dyas', 'multimarque'],
    ['26895', 'Decathlon UK', 'exterieur'],
  ],
  DE: [
    ['11731', 'Alternate', 'multimarque'],
    ['121694', 'BRITA', 'brita'],
    ['79332', 'Coway', 'coway'],
    ['117193', 'DREO', 'dreo'],
    ['131906', 'Dimplex', 'dimplex'],
    ['20612', 'Emma', 'hors-catalogue'],
    ['63126', 'LG', 'lg'],
    ['45487', 'Meaco', 'meaco'],
    ['80048', 'Narwal', 'narwal'],
    ['13633', 'Nespresso', 'nespresso'],
    ['14815', 'Samsung', 'samsung'],
    ['11792', 'Tchibo', 'multimarque'],
    ['42784', 'WMF', 'wmf'],
    ['14525', 'Zwilling', 'zwilling'],
    ['11657', 'cyberport', 'multimarque'],
    ['11348', 'notebooksbilliger', 'multimarque'],
    ['128039', 'UGREEN', 'ugreen'],
    ['32623', 'Anker Solix', 'anker-solix'],
  ],
  NL: [
    ['79334', 'Coway', 'coway'],
    ['23652', 'Emma', 'hors-catalogue'],
    ['22921', 'Kenwood', 'kenwood'],
    ['104943', 'LG', 'lg'],
    ['131578', 'Narwal EU', 'narwal'],
    ['21527', 'Nespresso', 'nespresso'],
    ['8330', 'Samsung', 'samsung'],
    ['127655', 'WMF', 'wmf'],
    ['26720', 'AEG', 'aeg'],
  ],
  IT: [
    ['21198', 'Emma', 'hors-catalogue'],
    ['116027', 'LG', 'lg'],
    ['82873', 'Narwal', 'narwal'],
    ['24941', 'Nespresso', 'nespresso'],
    ['55835', 'Samsung', 'samsung'],
    ['76422', 'AEG', 'aeg'],
    ['76426', 'Electrolux', 'electrolux'],
    ['22788', 'Zwilling', 'zwilling'],
    ['21287', 'iRobot', 'irobot'],
    ['9322', 'alternate', 'multimarque'],
  ],
  ES: [
    ['129489', 'DREO', 'dreo'],
    ['21197', 'Emma', 'hors-catalogue'],
    ['31267', 'LG', 'lg'],
    ['21707', 'Samsung', 'samsung'],
    ['13077', 'Zwilling', 'zwilling'],
    ['9294', 'alternate', 'multimarque'],
  ],
  PL: [
    ['31651', 'LG', 'lg'],
    ['21709', 'Samsung', 'samsung'],
  ],
  SE: [
    ['25183', 'Dyson', 'dyson'],
    ['106119', 'LG', 'lg'],
    ['21710', 'Samsung', 'samsung'],
    ['27381', 'Zwilling', 'zwilling'],
  ],
  US: [
    ['84173', 'DREO', 'dreo'],
    ['34515', 'Electrolux', 'electrolux'],
    ['30659', 'Joseph Joseph US', 'joseph-joseph'],
    ['78290', 'Narwal', 'narwal'],
  ],
  CA: [
    ['18530', 'Samsung', 'samsung'],
  ],
} as const satisfies Record<string, readonly (readonly [string, string, keyof typeof AWIN_PRODUCT_SCOPES])[]>

export const AWIN_MARKET_LANGUAGES = {
  FR: 'fr', GB: 'en', DE: 'de', NL: 'nl', IT: 'it',
  ES: 'es', PL: 'pl', SE: 'sv', US: 'us', CA: 'ca',
} as const

interface ProductIdentity {
  brand: string
  gtin?: string
  mpn?: string
}

const normalize = (value: string | undefined) => value?.normalize('NFKC').trim().toUpperCase() ?? ''

function gtin(value: string | undefined) {
  const digits = value?.trim() ?? ''
  if (!/^\d{8}$|^\d{12,14}$/.test(digits)) return ''
  const sum = [...digits].reverse().reduce((acc, digit, index) => acc + Number(digit) * (index % 2 ? 3 : 1), 0)
  return sum % 10 === 0 && !/^0+$/.test(digits) ? digits.padStart(14, '0') : ''
}

/** Product identity check for reconciliation against a feed from the programme's own market. */
export function sameAwinProduct(product: ProductIdentity, row: ProductIdentity): boolean {
  const brand = normalize(product.brand)
  if (!brand || brand !== normalize(row.brand)) return false
  const leftGtin = gtin(product.gtin)
  const rightGtin = gtin(row.gtin)
  const leftMpn = normalize(product.mpn)
  const rightMpn = normalize(row.mpn)
  if ((product.gtin && !leftGtin) || (row.gtin && !rightGtin)) return false
  if (leftGtin && rightGtin && leftGtin !== rightGtin) return false
  if (leftMpn && rightMpn && leftMpn !== rightMpn) return false
  return Boolean((leftGtin && leftGtin === rightGtin) || (leftMpn && leftMpn === rightMpn))
}
