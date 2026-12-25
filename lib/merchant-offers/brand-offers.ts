import type { Lang } from '@/lib/i18n'
import { awinDeepLinkFor } from './awin-deep-link'
import { DECEMBER_PRODUCTS, decemberProductPath, decemberProgramme } from './december-programmes'
import { ARLO_FR_MODELS } from './arlo-fr'
import { EMMA_MATTRESSES } from './emma-it'
import { BRAND_PROGRAMMES } from './types'

type BrandProgramme = keyof typeof BRAND_PROGRAMMES
type Product = { path: string; names: readonly string[]; variant?: string; variantId?: string; mpn?: string; ean?: string }

const BRAND_LABELS: Record<Lang, { button: (brand: string) => string; note: string }> = {
  fr: { button: (brand) => `Voir chez ${brand}`, note: 'Lien rémunéré' },
  it: { button: (brand) => `Vedi su ${brand}`, note: 'Link remunerato' },
  de: { button: (brand) => `Bei ${brand} ansehen`, note: 'Vergüteter Link' },
  es: { button: (brand) => `Ver en ${brand}`, note: 'Enlace remunerado' },
  nl: { button: (brand) => `Bekijk bij ${brand}`, note: 'Betaalde link' },
  pl: { button: (brand) => `Zobacz w sklepie ${brand}`, note: 'Link afiliacyjny' },
  sv: { button: (brand) => `Visa hos ${brand}`, note: 'Annonslänk' },
  en: { button: (brand) => `View at ${brand}`, note: 'Paid link' },
  us: { button: (brand) => `View at ${brand}`, note: 'Paid link' },
  ca: { button: (brand) => `View at ${brand}`, note: 'Paid link' },
}

// Exact model names from Home Nura's catalog and editorial picks. Variants
// with different model numbers are kept separate, even when they share a name.
const PRODUCTS: Record<BrandProgramme, readonly Product[]> = {
  ...DECEMBER_PRODUCTS,
  it: [
    { path: '/friggitrice-ad-aria-ninja-flexdrawer-da-104-l/AF500EU.html', names: [
      'Ninja Foodi FlexDrawer 10.4L Double Zone', 'Ninja Foodi FlexDrawer 10,4 L Dual Zone',
      'Ninja FlexDrawer 10,4 L (AF500EU)', 'Ninja Foodi FlexDrawer 10.4L Dual Zone', 'Ninja AF500EU',
    ] },
    { path: '/friggitrice-ad-aria-verticale-ninja-double-stack-xl-da-95-l/SL400EU.html', names: [
      'Ninja Foodi MAX Double Stack XL Air Fryer - 9.5L', 'Ninja Foodi MAX Double Stack XL, friggitrice ad aria - 9,5 L',
      'Ninja Double Stack XL (SL400EU)', 'Ninja SL400EU',
    ] },
    { path: '/friggitrice-ad-aria-verticale-ninja-double-stack-xl-da-95-l-con-termometro---grigio/SL451EU.html', names: [
      'Ninja Double Stack XL 9,5 L con sonda (SL451EU)', 'Ninja SL451EU',
    ] },
    { path: '/friggitrice-ad-aria-ninja-max-pro-da-62-l/AF180EU.html', names: [
      'Ninja MAX PRO 6,2 L (AF180EU / AF180EUCP)', 'Ninja AF180EU',
    ], variant: 'AF180EU' },
    { path: '/friggitrice-ad-aria-ninja-dual-zone-max-da-95-l-nero/AF400EU.html', names: ['Ninja AF400EU', 'Ninja Dual Zone MAX 9,5 L (AF400EU)'] },
    { path: '/friggitrice-ad-aria-ninja-dual-zone-da-76-l/DZ300EU.html', names: ['Ninja DZ300EU', 'Ninja Dual Zone 7,6 L (DZ300EU)'] },
    { path: '/friggitrice-ad-aria-in-vetro-ninja-crispi-dualzone---blu-cyber/DD102EUBL1.html', names: [
      'Ninja Crispi DualZone (DD102EUBL1)', 'Ninja DD102EUBL1',
    ] },
    { path: '/multicooker-ninja-da-75-l/OP500EU.html', names: ['Ninja OP500EU', 'Ninja Foodi MAX OP500EU'] },
    { path: '/multicooker-ninja-smartlid-da-75-l/OL750EU.html', names: ['Ninja Foodi MAX SmartLid OL750EU'] },
    { path: '/barbecue-elettrico-e-affumicatore-ninja-woodfire-pro-connect-xl/OG901EU.html', names: ['Ninja Woodfire Pro Connect XL'] },
  ],
  fr: [
    { path: '/products/t2292311', names: ['eufy Auto-Empty C10', 'eufy C10 avec station'] },
    { path: '/products/t2351g11', names: ['eufy X10 Pro Omni', 'eufy Clean X10 Pro Omni'] },
    { path: '/products/t8410', names: ['Eufy Indoor Cam E220'] },
    { path: '/products/t8214311', names: ['Eufy Video Doorbell E340', 'Sonnette vidéo eufy E340'] },
    { path: '/products/t80303d1', names: ['eufy HomeBase S380'] },
    { path: '/products/t81a0311', names: ['eufy Solar Wall Light Cam S120'] },
    { path: '/products/t81703w1', names: ['eufy SoloCam S340'] },
    { path: '/products/t88923w1', names: ['eufyCam S3 Pro'], variant: 'kit de 2 caméras avec HomeBase' },
  ],
  arloFr: ARLO_FR_MODELS.map(({ name, path }) => ({ path, names: [name] })),
  emmaIt: EMMA_MATTRESSES.map(({ name, path }) => ({ path, names: [name] })),
  // Official French product pages checked on 8 December 2026.
  ecovacsFr: [
    { path: '/fr/shop/deebot-robotic-vacuum-cleaner/deebot-x8-pro-omni', names: ['Ecovacs Deebot X8 Pro Omni', 'Ecovacs X8 Pro Omni', 'Deebot X8 Pro Omni'] },
    { path: '/fr/shop/deebot-robotic-vacuum-cleaner/deebot-t50-omni', names: ['Ecovacs Deebot T50 Omni', 'Deebot T50 Omni'] },
    { path: '/fr/shop/deebot-robotic-vacuum-cleaner/deebot-t30-pro-omni-silver', names: ['Ecovacs Deebot T30 Pro Omni', 'Deebot T30 Pro Omni', 'Ecovacs Deebot T30 Pro'], variant: 'argenté' },
    { path: '/fr/shop/deebot-robotic-vacuum-cleaner/deebot-t90-pro-omni', names: ['Ecovacs Deebot T90 Pro Omni', 'Deebot T90 Pro Omni'] },
    { path: '/fr/shop/winbot-window-cleaning-robot/winbot-w1-pro', names: ['Ecovacs Winbot W1 Pro', 'Winbot W1 Pro'] },
    { path: '/fr/shop/winbot-window-cleaning-robot/winbot-w2-omni', names: ['Ecovacs Winbot W2 Omni', 'Winbot W2 Omni'] },
    { path: '/fr/shop/winbot-window-cleaning-robot/winbot-w2s-omni', names: ['Ecovacs Winbot W2S Omni', 'Winbot W2S Omni'] },
    { path: '/fr/shop/winbot-window-cleaning-robot/winbot-mini', names: ['Ecovacs Winbot Mini', 'Winbot Mini'] },
    { path: '/fr/shop/goat-robotic-lawn-mower/goat-a1600-rtk', names: ['Ecovacs GOAT A1600 RTK', 'GOAT A1600 RTK'] },
    { path: '/fr/shop/goat-robotic-lawn-mower/goat-o600-rtk', names: ['Ecovacs GOAT O600 RTK', 'GOAT O600 RTK'] },
  ],
}

export function brandProductPaths(advertiser: string) {
  const key = (Object.keys(BRAND_PROGRAMMES) as BrandProgramme[]).find((key) => BRAND_PROGRAMMES[key].advertiserId === advertiser)
  return key ? { programme: BRAND_PROGRAMMES[key], paths: PRODUCTS[key].map(({ path }) => path) } : null
}

export const ECOVACS_PRODUCT_PATHS = PRODUCTS.ecovacsFr.map(({ path }) => path)

function modelKey(name: string) {
  return name.normalize('NFKC').toLowerCase().replace(/[–—]/g, '-').replace(/\s+/g, ' ').trim()
}

export function brandOfferFor(model: string, lang: string, pagePath: string | null, manufacturerUrl?: string, placement = 'brand_offer', ecovacsOnly = false) {
  if (!pagePath) return null
  const modelName = modelKey(model)
  for (const key of Object.keys(BRAND_PROGRAMMES) as BrandProgramme[]) {
    const programme = BRAND_PROGRAMMES[key]
    if (programme.locale !== lang || (ecovacsOnly && key !== 'ecovacsFr')) continue
    const origin = 'https://' + programme.host
    const product = !decemberProgramme(programme.advertiserId) && key !== 'ecovacsFr' && manufacturerUrl?.startsWith(origin + '/')
      ? PRODUCTS[key].find(({ path }) => manufacturerUrl === origin + path)
      : PRODUCTS[key].find(({ names }) => names.some((name) => modelKey(name) === modelName))
    if (!product) continue
    const destination = origin + decemberProductPath(product)
    const url = awinDeepLinkFor(programme.advertiserId, lang, pagePath, placement, new URL(destination))
    if (!url) return null
    const { button, note } = BRAND_LABELS[lang]
    const market = decemberProgramme(programme.advertiserId)
    return { ...programme, country: market?.country, feedOnly: Boolean(market && 'feedOnly' in market && market.feedOnly),
      secondaryOnly: (programme.store === 'mi.com' && !product.mpn && !product.ean) ||
        Boolean(market && 'secondaryOnly' in market && market.secondaryOnly),
      button: button(programme.brand), note, variant: product.variant, url, destination }
  }
  return null
}
