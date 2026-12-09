import type { Metadata } from 'next'
import Link from 'next/link'
import AffiliateLink from '@/components/AffiliateLink'
import { awinDeepLinkFor } from '@/lib/merchant-offers/awin-deep-link'
import { ICI_PRESENT_PROGRAMME } from '@/lib/merchant-offers/types'
import { notFound } from 'next/navigation'
import { connection } from 'next/server'
import { christmasAmazonPrices, christmasPriceMarket } from '@/lib/amazon-creators/client'
import ChristmasBudgetCards from '@/components/gift-guides/ChristmasBudgetCards'
import ChristmasProductCards from '@/components/gift-guides/ChristmasProductCards'
import { getCategoryGuides } from '@/lib/catalog/category-guides'
import { coolblueOffersForPage } from '@/lib/merchant-offers/coolblue'
import GiftGuidePage from '@/components/gift-guides/GiftGuidePage'
import { CHRISTMAS_GUIDES, CHRISTMAS_LOCALES, CHRISTMAS_PATH, type ChristmasLocale } from '@/lib/gift-guides/copy/christmas-gifts'
import { CHRISTMAS_PARENTS_PATH, getChristmasParentsGuide } from '@/lib/gift-guides/copy/christmas-parents'
import { getSecretSantaGuide, SECRET_SANTA_PATH } from '@/lib/gift-guides/copy/secret-santa'
import { christmasDetailGuides } from '@/lib/gift-guides/copy/christmas-detail'
import { christmasPriceLinks } from '@/lib/gift-guides/christmas-offers'
import { secretSantaCandidates } from '@/lib/gift-guides/secret-santa-offers'
import { buildPageMetadata } from '@/lib/seo'

export const dynamicParams = false

export function generateStaticParams() {
  return CHRISTMAS_LOCALES.map((lang) => ({ lang }))
}

function getGuide(lang: string) {
  return CHRISTMAS_LOCALES.includes(lang as ChristmasLocale) ? CHRISTMAS_GUIDES[lang as ChristmasLocale] : undefined
}

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const guide = getGuide((await params).lang)
  if (!guide) return {}
  return buildPageMetadata({
    lang: guide.lang,
    path: CHRISTMAS_PATH,
    title: guide.metaTitle + ' | Home Nura',
    description: guide.metaDescription,
    locales: CHRISTMAS_LOCALES,
  })
}

export default async function ChristmasGiftPage({ params }: { params: Promise<{ lang: string }> }) {
  const guide = getGuide((await params).lang)
  if (!guide) notFound()
  const detail = christmasDetailGuides(guide.lang)
  const exchange = getSecretSantaGuide(guide.lang)
  const parents = getChristmasParentsGuide(guide.lang)
  const recipients = guide.cards.map(({ category }) => ({
    category,
    picks: getCategoryGuides(category, guide.lang).picks.filter((pick) => pick.url).map((pick) =>
      // The catalog verdict conflates two Ninja models. This listing is the OL750EU SmartLid.
      new URL(pick.url).pathname === '/dp/B09N3VQBMX'
        ? { ...pick, model: 'Ninja Foodi MAX SmartLid OL750EU' }
        : pick,
    ),
  }))
  const picks = recipients.flatMap((recipient) => recipient.picks)
  const priceMarket = christmasPriceMarket(guide.lang)
  // Branch by market before reading credentials, which may only exist at request time.
  if (priceMarket) await connection()
  const prices = priceMarket ? christmasAmazonPrices(priceMarket, [
    ...christmasPriceLinks(picks, priceMarket),
    ...secretSantaCandidates(priceMarket).map(({ url }) => url),
  ]) : undefined
  const offers = await coolblueOffersForPage(guide.lang, picks.map(({ model }) => model))
  const productCards = Object.fromEntries(recipients.map(({ category, picks }, index) => {
    const start = recipients.slice(0, index).reduce((count, recipient) => count + recipient.picks.length, 0)
    return [category, <ChristmasProductCards key={category} picks={picks} lang={guide.lang} offers={offers} start={start} priceMarket={priceMarket} prices={prices} lookupExact />]
  }))
  const artisanGift = guide.lang === 'fr'
    ? awinDeepLinkFor(ICI_PRESENT_PROGRAMME.advertiserId, guide.lang, '/fr' + CHRISTMAS_PATH, 'gift_secondary',
      new URL(ICI_PRESENT_PROGRAMME.path, 'https://www.' + ICI_PRESENT_PROGRAMME.store))
    : null
  return (
    <GiftGuidePage
      guide={guide}
      relatedGuide={exchange ? { label: exchange.label, path: SECRET_SANTA_PATH } : null}
      productCards={productCards}
      budgetHeading={guide.budgetHeading}
    >
      <section aria-labelledby="gift-budget" className="mx-auto max-w-6xl px-4 pb-12 md:px-6">
        <h2 id="gift-budget" className="mb-5 text-2xl font-bold text-slate-900">{guide.budgetHeading}</h2>
        <ChristmasBudgetCards budgets={guide.budgets} picks={picks} market={priceMarket} prices={prices} />
        {detail.length > 0 && (
          <ul className="mt-5 grid gap-2 sm:grid-cols-2" data-christmas-detail-links>
            {detail.map(({ slug, label }) => (
              <li key={slug}>
                <Link href={`/${guide.lang}/${slug}`} className="inline-flex min-h-11 items-center font-semibold text-brand-700 underline">{label}</Link>
              </li>
            ))}
          </ul>
        )}
        {guide.blanketGuide && (
          <Link href={'/' + guide.lang + guide.blanketGuide.path} className="mt-4 inline-block font-semibold text-brand-700 underline">
            {guide.blanketGuide.label}
          </Link>
        )}
      </section>
      {parents && (
        <div className="mx-auto max-w-5xl px-4 pb-10 md:px-6">
          <Link href={`/${guide.lang}${CHRISTMAS_PARENTS_PATH}`} className="block rounded-2xl border border-slate-200 bg-slate-50 p-5 font-semibold text-slate-900 hover:text-brand-700">
            {parents.label} →
          </Link>
        </div>
      )}
      {artisanGift && (
        <section aria-labelledby="gift-artisan" className="mx-auto max-w-6xl px-4 pb-10 md:px-6">
          <h2 id="gift-artisan" className="text-xl font-bold text-slate-900">Un coffret à personnaliser</h2>
          <p className="mt-2 max-w-3xl text-sm text-slate-700">
            Le coffret Découverte d’Ici Présent laisse au destinataire le choix de produits d’artisans français.
            Ajoutez un message au coffret. Offre destinée aux résidents de France métropolitaine.
          </p>
          <AffiliateLink
            href={artisanGift} asin="" productName="Coffret Découverte d’Ici Présent" location="gift_guide"
            placement="gift_guide" lang="fr"
            className="mt-3 inline-flex min-h-11 items-center rounded-full border border-slate-300 px-4 text-sm font-bold text-slate-900 hover:bg-slate-100"
          >
            Voir le coffret chez Ici Présent
          </AffiliateLink>
          <p className="mt-1 text-xs text-slate-600">Lien rémunéré</p>
        </section>
      )}
      <section aria-labelledby="gift-delivery" className="mx-auto max-w-6xl px-4 pb-12 md:px-6">
        <h2 id="gift-delivery" className="mb-2 text-xl font-bold text-slate-900">{guide.deliveryHeading}</h2>
        <p className="max-w-3xl text-sm leading-relaxed text-slate-700">{guide.delivery}</p>
        {guide.source && <a href={guide.source.url} className="mt-2 inline-block text-sm font-semibold text-brand-700 underline">{guide.source.label}</a>}
      </section>
    </GiftGuidePage>
  )
}
