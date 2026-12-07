import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { connection } from 'next/server'
import { christmasAmazonPrices, christmasPriceMarket } from '@/lib/amazon-creators/client'
import ChristmasProductCards from '@/components/gift-guides/ChristmasProductCards'
import GiftGuidePage from '@/components/gift-guides/GiftGuidePage'
import { CHRISTMAS_GUIDES, CHRISTMAS_PATH } from '@/lib/gift-guides/copy/christmas-gifts'
import { getSecretSantaGuide, SECRET_SANTA_GUIDES, SECRET_SANTA_PATH } from '@/lib/gift-guides/copy/secret-santa'
import { secretSantaCandidates, verifiedSecretSantaOffers } from '@/lib/gift-guides/secret-santa-offers'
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
  const market = christmasPriceMarket(guide.lang)
  if (!market) return <GiftGuidePage guide={guide} parent={hub} relatedGuide={hub} />

  // Budget offers make their credentials and price checks at request time.
  await connection()
  const prices = await christmasAmazonPrices(market, secretSantaCandidates(market).map(({ url }) => url))
  const picks = verifiedSecretSantaOffers(market, prices)
  if (!picks.length) return <GiftGuidePage guide={guide} parent={hub} relatedGuide={hub} />

  const offers = await coolblueOffersForPage(guide.lang, picks.map(({ model }) => model))
  const productCards = Object.fromEntries(picks.map((pick, index) => [
    pick.category,
    <ChristmasProductCards key={pick.category} picks={[pick]} lang={guide.lang} offers={offers}
      start={index} priceMarket={market} prices={Promise.resolve(prices)} />,
  ]))
  return <GiftGuidePage guide={guide} parent={hub} relatedGuide={hub} productCards={productCards} />
}
