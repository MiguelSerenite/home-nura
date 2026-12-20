import { northAmericanOfferMarket } from '@/lib/request-country'
import { getCategoryGuides } from '@/lib/catalog/category-guides'
import DecemberFeedOfferCards from '@/components/DecemberFeedOfferCards'
import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { connection } from 'next/server'
import ChristmasProductCards from '@/components/gift-guides/ChristmasProductCards'
import GiftGuidePage from '@/components/gift-guides/GiftGuidePage'
import { amazonProductUrl } from '@/lib/amazon'
import { christmasAmazonPrices } from '@/lib/amazon-creators/client'
import { amazonPriceAsin, freshAmazonPrices } from '@/lib/amazon-creators/price'
import { CHRISTMAS_GUIDES, CHRISTMAS_PATH } from '@/lib/gift-guides/copy/christmas-gifts'
import { CHRISTMAS_PARENTS_LOCALES, CHRISTMAS_PARENTS_PATH, getChristmasParentsGuide } from '@/lib/gift-guides/copy/christmas-parents'
import { buildPageMetadata } from '@/lib/seo'

export const dynamicParams = false

export function generateStaticParams() {
  return CHRISTMAS_PARENTS_LOCALES.map((lang) => ({ lang }))
}

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const guide = getChristmasParentsGuide((await params).lang)
  if (!guide) return {}
  return buildPageMetadata({
    lang: guide.lang,
    path: CHRISTMAS_PARENTS_PATH,
    title: guide.metaTitle + ' | Home Nura',
    description: guide.metaDescription,
    locales: CHRISTMAS_PARENTS_LOCALES,
  })
}

export default async function ChristmasParentsPage({ params }: { params: Promise<{ lang: string }> }) {
  const guide = getChristmasParentsGuide((await params).lang)
  if (!guide) notFound()
  const { lang, picks } = guide
  const parent = { label: CHRISTMAS_GUIDES[lang].label, path: CHRISTMAS_PATH }

  const localMarket = await northAmericanOfferMarket(lang)
  const localPicks = localMarket && guide.cards.flatMap(({ category, name, line }) => {
    const pick = getCategoryGuides(category, localMarket).picks.find(({ url }) => url)
    return pick ? [{ ...pick, use: name, check: line }] : []
  })
  if (lang !== 'en') await connection()
  const snapshots = lang === 'en' ? {} : await christmasAmazonPrices(lang, picks.map(({ asin }) => amazonProductUrl(asin, lang)))
  const prices = freshAmazonPrices(snapshots)
  const verified = localPicks ?? picks.flatMap(({ asin, model }) => {
    if (lang === 'en') return [{ model, url: amazonProductUrl(asin, lang) }]
    const snapshot = prices[asin]
    return snapshot && amazonPriceAsin(snapshot.href, lang) === asin ? [{ model, url: snapshot.href }] : []
  })

  return (
    <GiftGuidePage guide={guide} parent={parent} relatedGuide={parent}>
      <section aria-labelledby="parents-priced-picks" className="mx-auto max-w-6xl px-4 pb-10 md:px-6">
        <h2 id="parents-priced-picks" className="text-2xl font-bold text-slate-900">{guide.selectionTitle}{localMarket && (localMarket === 'ca' ? ' in Canada' : ' in the US')}</h2>
        {verified.length > 0 && <ChristmasProductCards picks={verified} lang={lang} offers={{}} start={0} priceMarket={lang === 'en' ? null : lang} prices={prices} amazonOnly />}
        {(lang === 'en' || verified.length < 6) && <p className="mt-4 text-slate-700">{guide.unavailable}</p>}
      </section>
      {lang === 'fr' && <>
        <DecemberFeedOfferCards programme="mibroFr" page="/fr/christmas-gifts/parents" />
        <DecemberFeedOfferCards programme="iciFr" page="/fr/christmas-gifts/parents" />
      </>}
      <section aria-labelledby="parents-compare" className="mx-auto max-w-6xl px-4 pb-12 md:px-6">
        <h2 id="parents-compare" className="mb-4 text-2xl font-bold text-slate-900">{guide.tableTitle}</h2>
        <div className="overflow-x-auto">
          <table className="min-w-[34rem] w-full border-collapse text-left text-sm">
            <thead className="bg-slate-100">
              <tr>{guide.tableHeaders.map((name) => <th key={name} scope="col" className="p-3">{name}</th>)}</tr>
            </thead>
            <tbody>
              {(localPicks ?? picks).map(({ model, use, check }) => (
                <tr key={model} className="border-b border-slate-200">
                  <th scope="row" className="w-1/4 p-3 font-semibold">{model}</th>
                  <td className="w-1/3 p-3">{use}</td>
                  <td className="p-3">{check}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </GiftGuidePage>
  )
}
