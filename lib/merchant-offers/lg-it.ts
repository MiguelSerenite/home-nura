// Italian model identifiers and EANs from the LG Italia product sheets, 22 December 2026.
// A family name such as CordZero A9K or a washer sold under a different code is not an alias.
export const LG_IT_PRODUCTS = [
  {
    path: '/it/frigoriferi/multidoor/gmv860epde/',
    mpn: 'GMV860EPDE', ean: '8806096065525', names: ['LG InstaView GMV860EPDE'],
    pages: ['/it/cuisine-connectee'],
  },
  {
    path: '/it/cura-dei-capi/lavatrici/f4r7009tswb/',
    mpn: 'F4R7009TSWB', ean: '8806084273116', names: ['LG F4R7009TSWB'],
    pages: ['/it/entretien-maison/lave-linge-connectes', '/it/blog/lave-linge-connecte-guide'],
  },
  {
    path: '/it/aspirapolvere/a9k-core3s/',
    mpn: 'A9K-CORE3S', ean: '8806096154410', names: ['LG CordZero A9K-CORE3S'],
    pages: ['/it/entretien-maison/aspirateurs-balais', '/it/blog/aspirateur-sans-fil-comparatif-2026'],
  },
  {
    path: '/it/condizionatori/pa11ws/',
    mpn: 'PA11WS', names: ['LG PA11WS'],
    pages: ['/it/confort-air/climatiseurs-mobiles', '/it/blog/climatiseur-mobile-connecte-comparatif'],
  },
] as const

export function lgItalyModelFor(page: string) {
  return LG_IT_PRODUCTS.find(({ pages }) => pages.some((path) => path === page))
}
