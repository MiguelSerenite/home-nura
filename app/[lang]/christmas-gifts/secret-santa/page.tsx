import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { connection } from 'next/server'
import { northAmericanOfferMarket, requestsBritishAmazon } from '@/lib/request-country'
import { amazonProductUrl, amazonSearchUrl } from '@/lib/amazon'
import { christmasAmazonPrices, christmasPriceMarket } from '@/lib/amazon-creators/client'
import ChristmasProductCards from '@/components/gift-guides/ChristmasProductCards'
import GiftGuidePage from '@/components/gift-guides/GiftGuidePage'
import { CHRISTMAS_GUIDES, CHRISTMAS_PATH } from '@/lib/gift-guides/copy/christmas-gifts'
import { getSecretSantaGuide, SECRET_SANTA_GUIDES, SECRET_SANTA_PATH } from '@/lib/gift-guides/copy/secret-santa'
import { secretSantaCandidates, verifiedFrenchSecretSantaBudgets, verifiedSecretSantaOffers } from '@/lib/gift-guides/secret-santa-offers'
import { coolblueOffersForPage } from '@/lib/merchant-offers/coolblue'
import { buildPageMetadata } from '@/lib/seo'

const LOCALES = SECRET_SANTA_GUIDES.map(({ lang }) => lang)
export const dynamicParams = false

export function generateStaticParams() {
  return LOCALES.map((lang) => ({ lang }))
}

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const guide = getSecretSantaGuide((await params).lang)
  if (!guide) return {}
  return buildPageMetadata({
    lang: guide.lang,
    path: SECRET_SANTA_PATH,
    title: guide.metaTitle + ' | Home Nura',
    description: guide.metaDescription,
    locales: LOCALES,
  })
}

export default async function SecretSantaPage({ params }: { params: Promise<{ lang: string }> }) {
  const guide = getSecretSantaGuide((await params).lang)
  if (!guide) notFound()
  const christmas = CHRISTMAS_GUIDES[guide.lang]
  const hub = { label: christmas.label, path: CHRISTMAS_PATH }
  const localMarket = await northAmericanOfferMarket(guide.lang)
  if (localMarket) {
    return (
      <GiftGuidePage guide={guide} parent={hub} relatedGuide={hub}>
        <p className="mx-auto max-w-6xl px-4 pb-8 md:px-6">
          This budget is in pounds. <a className="underline" href={`/${localMarket}/christmas-gifts`}>See gift ideas for {localMarket === 'ca' ? 'Canada' : 'the United States'}</a> and check the local price before you buy.
        </p>
      </GiftGuidePage>
    )
  }
  const market = christmasPriceMarket(guide.lang)
  if (await requestsBritishAmazon(guide.lang)) {
    const picks = [
      { model: 'TP-Link Tapo L530E (E27)', url: amazonProductUrl('B08GDC99PX', 'en') },
      { model: 'TP-Link Tapo P100 UK 3-pin smart plug', url: amazonSearchUrl('TP-Link Tapo P100 UK 3-pin smart plug', 'en') },
    ]
    return (
      <GiftGuidePage guide={guide} parent={hub} relatedGuide={hub}>
        <section aria-labelledby="uk-gift-check" className="mx-auto max-w-6xl px-4 pb-8 md:px-6">
          <h2 id="uk-gift-check" className="mb-2 text-xl font-bold text-slate-900">Two models to check against your budget</h2>
          <p>Check the current price and postage before buying. The offers below have no verified price for the £20 cap.</p>
          <ChristmasProductCards picks={picks} lang="en" offers={{}} start={0} priceMarket={null} />
        </section>
      </GiftGuidePage>
    )
  }
  if (!market) return <GiftGuidePage guide={guide} parent={hub} relatedGuide={hub} />

  // Budget offers make their credentials and price checks at request time.
  await connection()
  const prices = await christmasAmazonPrices(market, secretSantaCandidates(market, true).map(({ url }) => url))
  if (market === 'fr') {
    const budgets = verifiedFrenchSecretSantaBudgets(prices).filter(({ picks }) => picks.length)
    return (
      <GiftGuidePage guide={guide} parent={hub} relatedGuide={hub}>
        {budgets.map(({ limit, picks }, index) => (
          <section key={limit} data-secret-santa-budget={limit} aria-labelledby={`secret-santa-${limit}`} className="mx-auto max-w-6xl px-4 pb-8 md:px-6">
            <h2 id={`secret-santa-${limit}`} className="mb-3 text-2xl font-bold text-slate-900">Moins de {limit} €</h2>
            <ChristmasProductCards picks={picks} lang={guide.lang} offers={{}} amazonOnly start={index * 6} priceMarket={market} prices={prices} />
          </section>
        ))}
      </GiftGuidePage>
    )
  }
  const picks = verifiedSecretSantaOffers(market, prices)
  if (!picks.length) return <GiftGuidePage guide={guide} parent={hub} relatedGuide={hub} />

  const offers = await coolblueOffersForPage(guide.lang, picks.map(({ model }) => model))
  const productCards = Object.fromEntries(picks.map((pick, index) => [
    pick.category,
    <ChristmasProductCards key={pick.category} picks={[pick]} lang={guide.lang} offers={offers}
      start={index} priceMarket={market} prices={prices} />,
  ]))
  return <GiftGuidePage guide={guide} parent={hub} relatedGuide={hub} productCards={productCards} />
}
