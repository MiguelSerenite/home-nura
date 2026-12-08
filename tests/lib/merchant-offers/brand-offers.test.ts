import { describe, expect, it } from 'vitest'
import { awinClickref } from '@/lib/merchant-offers/awin-clickref'
import { brandOfferFor } from '@/lib/merchant-offers/brand-offers'
import { merchantStoreOf } from '@/lib/merchant-offers/types'
import { parseAffiliateClick, tagOf } from '@/lib/affiliate-click'

describe('brand offers', () => {
  it('builds the verified Italian Ninja product deep link exactly once', () => {
    const offer = brandOfferFor('Ninja Foodi FlexDrawer 10,4 L Dual Zone', 'it', '/it/blog/ninja-vs-philips-quel-choisir')!
    const url = new URL(offer.url)
    expect(url.origin + url.pathname).toBe('https://www.awin1.com/cread.php')
    expect(Object.fromEntries(url.searchParams)).toEqual({
      awinmid: '32299',
      awinaffid: '1255925',
      clickref: awinClickref('it', '/it/blog/ninja-vs-philips-quel-choisir', 'brand_offer'),
      ued: 'https://www.sharkninja.it/friggitrice-ad-aria-ninja-flexdrawer-da-104-l/AF500EU.html',
    })
    expect(url.searchParams.get('clickref')).toMatch(/_brand_offer$/)
    expect(offer.button).toBe('Vedi su Ninja')
    expect(merchantStoreOf(offer.url)).toBe('sharkninja.it')
  })

  it('keeps long pages and individual verdict rows distinct within the Awin reporting limit', () => {
    const path = '/fr/blog/comparatif-camera-surveillance-exterieure'
    const first = awinClickref('fr', path, 'verdict_1')
    expect(first).toHaveLength(50)
    expect(first).toMatch(/_verdict_1$/)
    expect(awinClickref('fr', path, 'verdict_2')).not.toBe(first)
    expect(awinClickref('fr', path + '-sans-abonnement', 'verdict_1')).not.toBe(first)
  })

  it('gives the exact kit the guide describes and attributes the click to eufy France', () => {
    const path = '/fr/blog/comparatif-camera-surveillance-exterieure'
    const offer = brandOfferFor('eufyCam S3 Pro', 'fr', path)!
    expect(offer.destination).toBe('https://fr.eufy.com/products/t88923w1')
    expect(parseAffiliateClick({
      path, model: 'eufyCam S3 Pro', lang: 'fr', placement: 'brand_offer',
      store: merchantStoreOf(offer.url), tag: tagOf(offer.url),
    })).toMatchObject({ market: 'fr', store: 'fr.eufy.com', tag: 'awin-1255925' })
  })

  it('omits the retired AF300EU brand offer for either name and the former product URL', () => {
    const path = '/it/guides/migliore-friggitrice-ad-aria-ninja'
    const retiredUrl = 'https://www.sharkninja.it/friggitrice-ad-aria-ninja-dual-zone-da-76-l/AF300EU.html'
    expect(brandOfferFor('Ninja AF300EU', 'it', path)).toBeNull()
    expect(brandOfferFor('Ninja Dual Zone 7,6 L (AF300EU)', 'it', path)).toBeNull()
    expect(brandOfferFor('Ninja AF300EU', 'it', path, retiredUrl)).toBeNull()
    expect(brandOfferFor('Ninja DZ300EU', 'it', path)?.destination).toMatch(/\/DZ300EU\.html$/)
  })

  it('respects locale, the exact variant, and the known product URLs', () => {
    expect(brandOfferFor('Ninja AF500EU', 'fr', '/fr/guides/airfryers')).toBeNull()
    expect(brandOfferFor('Ninja AF500EU', 'it', '/fr/guides/airfryers')).toBeNull()
    expect(brandOfferFor('Ninja Double Stack', 'it', '/it/guides/airfryers')).toBeNull()
    expect(brandOfferFor('eufy Smart Lock', 'fr', '/fr/securite-maison/serrures-connectees')).toBeNull()
    expect(brandOfferFor('Ninja AF180EU', 'it', '/it/guides/airfryers',
      'https://www.sharkninja.it/friggitrice-ad-aria-ninja-max-pro-copper/AF180EUCP.html')).toBeNull()
    expect(brandOfferFor('Ninja SL451EU', 'it', '/it/guides/airfryers')?.destination).toMatch(/\/SL451EU\.html$/)
    expect(brandOfferFor('Ninja Foodi MAX 15-in-1 SmartLid OP500EU – 7,5 L', 'it', '/it/christmas-gifts')).toBeNull()
    expect(brandOfferFor('Ninja Foodi MAX SmartLid OL750EU', 'it', '/it/christmas-gifts')?.destination).toMatch(/\/OL750EU\.html$/)
  })
})

it('links the exact ECOVACS French model and keeps the advertiser and placement in the brand click', () => {
  const path = '/fr/blog/comparatif-robot-aspirateur-laveur'
  const model = 'Ecovacs Deebot X8 Pro Omni'
  const offer = brandOfferFor(model, 'fr', path, undefined, 'bottom-model_2')!
  expect(offer.button).toBe('Voir chez ECOVACS')
  expect(offer.destination).toBe('https://www.ecovacs.com/fr/shop/deebot-robotic-vacuum-cleaner/deebot-x8-pro-omni')
  expect(Object.fromEntries(new URL(offer.url).searchParams)).toEqual({
    awinmid: '131716', awinaffid: '1255925', clickref: awinClickref('fr', path, 'bottom-model_2'), ued: offer.destination,
  })
  expect(parseAffiliateClick({
    path, model, lang: 'fr', placement: 'brand_offer', store: merchantStoreOf(offer.url), tag: tagOf(offer.url),
  })).toMatchObject({ market: 'fr', store: 'ecovacs.com', tag: 'awin-1255925' })
  expect(brandOfferFor('Ecovacs T50 Pro Omni Gen3', 'fr', path)).toBeNull()
  expect(brandOfferFor('Ecovacs Deebot X2 Omni', 'fr', path)).toBeNull()
  expect(brandOfferFor(model, 'it', '/it/blog/robots')).toBeNull()
})
