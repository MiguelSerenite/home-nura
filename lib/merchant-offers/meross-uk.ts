// Meross Official Store, 25 Dec 2026. The plug is sold as one manufacturer two-pack.
// The lamp and hub share their product page with non-UK variants.
export const MEROSS_UK_PRODUCTS = ([
  {
    path: '/products/meross-matter-plug-with-energy-monitor-mss315-uk',
    variantId: '43949354287320', mpn: 'MSS315CFHKIT-UK', model: 'MSS315MA',
    names: ['Meross MSS315MA UK Matter smart plug with energy monitor (2-pack)'],
    pages: ['/en/cuisine-connectee/prises-connectees', '/en/blog/comparatif-smart-plugs-mesure-energie'],
  },
  {
    path: '/products/meross-smart-turnable-desktop-lamp',
    variantId: '39963195506844', mpn: 'MSL430HK-UK', model: 'MSL430HK',
    names: ['Meross MSL430HK smart table lamp UK'],
    pages: ['/en/energie-domotique/eclairage-connecte', '/en/blog/eclairage-connecte-comparatif'],
  },
  {
    path: '/products/matter-smart-hub-msh450',
    variantId: '49377985495256', mpn: 'MSH450MA-UK', model: 'MSH450MA',
    names: ['Meross MSH450MA Matter smart hub UK'],
    pages: ['/en/energie-domotique/hubs-domotique', '/en/blog/box-domotique-hub-comparatif'],
  },
] as const).map((product) => ({
  ...product,
  // Without a country the UK two-pack can redirect to the store homepage.
  query: '?variant=' + product.variantId + '&country=GB&currency=GBP',
}))

export function merossUkModelFor(page: string) {
  return MEROSS_UK_PRODUCTS.find(({ pages }) => pages.some((path) => path === page))
}
