export const DECEMBER_PROGRAMMES = {
  levoitDe: { locale: 'de', advertiserId: '112902', store: 'levoit.de', host: 'levoit.de', brand: 'Levoit', country: null, currency: 'EUR',
    imageSources: ['https://levoit.de/cdn/shop/files/', 'https://cdn.shopify.com/s/files/1/0840/9373/1138/files/'] },
  ecovacsUk: { locale: 'en', advertiserId: '30761', store: 'ecovacs.com', host: 'www.ecovacs.com', brand: 'ECOVACS', country: 'GB', currency: 'GBP',
    imageSources: ['https://site-static.ecovacs.com/upload/', 'https://site-static.ecovacs.com/cdn/'] },
  narwalNl: { locale: 'nl', advertiserId: '131578', store: 'eu.narwal.com', host: 'eu.narwal.com', brand: 'Narwal', country: null, currency: 'EUR',
    imageSources: ['https://eu.narwal.com/cdn/shop/files/'] },
} as const

export const DECEMBER_PRODUCTS = {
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
} as const

export function decemberProgramme(advertiser: string) {
  return Object.values(DECEMBER_PROGRAMMES).find(({ advertiserId }) => advertiser === advertiserId)
}
