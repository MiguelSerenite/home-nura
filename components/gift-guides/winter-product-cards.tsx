import 'server-only'

import ChristmasProductCards from './ChristmasProductCards'
import { britishAmazonDestination } from '@/lib/amazon-uk-routing'
import { christmasAmazonPrices, christmasPriceMarket } from '@/lib/amazon-creators/client'
import { creatorsProductUrl } from '@/lib/amazon-creators/price'
import { getCategoryGuides } from '@/lib/catalog/category-guides'
import { giftGuideCards, type GiftGuide } from '@/lib/gift-guides'
import { recipientReference } from '@/lib/gift-guides/christmas-offers'
import { coolblueOffersForPage } from '@/lib/merchant-offers/coolblue'
import { northAmericanOfferMarket, requestsBritishAmazon } from '@/lib/request-country'

export async function winterProductCards(guide: GiftGuide) {
  const localMarket = await northAmericanOfferMarket(guide.lang)
  const british = await requestsBritishAmazon(guide.lang)
  const priceMarket = localMarket ? null : british ? 'en' : christmasPriceMarket(guide.lang)
  const selections = giftGuideCards(guide).map(({ category }) => ({
    category,
    picks: getCategoryGuides(category, localMarket ?? guide.lang).picks
      .filter(({ url }) => url)
      .slice(0, 3)
      .map((pick) => {
        if (british) return { ...pick, url: britishAmazonDestination(pick.url, pick.model) }
        // OL750EU is the SmartLid listed at that ASIN, distinct from the OL650EU.
        return new URL(pick.url).pathname === '/dp/B09N3VQBMX'
          ? { ...pick, model: 'Ninja Foodi MAX SmartLid OL750EU' }
          : pick
      }),
  }))
  const picks = selections.flatMap((selection) => selection.picks)
  const prices = priceMarket ? christmasAmazonPrices(priceMarket, picks.flatMap(({ model, url }) => {
    const reference = priceMarket === 'en' ? undefined : recipientReference(model, priceMarket)
    return reference ? [url, creatorsProductUrl(reference.asin, priceMarket)] : [url]
  })) : undefined
  const offers = localMarket ? {} : await coolblueOffersForPage(guide.lang, picks.map(({ model }) => model))
  let start = 0
  return Object.fromEntries(selections.map(({ category, picks }) => {
    const cards = <ChristmasProductCards key={category} picks={picks} lang={guide.lang}
      offers={offers} start={start} priceMarket={priceMarket} prices={prices} lookupExact={!british} amazonOnly={Boolean(localMarket)} />
    start += picks.length
    return [category, cards]
  }))
}
