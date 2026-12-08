export const SHELLY_UK_PROGRAMME = { advertiserId: '121796', store: 'shelly.com' } as const
export const SHELLY_UK_IMAGE_SOURCES = [
  'https://www.shelly.com/cdn/shop/files/',
  'https://cdn.shopify.com/s/files/1/0871/9967/8813/files/',
] as const

const products = {
  plug: ['Shelly Plus Plug UK', 'shelly-plus-plug-uk', '3800235265581', false],
  meter: ['Shelly EM Gen3 (50 A clamp)', 'shelly-em-gen3', '3800235261873', true],
  proMeter: ['Shelly Pro 3EM 120A v2', 'shelly-pro-3em-v2', '3800238073862', true],
  switch: ['Shelly 1PM Gen4', 'shelly-1pm-gen4', '3800238070717', true],
  relay: ['Shelly 1 Gen4', 'shelly-1-gen4', '3800238070687', true],
  dimmer: ['Shelly Dimmer Gen3', 'shelly-dimmer-gen3', '3800238070526', true],
  shutter: ['Shelly 2PM Gen4', 'shelly-2pm-gen4', '3800238070748', true],
  flood: ['Shelly Flood Gen4', 'shelly-flood-gen4', '3800238071714', false],
  motion: ['Shelly BLU Motion', 'shelly-blu-motion', '3800235266700', false],
  gateway: ['Shelly BLU Gateway Gen3', 'shelly-blu-gateway-gen3', '3800235261934', false],
} as const

const productsByPage = {
  '/blog/comparatif-smart-plugs-mesure-energie': ['plug'],
  '/blog/compteur-energie-connecte-comparatif': ['proMeter', 'meter'],
  '/blog/interrupteur-connecte-comparatif': ['switch'],
  '/blog/box-domotique-hub-comparatif': ['gateway'],
  '/blog/guide-domotique-economie-energie-2026': ['plug', 'proMeter'],
  '/blog/detection-fuite-eau-connectee': ['flood'],
  '/blog/eclairage-connecte-comparatif': ['dimmer'],
  '/blog/volets-roulants-connectes-guide': ['shutter'],
  '/blog/motorisation-portail-garage-connecte': ['relay'],
  '/blog/batterie-domestique-stockage-solaire': ['proMeter'],
  '/blog/detecteur-mouvement-connecte-comparatif': ['motion'],
  '/cuisine-connectee/prises-connectees': ['plug'],
  '/energie-domotique/compteurs-energie': ['proMeter', 'meter'],
  '/energie-domotique/interrupteurs': ['switch'],
  '/energie-domotique/eclairage-connecte': ['dimmer'],
  '/energie-domotique/volets-stores': ['shutter'],
  '/energie-domotique/detecteurs-fuite-eau': ['flood'],
  '/securite-maison/detecteurs-mouvement': ['motion'],
} as const satisfies Record<string, readonly (keyof typeof products)[]>

function model([name, handle, ean, fixedWiring]: (typeof products)[keyof typeof products]) {
  const productPath = '/products/' + handle
  return { name, ean, productPath, destination: 'https://www.shelly.com' + productPath + '?country=GB', fixedWiring }
}

export const SHELLY_UK_MODELS = Object.values(products).map(model)
export const SHELLY_UK_PAGES = Object.keys(productsByPage)

export function shellyUkProductsFor(path: string) {
  return Object.hasOwn(productsByPage, path)
    ? productsByPage[path as keyof typeof productsByPage].map((id) => model(products[id]))
    : []
}
