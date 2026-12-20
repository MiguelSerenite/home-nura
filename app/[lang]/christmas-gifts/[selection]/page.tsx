import { northAmericanOfferMarket } from '@/lib/request-country'
import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { connection } from 'next/server'
import ChristmasProductCards from '@/components/gift-guides/ChristmasProductCards'
import GiftGuidePage from '@/components/gift-guides/GiftGuidePage'
import { christmasAmazonPrices } from '@/lib/amazon-creators/client'
import { amazonPriceAsin, creatorsProductUrl, freshAmazonPrices, type CreatorsMarket } from '@/lib/amazon-creators/price'
import { ukEditorialReference } from '@/lib/amazon-creators/uk-references'
import { getCategoryGuides, type CategoryPick } from '@/lib/catalog/category-guides'
import { christmasPriceLinks, christmasRecipientPrice, giftPriceForReference } from '@/lib/gift-guides/christmas-offers'
import { CHRISTMAS_DETAIL_LOCALES, CHRISTMAS_DETAIL_SLUGS, christmasDetailGuides } from '@/lib/gift-guides/copy/christmas-detail'
import { CHRISTMAS_GUIDES, CHRISTMAS_PATH } from '@/lib/gift-guides/copy/christmas-gifts'
import { secretSantaCandidates } from '@/lib/gift-guides/secret-santa-offers'
import { buildPageMetadata } from '@/lib/seo'

type Params = Promise<{ lang: string; selection: string }>
export const dynamicParams = false

export function generateStaticParams() {
  return CHRISTMAS_DETAIL_LOCALES.flatMap((lang) => CHRISTMAS_DETAIL_SLUGS.map((selection) => ({ lang, selection })))
}

async function resolveGuide(params: Params) {
  const { lang, selection } = await params
  return christmasDetailGuides(lang).find(({ slug }) => slug === CHRISTMAS_PATH.slice(1) + '/' + selection)
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const guide = await resolveGuide(params)
  if (!guide) return {}
  return buildPageMetadata({
    lang: guide.lang, path: '/' + guide.slug, title: guide.metaTitle + ' | Home Nura',
    description: guide.metaDescription, locales: CHRISTMAS_DETAIL_LOCALES,
  })
}

const UK_SMALL = [
  { asin: 'B07TV364MZ', model: 'TempPro TP49', reference: /\bTP49\b/i },
  { asin: 'B08GDC99PX', model: 'TP-Link Tapo L530E (E27)', reference: /\bL530E\b/i, variant: /\bE27\b/i },
]

export default async function ChristmasDetailPage({ params }: { params: Params }) {
  const guide = await resolveGuide(params)
  if (!guide) notFound()
  const { lang, cap } = guide
  const hub = CHRISTMAS_GUIDES[lang]
  const localMarket = await northAmericanOfferMarket(lang)
  const market: CreatorsMarket | null = localMarket ? null : lang === 'en' || lang === 'it' || lang === 'fr' ? lang : null
  const catalog = (categories: readonly string[]) => categories
    .flatMap((category) => getCategoryGuides(category, localMarket ?? lang).picks.filter(({ url }) => url))
    .filter((pick, index, picks) => picks.findIndex(({ model }) => model === pick.model) === index)
    // The catalog uses another Ninja name for the OL750EU listing.
    .map((pick) => new URL(pick.url).pathname === '/dp/B09N3VQBMX' ? { ...pick, model: 'Ninja Foodi MAX SmartLid OL750EU' } : pick)

  const display = catalog(guide.categories)
  const cohort = catalog(hub.cards.map(({ category }) => category))
  const small = market === 'en' ? UK_SMALL : market ? secretSantaCandidates(market, true) : []
  const candidates = market === 'en'
    ? cohort.flatMap((pick) => ukEditorialReference(pick.model, pick.url)?.asin ?? []).map((asin) => creatorsProductUrl(asin, 'en'))
    : market ? christmasPriceLinks(cohort, market) : []
  const links = market ? [...candidates, ...small.map(({ asin }) => creatorsProductUrl(asin, market))] : []
  if (market) await connection()
  const prices = market ? freshAmazonPrices(await christmasAmazonPrices(market, links)) : {}
  const verified = market ? [
    ...display.map((pick) => {
      const reference = market === 'en' ? ukEditorialReference(pick.model, pick.url) : undefined
      const price = market === 'en'
        ? reference && giftPriceForReference(reference, market, prices)
        : christmasRecipientPrice(pick, market, prices, true).price
      return { pick: { ...pick, model: reference?.ukModel ?? pick.model }, price }
    }),
    ...(cap ? small.map((ref) => ({
      pick: { model: ref.model, url: creatorsProductUrl(ref.asin, market) } satisfies CategoryPick,
      price: giftPriceForReference(ref, market, prices),
    })) : []),
  ].flatMap(({ pick, price }) => price && (!cap || price.amount < cap) ? [{ pick: { ...pick, url: price.href }, price }] : []) : []
  const exact = verified.filter(({ price }, index) => verified.findIndex(({ price: other }) =>
    market && amazonPriceAsin(other.href, market) === amazonPriceAsin(price.href, market)) === index)
  const picks = cap
    ? exact.sort((a, b) => a.price.amount - b.price.amount).map(({ pick }) => pick).slice(0, 6)
    : [...exact.map(({ pick }) => pick), ...display.filter(({ model }) => !exact.some(({ pick }) => pick.model === model))].slice(0, 6)
  const parent = { label: hub.label, path: CHRISTMAS_PATH }

  return (
    <GiftGuidePage guide={guide} parent={parent} relatedGuide={parent}>
      <section aria-labelledby="gift-detail-products" className="mx-auto max-w-5xl px-4 pb-8 md:px-6">
        <h2 id="gift-detail-products" className="text-xl font-bold text-slate-900">{guide.selection}</h2>
        {picks.length > 0
          ? <ChristmasProductCards picks={picks} lang={lang} offers={{}} start={0} priceMarket={market} prices={prices} amazonOnly={Boolean(cap || localMarket)} />
          : <p className="mt-2 text-sm text-slate-700">{localMarket
              ? <>We have no verified {localMarket === 'ca' ? 'CAD' : 'USD'} prices for this UK budget. <a className="underline" href={`/${localMarket}/christmas-gifts`}>Browse local gift ideas by recipient</a>.</>
              : guide.fallback}</p>}
      </section>
      <section aria-labelledby="gift-detail-check" className="mx-auto max-w-5xl px-4 pb-8 md:px-6">
        <h2 id="gift-detail-check" className="text-xl font-bold text-slate-900">{guide.section[0]}</h2>
        <p className="mt-2 text-slate-700">{guide.section[1]}</p>
      </section>
    </GiftGuidePage>
  )
}
