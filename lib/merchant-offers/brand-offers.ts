import { AWIN_PUBLISHER_ID, BRAND_PROGRAMMES } from './types'

type BrandLocale = keyof typeof BRAND_PROGRAMMES
type Product = { path: string; names: readonly string[]; variant?: string }

// Exact model names from Home Nura's catalog and editorial picks. Variants
// with different model numbers are kept separate, even when they share a name.
const PRODUCTS: Record<BrandLocale, readonly Product[]> = {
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
    { path: '/friggitrice-ad-aria-ninja-dual-zone-da-76-l/AF300EU.html', names: ['Ninja AF300EU', 'Ninja Dual Zone 7,6 L (AF300EU)'] },
    { path: '/friggitrice-ad-aria-ninja-dual-zone-da-76-l/DZ300EU.html', names: ['Ninja DZ300EU', 'Ninja Dual Zone 7,6 L (DZ300EU)'] },
    { path: '/friggitrice-ad-aria-in-vetro-ninja-crispi-dualzone---blu-cyber/DD102EUBL1.html', names: [
      'Ninja Crispi DualZone (DD102EUBL1)', 'Ninja DD102EUBL1',
    ] },
    { path: '/multicooker-ninja-da-75-l/OP500EU.html', names: ['Ninja Foodi MAX 15-in-1 SmartLid OP500EU – 7,5 L', 'Ninja Foodi MAX 15-en-1 SmartLid OP500EU - 7.5L'] },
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
}

function modelKey(name: string) {
  return name.normalize('NFKC').toLowerCase().replace(/[–—]/g, '-').replace(/\s+/g, ' ').trim()
}

function brandLocale(lang: string): lang is BrandLocale {
  return lang === 'fr' || lang === 'it'
}

export function brandOfferFor(model: string, lang: string, pagePath: string | null, manufacturerUrl?: string) {
  if (!brandLocale(lang) || !pagePath) return null
  const prefix = '/' + lang
  if (pagePath !== prefix && !pagePath.startsWith(prefix + '/')) return null
  const programme = BRAND_PROGRAMMES[lang]
  const modelName = modelKey(model)
  const origin = 'https://' + programme.host
  const product = manufacturerUrl?.startsWith(origin + '/')
    ? PRODUCTS[lang].find(({ path }) => manufacturerUrl === origin + path)
    : PRODUCTS[lang].find(({ names }) => names.some((name) => modelKey(name) === modelName))
  if (!product) return null
  const destination = 'https://' + programme.host + product.path
  const slug = pagePath.split('/').filter(Boolean).slice(1).at(-1) ?? 'accueil'
  const clickref = 'homenura_' + lang + '_' + slug.replace(/[^a-zA-Z0-9_-]/g, '-')
  const query = new URLSearchParams({ awinmid: programme.advertiserId, awinaffid: AWIN_PUBLISHER_ID, clickref, ued: destination })
  return { ...programme, variant: product.variant, url: 'https://www.awin1.com/cread.php?' + query.toString(), destination }
}
