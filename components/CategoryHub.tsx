import MerossUkOption from '@/components/MerossUkOption'
import LgItalyOption from './LgItalyOption'
import DecemberFeedOfferCards from '@/components/DecemberFeedOfferCards'
import GermanCoolblueSelection from '@/components/GermanCoolblueSelection'
import GermanPurchaseChecks from '@/components/GermanPurchaseChecks'
/**
 * Phase CC — generic catalog-driven category hub component.
 *
 * Renders any category from META_SILOS + CATEGORIES + the content
 * helpers in lib/catalog/content.ts. Consumed by Phase DD's generic
 * /[lang]/[silo]/[category] dynamic route so that every non-flagship
 * category can ship a real page without hand-written copy.
 *
 * The cuisine-connectee flagship keeps its bespoke route
 * (/[lang]/cuisine-connectee/[category]/page.tsx) because it has
 * real product listings wired up via smart-kitchen-products.ts.
 * Next.js static-segment precedence means the flagship route always
 * wins over the generic /[silo]/[category] one.
 *
 * Structure:
 *   - Breadcrumb: Home → {silo} → {category}
 *   - Hero derived from getCategoryHero()
 *   - Related categories grid (siblings indexed in this locale only)
 *   - FAQ block from getCategoryFaq() (emits FAQPage JSON-LD)
 *   - Methodology CTA (every page links the cornerstone)
 *
 * Categories on the "answer first" template (lib/catalog/answer-first)
 * swap the hero for a compact header with the update date, then show
 * the jump list, the picks, the comparison table and "why this ranking"
 * before the rest, and close with the dated changelog.
 *
 * JSON-LD: BreadcrumbList via the Phase Y schema builder;
 * FaqSection emits its own FAQPage payload.
 */

import NarwalNlOption from '@/components/NarwalNlOption'
import ShellyUkOffers from '@/components/ShellyUkOffers'
import ArloUkOffer from '@/components/ArloUkOffer'
import ArloFrOffer from '@/components/ArloFrOffer'
import { ARLO_FR_MODELS } from '@/lib/merchant-offers/arlo-fr'
import { ARLO_UK_MODELS } from '@/lib/merchant-offers/arlo-uk'
import { editorialAmazonOffers, editorialAmazonPick, hubAmazonModels } from '@/lib/amazon-creators/editorial'
import UkSearchIntent from '@/components/UkSearchIntent'
import { getUkSearchIntent, getUkSearchRelated } from '@/lib/editorial/uk-search-intents'
import Navbar from '@/components/Navbar'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import {
  buildBreadcrumbListSchema,
  buildArticleSchema,
  formatLastUpdated,
  lastUpdatedLabel,
  SITE_LAST_UPDATED_ISO,
} from '@/lib/seo'
import { categoryModifiedIso } from '@/lib/catalog/category-faqs'
import QuickAnswer from '@/components/QuickAnswer'
import { DOMOTIQUE_HUBS_FR } from '@/lib/editorial/domotique-fr'
import { editorialModifiedIso } from '@/lib/editorial-dates'
import ProductSceneBanner from '@/components/ProductSceneBanner'
import IndependentSources from '@/components/IndependentSources'
import { getCategoryGuides } from '@/lib/catalog/category-guides'
import { getAnswerFirstHub } from '@/lib/catalog/answer-first'
import { AnswerFirstTop, HubChangelog, HubHeader } from '@/components/answer-first/AnswerFirstHub'
import { SectionHero, SiteFooter } from '@/components/ui'
import FaqSection from '@/components/FaqSection'
import AuthorByline from '@/components/AuthorByline'
import {
  getMetaSilo,
  getCategory,
  getCategoriesBySilo,
  getCategoryHero,
  getCategoryFaq,
  categoryPath,
  isCategoryIndexableIn,
} from '@/lib/catalog'
import type { MetaSiloSlug } from '@/lib/catalog'
import { isValidLang, type Lang } from '@/lib/i18n'
import { ChevronRight } from 'lucide-react'
import { BlackFridayHubLink } from '@/components/black-friday/Promos'
import FloorCareEntryBanner from '@/components/floor-care/EntryBanner'
import MarketPagesHubList from '@/components/market-pages/HubList'
import CategoryCatalog from '@/components/category-catalog/CategoryCatalog'
import { getCatalogEntries } from '@/lib/category-catalog/data'
import { coolblueOffersForPage } from '@/lib/merchant-offers/coolblue'

interface CategoryHubUi {
  home: string
  relatedTitle: string
  methodologyCta: string
  faqTitle: string
  /** Verdict box kicker + heading, e.g. "Notre sélection" / "Quel X choisir ?" */
  picksKicker: string
  picksQuestion: (categoryTitle: string) => string
  guidesTitle: string
  readGuide: string
}

const uiStrings: Record<Lang, CategoryHubUi> = {
  fr: {
    home: 'Accueil',
    relatedTitle: 'Autres catégories du même silo',
    methodologyCta: 'Lire notre méthodologie',
    faqTitle: 'Questions fréquentes',
    picksKicker: 'Notre sélection',
    picksQuestion: (t) => `${t} : lesquels choisir en 2026 ?`,
    guidesTitle: "Nos guides d'achat",
    readGuide: 'Lire le guide',
  },
  en: {
    home: 'Home',
    relatedTitle: 'Other categories in the same silo',
    methodologyCta: 'Read our methodology',
    faqTitle: 'Frequently asked questions',
    picksKicker: 'Our picks',
    picksQuestion: (t) => `${t}: which to buy in 2026?`,
    guidesTitle: 'Our buying guides',
    readGuide: 'Read the guide',
  },
  de: {
    home: 'Start',
    relatedTitle: 'Weitere Kategorien im selben Silo',
    methodologyCta: 'Zur Methodik',
    faqTitle: 'Häufige Fragen',
    picksKicker: 'Unsere Empfehlungen',
    picksQuestion: (t) => `${t}: welche 2026 kaufen?`,
    guidesTitle: 'Unsere Kaufratgeber',
    readGuide: 'Ratgeber lesen',
  },
  es: {
    home: 'Inicio',
    relatedTitle: 'Otras categorías del mismo silo',
    methodologyCta: 'Leer nuestra metodología',
    faqTitle: 'Preguntas frecuentes',
    picksKicker: 'Nuestra selección',
    picksQuestion: (t) => `${t}: ¿cuáles elegir en 2026?`,
    guidesTitle: 'Nuestras guías de compra',
    readGuide: 'Leer la guía',
  },
  it: {
    home: 'Home',
    relatedTitle: 'Altre categorie dello stesso silo',
    methodologyCta: 'Leggi la nostra metodologia',
    faqTitle: 'Domande frequenti',
    picksKicker: 'La nostra selezione',
    picksQuestion: (t) => `${t}: quali scegliere nel 2026?`,
    guidesTitle: "Le nostre guide all'acquisto",
    readGuide: 'Leggi la guida',
  },
  nl: {
    home: 'Home',
    relatedTitle: 'Andere categorieën in hetzelfde silo',
    methodologyCta: 'Lees onze methodologie',
    faqTitle: 'Veelgestelde vragen',
    picksKicker: 'Onze selectie',
    picksQuestion: (t) => `${t}: welke kies je in 2026?`,
    guidesTitle: 'Onze koopgidsen',
    readGuide: 'Lees de gids',
  },
  pl: {
    home: 'Strona główna',
    relatedTitle: 'Inne kategorie z tego samego działu',
    methodologyCta: 'Przeczytaj naszą metodologię',
    faqTitle: 'Najczęstsze pytania',
    picksKicker: 'Nasz wybór',
    picksQuestion: (t) => `${t}: które wybrać w 2026?`,
    guidesTitle: 'Nasze poradniki zakupowe',
    readGuide: 'Czytaj poradnik',
  },
  sv: {
    home: 'Hem',
    relatedTitle: 'Fler kategorier inom samma område',
    methodologyCta: 'Läs om vår metod',
    faqTitle: 'Vanliga frågor',
    picksKicker: 'Vårt urval',
    picksQuestion: (t) => `${t}: vilken modell ska du välja 2026?`,
    guidesTitle: 'Våra köpguider',
    readGuide: 'Läs guiden',
  },
  us: {
    home: 'Home',
    relatedTitle: 'More categories in this section',
    methodologyCta: 'Read our methodology',
    faqTitle: 'Frequently asked questions',
    picksKicker: 'Our picks',
    picksQuestion: (t) => `${t}: which one should you buy in 2026?`,
    guidesTitle: 'Our buying guides',
    readGuide: 'Read the guide',
  },
  ca: {
    home: 'Home',
    relatedTitle: 'Other categories in this section',
    methodologyCta: 'Read our methodology',
    faqTitle: 'Frequently asked questions',
    picksKicker: 'Our picks',
    picksQuestion: (t) => `${t}: which one should you buy in 2026?`,
    guidesTitle: 'Our buying guides',
    readGuide: 'Read the guide',
  },
}

/** Heading of a hub's picks ("Heaters: which to buy in 2026?"), also used by the kitchen route. */
export function hubPicksQuestion(lang: Lang, categoryTitle: string): string {
  return uiStrings[lang].picksQuestion(categoryTitle)
}

interface CategoryHubProps {
  siloSlug: MetaSiloSlug
  categorySlug: string
  lang: string
  /** Store-neutral CTA of the comparison table (the dictionary's buy_button). */
  buyLabel: string
  offerLang?: Lang
}

export default async function CategoryHub({
  siloSlug,
  categorySlug,
  lang,
  buyLabel,
  offerLang: requestedOfferLang,
}: CategoryHubProps) {
  const safeLang: Lang = isValidLang(lang) ? lang : 'fr'
  const silo = getMetaSilo(siloSlug)
  const category = getCategory(categorySlug)
  if (!silo || !category || category.metaSilo !== siloSlug) {
    notFound()
  }

  const review = safeLang === 'fr' ? DOMOTIQUE_HUBS_FR[category.slug] : undefined
  const hero = { ...getCategoryHero(safeLang, category), ...(review ? { title: review.title, subtitle: review.subtitle, intro: review.intro } : {}) }
  const path = categoryPath(category)
  const searchIntent = getUkSearchIntent(path, safeLang)
  const searchFaq = searchIntent?.faq ?? []
  const hasSearchUpdate = searchIntent || getUkSearchRelated(path, safeLang).length > 0
  const faqEntries = [...searchFaq, ...(review?.faqs ?? getCategoryFaq(safeLang, category))]
  // The FAQ keeps its own review date; the page's date (header, Article
  // dateModified) also counts the answer-first changelog.
  const categoryFaqIso = categoryModifiedIso(category.slug, SITE_LAST_UPDATED_ISO, safeLang)
  const faqModifiedIso = searchIntent ? editorialModifiedIso(path, safeLang, categoryFaqIso) : categoryFaqIso
  const updatedText = `${lastUpdatedLabel[safeLang]} ${formatLastUpdated(safeLang, faqModifiedIso)}`
  const offerLang = requestedOfferLang ?? safeLang
  const localizeOffers = offerLang !== safeLang
  const answerFirst = getAnswerFirstHub(category.slug, offerLang)
  const showChecks = !!searchIntent?.jumpLabel
  const earlyPicks = (safeLang === 'en' && (category.slug === 'fers-centrales-vapeur' || showChecks) && !answerFirst)
    || (safeLang === 'pl' && category.slug === 'aspirateurs-robots')
  const hubModifiedIso = answerFirst?.modifiedIso ?? faqModifiedIso
  const modifiedIso = hasSearchUpdate ? editorialModifiedIso(path, safeLang, hubModifiedIso) : hubModifiedIso
  const ui = uiStrings[safeLang]
  const siloTitle = silo.title[safeLang]
  const categoryTitle = category.title[safeLang]
  const arlo = !localizeOffers && safeLang === 'en' && silo.slug === 'securite-maison'
    ? ARLO_UK_MODELS.find((model) => model.category === category.slug)
    : undefined

  const arloFr = safeLang === 'fr' && silo.slug === 'securite-maison'
    ? ARLO_FR_MODELS.find((model) => model.category === category.slug)
    : undefined

  const breadcrumbSchema = buildBreadcrumbListSchema(safeLang, [
    { name: ui.home, path: '' },
    { name: siloTitle, path: `/${silo.slug}` },
    { name: categoryTitle, path },
  ])

  // Siblings with a page in this locale, linked to their own landing page.
  const related = getCategoriesBySilo(siloSlug).filter(
    (c) => c.slug !== category.slug && isCategoryIndexableIn(c, safeLang)
  )

  // Verdict + guides from the blog: gives the hub real buying content
  // (it had none) and links it to the articles that rank.
  const { picks: editionPicks, articles } = getCategoryGuides(category.slug, safeLang)
  const picks = localizeOffers ? getCategoryGuides(category.slug, offerLang).picks : editionPicks

  // Coolblue's offers (Awin feeds, lib/merchant-offers/merchants.ts) under
  // each pick and catalogue card whose exact model Coolblue sells: NL on /nl
  // (BE instead for Belgian visitors), DE on /de, BE on /fr for Belgian
  // visitors only. Empty elsewhere, without the feed key or when the feeds
  // are down.
  const catalogExclude = picks.map((p) => p.model)
  const entries = getCatalogEntries(category.slug, offerLang, catalogExclude)
  const amazonOffers = safeLang === 'en' && !localizeOffers ? await editorialAmazonOffers('/en' + path, safeLang, [
    ...picks.map(({ model, url }) => ({ name: model, url })),
    ...hubAmazonModels(answerFirst),
    ...entries,
  ]) : undefined
  const offers = await coolblueOffersForPage(safeLang, [
    ...(answerFirst?.picks ?? picks).map((p) => p.model),
    ...entries.map((e) => ({ name: e.name, id: e.id })),
  ])

  // Phase JJJ: Article JSON-LD for Moteur 1 category hub pages.
  // Completes the Article schema coverage across all 4 moteurs.
  // Only categories indexed in this locale emit the payload — no
  // Article on stub pages that aren't meant for search engines.
  const articleSchema = isCategoryIndexableIn(category, safeLang)
    ? buildArticleSchema({
        lang: safeLang,
        path,
        title: hero.title,
        description: showChecks ? searchIntent.lead : hero.subtitle,
        image: '/og-image.png',
        imageAlt: hero.title,
        datePublished: '2026-02-01',
        dateModified: modifiedIso,
        articleType: 'Article',
        articleSection: siloTitle,
      })
    : null

  return (
    <div className="min-h-screen overflow-x-clip bg-white">
      <script
        type="application/ld+json"
        suppressHydrationWarning
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      {articleSchema && (
        <script
          type="application/ld+json"
          suppressHydrationWarning
          dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
        />
      )}

      <Navbar currentLang={safeLang} />

      <main id="main">
        {/* Breadcrumb */}
        <nav
          className={`max-w-6xl mx-auto px-6 text-xs text-slate-500 ${answerFirst ? 'pt-4 md:pt-10' : 'pt-10'}`}
          aria-label="Breadcrumb"
        >
          <ol className="flex items-center gap-2 flex-wrap">
            <li>
              <Link
                href={`/${safeLang}`}
                className="hover:text-brand-600 transition-colors"
              >
                {ui.home}
              </Link>
            </li>
            <li aria-hidden="true"><ChevronRight className="h-3.5 w-3.5 text-slate-400" /></li>
            <li>
              <Link
                href={`/${safeLang}/${silo.slug}`}
                className="hover:text-brand-600 transition-colors"
              >
                {siloTitle}
              </Link>
            </li>
            <li aria-hidden="true"><ChevronRight className="h-3.5 w-3.5 text-slate-400" /></li>
            <li className="text-slate-600 font-medium">{categoryTitle}</li>
          </ol>
        </nav>

        {answerFirst || earlyPicks ? (
          <HubHeader lang={safeLang} kicker={hero.kicker} h1={hero.title} subtitle={showChecks ? searchIntent.lead : hero.subtitle} modifiedIso={modifiedIso} />
        ) : (
          <>
            <SectionHero
              kicker={hero.kicker}
              title={hero.title}
              subtitle={hero.subtitle}
              intro={hero.intro}
            />

            <AuthorByline lang={safeLang} className="justify-center max-w-3xl mx-auto px-4 md:px-6 -mt-6 mb-8 text-sm" />
          </>
        )}

        {showChecks && (
          <nav aria-label="On this page" className="mx-auto mb-6 flex max-w-3xl flex-wrap justify-center gap-x-6 gap-y-2 px-4 text-sm font-semibold text-brand-700 underline underline-offset-4">
            <a href="#buying-checks">{searchIntent.jumpLabel}</a>
            {articles.length > 0 && <a href="#guides">Buying guides</a>}
            <a href="#faq">Common questions</a>
          </nav>
        )}

        {review && (
          <section aria-labelledby="choose-by-need" className="max-w-3xl mx-auto px-4 md:px-6 mb-10">
            <h2 id="choose-by-need" className="text-2xl font-bold text-slate-900 mb-5">Choisir selon votre besoin</h2>
            <div className="grid gap-4 sm:grid-cols-2">
              {review.paths.map((item) => (
                <div key={item.href} className="rounded-2xl border border-slate-200 bg-white p-5">
                  <h3 className="font-semibold text-brand-700"><Link href={item.href} prefetch={false} className="underline underline-offset-4">{item.title}</Link></h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-700">{item.text}</p>
                </div>
              ))}
            </div>
          </section>
        )}

        {!earlyPicks && <ProductSceneBanner photo={picks[0]?.photo} />}

        {answerFirst ? (
          <AnswerFirstTop
            lang={safeLang}
            hub={answerFirst}
            picksQuestion={ui.picksQuestion(categoryTitle)}
            buyLabel={buyLabel}
            laterItems={[
              ...(articles.length > 0 ? [{ id: 'guides', label: ui.guidesTitle }] : []),
              ...(faqEntries.length > 0 ? [{ id: 'faq', label: ui.faqTitle }] : []),
            ]}
            about={<p className="text-sm leading-relaxed text-slate-600">{hero.intro}</p>}
            offers={offers}
            amazonOffers={amazonOffers}
          />
        ) : (
          picks.length > 0 && (
            <div className="max-w-3xl mx-auto px-4 md:px-6">
              <QuickAnswer
                question={ui.picksQuestion(categoryTitle)}
                picks={picks.map((pick) => amazonOffers ? editorialAmazonPick(amazonOffers, pick) : pick)}
                lang={safeLang}
                kicker={ui.picksKicker}
                placement={earlyPicks ? 'quick_answer' : 'picks'}
                priorityOffer={earlyPicks}
                location="category_picks"
                offers={offers}
              />
            </div>
          )
        )}

        {safeLang === 'en' && !localizeOffers && <MerossUkOption path={'/en' + path} />}
        {safeLang === 'it' && <LgItalyOption path={'/it' + path} />}
        {safeLang === 'es' && category.slug === 'chauffages-appoint' && (
          <p className="mx-auto mb-6 max-w-3xl px-4 text-sm text-slate-700 md:px-6">
            Para una mesa camilla, consulta nuestro{' '}
            <Link href="/es/guides/brasero-electrico" className="font-semibold text-brand-700 underline underline-offset-4">
              comparativo de braseros eléctricos y recomendaciones de seguridad
            </Link>. Comprueba la potencia, el espacio libre y las instrucciones de cada modelo.
          </p>
        )}
        {showChecks && <UkSearchIntent path={path} lang={safeLang} leadInHeader />}
        {category.slug === 'deshumidificateurs' && offerLang === 'us' && (
          <p className="mx-auto mb-6 max-w-3xl px-4 text-sm text-slate-700 md:px-6">
            <Link href="/us/guides/crawl-space-dehumidifier" className="font-semibold text-brand-700 underline underline-offset-4">
              Choosing a US crawl-space or basement dehumidifier
            </Link>
            {' · Compare drainage, installation and moisture removal.'}
          </p>
        )}
        {earlyPicks && <ProductSceneBanner photo={picks[0]?.photo} />}
        <BlackFridayHubLink lang={safeLang} categorySlug={category.slug} />

        {safeLang === 'de' && <GermanPurchaseChecks category={category.slug} />}

        <CategoryCatalog category={category.slug} lang={safeLang} offerLang={offerLang} path={path} exclude={catalogExclude} offers={offers} amazonOffers={amazonOffers} />

        {safeLang === 'de' && <GermanCoolblueSelection category={category.slug} exclude={[...catalogExclude, ...entries.map(({ name }) => name)]} />}

        {arlo && <ArloUkOffer model={arlo} />}
        {arloFr && <ArloFrOffer model={arloFr} />}
        {safeLang === 'en' && !localizeOffers && <ShellyUkOffers path={path} />}
        {safeLang === 'nl' && <NarwalNlOption path={path} />}

        <FloorCareEntryBanner lang={safeLang} category={category.slug} />

        {articles.length > 0 && (
          <section id="guides" className="max-w-6xl mx-auto px-4 md:px-6 pb-12 scroll-mt-24">
            <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-slate-900 mb-6">
              {ui.guidesTitle}
            </h2>
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {articles.map((article) => (
                <li key={article.slug}>
                  <Link
                    href={article.href}
                    className="group flex h-full flex-col rounded-2xl border border-slate-200 bg-white px-5 py-4 transition duration-200 hover:border-brand-200 hover:shadow-sm"
                  >
                    <span className="text-base font-semibold text-slate-900 group-hover:text-brand-700 transition-colors">
                      {article.title}
                    </span>
                    <span className="mt-1 text-sm text-slate-600 leading-relaxed line-clamp-2">{article.excerpt}</span>
                    <span className="mt-2 text-sm font-semibold text-brand-700">{ui.readGuide} →</span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        )}

        {!showChecks && <UkSearchIntent path={path} lang={safeLang} />}
        <MarketPagesHubList lang={safeLang} path={path} />

        <IndependentSources categorySlug={category.slug} categoryTitle={categoryTitle} lang={safeLang} />

        {safeLang === 'fr' && siloSlug === 'entretien-maison' && ['aspirateurs-robots', 'aspirateurs-laveurs'].includes(categorySlug) && (
          <DecemberFeedOfferCards programme="narwalFr" page={`/fr${path}`} exclude={['Narwal Freo Z Ultra']} />
        )}

        {/* Related categories (hidden when the section has no other guide: nothing is announced) */}
        {related.length > 0 && (
          <section className="max-w-6xl mx-auto px-4 md:px-6 pb-12">
            <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-slate-900 mb-6">
              {ui.relatedTitle}
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {related.map((cat) => (
                <Link
                  key={cat.slug}
                  href={`/${safeLang}${categoryPath(cat)}`}
                  className="group relative flex flex-col rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition duration-200 hover:shadow-md hover:-translate-y-1 hover:border-brand-200"
                >
                  <h3 className="text-xl font-bold text-slate-900 leading-tight mb-2 group-hover:text-brand-700 transition-colors">
                    {cat.title[safeLang]}
                  </h3>
                  <p className="text-sm text-slate-500 leading-relaxed flex-1">
                    {cat.description[safeLang]}
                  </p>
                </Link>
              ))}
            </div>
          </section>
        )}

        {review && (
          <section aria-labelledby="documentary-sources" className="max-w-3xl mx-auto px-4 md:px-6 pb-10">
            <h2 id="documentary-sources" className="text-2xl font-bold text-slate-900 mb-4">Sources et méthode</h2>
            <p className="text-slate-700 leading-relaxed">Révision documentaire du 5 décembre 2026. Les conseils reposent sur les fonctions annoncées dans les sources officielles ci-dessous et dans les guides reliés. Vérifiez la référence exacte et les accessoires inclus dans l’offre ; aucun essai de laboratoire ni prix actuel n’est revendiqué.</p>
            <ul className="mt-4 space-y-2">
              {review.sources.map((source) => <li key={source.url}><a href={source.url} className="text-brand-700 underline underline-offset-4">{source.title}</a></li>)}
            </ul>
          </section>
        )}

        {/* FAQ — derived from catalog or the locale review, with matching JSON-LD */}
        <div id="faq" className="scroll-mt-24">
          <FaqSection
            faqs={faqEntries}
            title={ui.faqTitle}
            updatedText={updatedText}
            updatedIso={faqModifiedIso}
          />
        </div>

        {answerFirst && <HubChangelog lang={safeLang} changes={answerFirst.changelog} />}

        {/* Methodology CTA — every category page links the cornerstone */}
        <div className="max-w-6xl mx-auto px-6 pb-20">
          <div className="rounded-3xl border border-brand-100 bg-gradient-to-br from-brand-50 to-white p-8 md:p-10 text-center">
            <Link
              href={`/${safeLang}/methodologie`}
              className="inline-flex items-center gap-2 rounded-full bg-brand-600 hover:bg-brand-700 text-white px-6 py-3 text-sm font-semibold transition-colors"
            >
              <span>{ui.methodologyCta}</span>
              <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </main>

      <SiteFooter currentLang={safeLang} />
    </div>
  )
}
