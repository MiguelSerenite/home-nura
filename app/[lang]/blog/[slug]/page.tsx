import DecemberFeedOfferCards from '@/components/DecemberFeedOfferCards'
import NarwalNlOption from '@/components/NarwalNlOption'
import ShellyUkOffers from '@/components/ShellyUkOffers'
import UkSearchIntent from '@/components/UkSearchIntent'
import { getUkSearchIntent } from '@/lib/editorial/uk-search-intents'
import { AIRFRYER_ARTICLE_FAQS_IT, AIRFRYER_ARTICLE_LEADS_IT, NINJA_PHILIPS_IT_PRODUCTS, NINJA_PHILIPS_IT_SECTIONS } from '@/lib/editorial/airfryer-it'
import { AIRFRYER_ARTICLE_FAQS_EN, AIRFRYER_ARTICLE_LEADS_EN } from '@/lib/editorial/airfryer-en'
import { editorialModifiedIso } from '@/lib/editorial-dates'
import { DOMOTIQUE_ARTICLE_FAQS_FR, DOMOTIQUE_ARTICLE_LEADS_FR } from '@/lib/editorial/domotique-fr'
import { AIRFRYER_ARTICLE_FAQS_FR } from '@/lib/editorial/airfryer-fr'
import Link from 'next/link'
import Image from 'next/image'
import Navbar from '@/components/Navbar'
import CookieBanner from '@/components/CookieBanner'
import ArticleProductCTA from '@/components/ArticleProductCTA'
import ChristmasGiftArticleLink from '@/components/gift-guides/ChristmasGiftArticleLink'
import { getDictionary } from '../../dictionaries'
import { getArticleBySlug, getRelatedArticles, getAllArticles } from '@/lib/blog'
import { editorialAmazonOffer, editorialAmazonOffers } from '@/lib/amazon-creators/editorial'
import { getArticleAffiliateModels, getArticleRecommendations } from '@/lib/blog/article-products'
import { marketAvailabilityNotice } from '@/lib/blog/market-notice'
import { assertMarketCoverage } from '@/lib/market-models/coverage'
import ArticleModelLinks from '@/components/ArticleModelLinks'
import RegionalArticleOffers from '@/components/RegionalArticleOffers'
import { requestsBritishAmazon } from '@/lib/request-country'
import { britishAmazonArticleHtml, ukAmazonSearch } from '@/lib/amazon-uk-routing'
import AffiliateLink from '@/components/AffiliateLink'
import { regionalArticleOffers } from '@/lib/blog/regional-article-offers'
import { ARTICLE_OFFER_MARKETS, articleOfferVariant, parseArticleOfferVariant } from '@/lib/blog/article-market-route'
import MarketAvailabilityNotice from '@/components/MarketAvailabilityNotice'
import QuickAnswer from '@/components/QuickAnswer'
import { britishComparison, comparisonEvidence } from '@/lib/blog/comparison-choices'
import { getQuickAnswer, type QuickAnswer as ArticleVerdict } from '@/lib/blog/quick-answers'
import { coolblueOffersForPage } from '@/lib/merchant-offers/coolblue'
import { promotesVerdict } from '@/lib/blog/priority-verdicts'
import WindowSizeCheck from '@/components/WindowSizeCheck'
import RunningCost from '@/components/RunningCost'
import ArticleCapacityComparison from '@/components/ArticleCapacityComparison'
import { splitBeforeNthH2 } from '@/lib/blog/split-content'
import { getMetaSilo } from '@/lib/catalog'
import ArticleStickyBuyBar from '@/components/ArticleStickyBuyBar'
import { enrichArticleHtml } from '@/lib/blog/enrichContent'
import AffiliateClickTracker from '@/components/AffiliateClickTracker'
import { CATEGORIES, type FAQItem } from '@/lib/blog/types'
import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import { SiteFooter } from '@/components/ui'
import { buildPageMetadata, buildArticleSchema, buildProductImageObject } from '@/lib/seo'
import { BCP47_LOCALE, LANGUAGES, isValidLang } from '@/lib/i18n'
import { BLOG_SEO_META } from '@/lib/blog/seo-meta'
import { ChevronRight } from 'lucide-react'
import AuthorByline from '@/components/AuthorByline'
import { getAuthor } from '@/lib/authors'

const BASE_URL = 'https://homenura.com'

const LONG_GUIDE_NAV = {
  '/en/blog/waermepumpentrockner-vergleich': {
    label: 'Guide contents', minutes: 12, sections: [
      ['dryer-running-cost', 'Running costs'], ['dryer-models', 'The six dryers'],
      ['dryer-installation', 'UK model and installation checks'], ['dryer-break-even', 'Break-even worksheet'],
      ['dryer-routine', 'Laundry routine'],
    ],
  },
  '/it/blog/test-ninja-foodi-max-dual-zone': {
    label: 'Indice della recensione', minutes: 10, sections: [
      ['ninja-formati', 'Tre formati'], ['ninja-menu', 'Scegliere in base al menu'],
      ['ninja-zone', 'Due zone e quattro livelli'], ['ninja-spazio', 'Ingombro e ventilazione'],
      ['ninja-consumi', 'Consumi'], ['ninja-offerte', 'Confrontare le offerte'],
    ],
  },
  '/fr/blog/comparatif-robot-aspirateur-laveur': {
    label: 'Sommaire du comparatif', minutes: 14, sections: [
      ['rouleau-ou-patins', 'Rouleau ou serpillières'],
      ['mesures-avant-achat', 'Seuils, meubles et station'],
      ['profils-de-logement', 'Quatre situations'],
      ['cout-sur-deux-ans', 'Coût et variantes'],
      ['narwal-alternatives', 'Offres Narwal'],
    ],
  },
  '/en/blog/nettoyeur-vapeur-connecte': {
    label: 'Guide contents', minutes: 13, sections: [
      ['steam-cleaner-models', 'The five models'],
      ['choose-format', 'Choose the format'],
      ['measure-your-space', 'Room and storage checks'],
      ['ownership-cost', 'Running costs'],
      ['surface-routine', 'Cleaning routines'],
    ],
  },
  '/it/blog/test-ninja-foodi-flexdrawer': {
    label: 'Indice della recensione', minutes: 9, sections: [
      ['scheda-af500eu', 'Specifiche del modello'],
      ['ingombro-flexdrawer', 'Ingombro e ventilazione'],
      ['settimana-reale', 'La prova della settimana'],
      ['due-layout', 'FlexDrawer o Dual Zone'],
      ['routine-pulizia', 'Pulizia e ricambi'],
      ['controllo-offerta', 'Verificare il codice dell’offerta'],
    ],
  },
  '/en/blog/ninja-vs-philips-quel-choisir': {
    label: 'Guide contents', minutes: 10, sections: [
      ['dual-basket', 'Four UK models compared'],
      ['one-week-menu', 'Choose with a one-week menu'],
      ['worktop-drawing', 'Worktop and storage'],
      ['baskets-parts-and-running-cost', 'Parts and running costs'],
      ['uk-listing-check', 'Check the UK listing'],
      ['method-and-sources', 'Method and sources'],
    ],
  },
  '/it/blog/ninja-vs-philips-quel-choisir': {
    label: 'Indice del confronto', minutes: 9, sections: NINJA_PHILIPS_IT_SECTIONS,
  },
} satisfies Record<string, { label: string; minutes: number; sections: readonly (readonly [string, string])[] }>

const PROSE_CLASSES = `prose md:prose-lg prose-slate max-w-none
            prose-headings:font-bold prose-headings:tracking-tight
            prose-h2:text-2xl prose-h2:scroll-mt-24 prose-h2:mt-12 prose-h2:mb-4 prose-h2:text-slate-900
            prose-h3:text-xl prose-h3:mt-8 prose-h3:mb-3 prose-h3:text-slate-800
            prose-p:text-slate-600 prose-p:leading-relaxed prose-p:mb-4
            prose-li:text-slate-600
            prose-strong:text-slate-900
            prose-a:text-brand-600 prose-a:font-semibold prose-a:no-underline hover:prose-a:underline
            prose-img:rounded-xl prose-img:shadow-md
            [&_.blog-table-wrap]:my-6 [&_.blog-table-wrap]:-mx-4 md:[&_.blog-table-wrap]:mx-0 [&_.blog-table-wrap]:overflow-x-auto [&_.blog-table-wrap]:rounded-xl md:[&_.blog-table-wrap]:border md:[&_.blog-table-wrap]:border-slate-200 md:[&_.blog-table-wrap]:bg-white md:[&_.blog-table-wrap]:shadow-sm
            [&_.blog-table-wrap]:px-4 md:[&_.blog-table-wrap]:px-0
            [&_.blog-table-wrap_table]:min-w-[560px] [&_.blog-table-wrap_table]:w-full [&_.blog-table-wrap_table]:border-collapse [&_.blog-table-wrap_table]:text-sm
            [&_.blog-table-wrap_thead]:bg-slate-50
            [&_.blog-table-wrap_th]:p-3 [&_.blog-table-wrap_th]:text-left [&_.blog-table-wrap_th]:font-bold [&_.blog-table-wrap_th]:text-slate-900 [&_.blog-table-wrap_th]:text-xs [&_.blog-table-wrap_th]:uppercase [&_.blog-table-wrap_th]:tracking-wider [&_.blog-table-wrap_th]:border-b-2 [&_.blog-table-wrap_th]:border-slate-200 [&_.blog-table-wrap_th]:whitespace-nowrap
            [&_.blog-table-wrap_td]:p-3 [&_.blog-table-wrap_td]:align-top [&_.blog-table-wrap_td]:border-b [&_.blog-table-wrap_td]:border-slate-100 [&_.blog-table-wrap_td]:text-slate-700
            [&_.blog-table-wrap_tr:last-child_td]:border-b-0
            [&_.blog-table-wrap_tbody_tr]:transition-colors hover:[&_.blog-table-wrap_tbody_tr]:bg-slate-50/60
            [&_img]:max-w-full [&_img]:h-auto
            [&_pre]:overflow-x-auto [&_pre]:max-w-full`

export async function generateStaticParams() {
  // Fails the build when a European model the site names has no US or
  // Canadian decision (data/market-models).
  assertMarketCoverage()
  // Only locales the article is actually translated into.
  return LANGUAGES.flatMap((lang) =>
    getAllArticles()
      .filter((article) => article.content[lang])
      .flatMap((article) => [
        { lang, slug: article.slug },
        ...(lang === 'en' ? ARTICLE_OFFER_MARKETS.map((market) => ({ lang, slug: articleOfferVariant(article.slug, market) })) : []),
      ]),
  )
}

export async function generateMetadata({ params }: { params: Promise<{ lang: string; slug: string }> }): Promise<Metadata> {
  const { lang, slug: routeSlug } = await params
  const { slug, market } = parseArticleOfferVariant(routeSlug)
  const article = lang !== 'en' && market ? undefined : getArticleBySlug(slug)
  // Untranslated article in this locale: the page 404s (see below).
  if (!article || !isValidLang(lang) || !article.content[lang]) return {}
  // SERP-sized title/description (≤58 / ≤155 chars) — the on-page H1 and
  // excerpt stay as written.
  const seo = BLOG_SEO_META[slug]?.[lang]
  const title = seo?.title ?? `${article.title[lang]} | Home Nura`
  const description = seo?.description ?? article.excerpt[lang]
  const heroRaw = article.images[0]?.src
  const heroImage = heroRaw
    ? heroRaw.startsWith('http')
      ? heroRaw
      : `${BASE_URL}${heroRaw}`
    : undefined
  const heroAlt = article.images[0]?.alt[lang] || article.images[0]?.alt.fr

  return buildPageMetadata({
    lang: lang,
    path: `/blog/${slug}`,
    title,
    description,
    image: heroImage,
    imageAlt: heroAlt,
    type: 'article',
    publishedTime: article.datePublished,
    modifiedTime: editorialModifiedIso(`/blog/${slug}`, lang, article.dateModified),
    authors: [getAuthor(lang).name],
  })
}

export default async function BlogArticlePage({ params }: { params: Promise<{ lang: string; slug: string }> }) {
  const { lang, slug: routeSlug } = await params
  const { slug, market } = parseArticleOfferVariant(routeSlug)
  const article = lang !== 'en' && market ? undefined : getArticleBySlug(slug)
  // Never serve the French text under another locale's URL: that would be a
  // cross-locale duplicate indexed with a self-canonical.
  if (!article || !isValidLang(lang) || !article.content[lang]) notFound()

  const modifiedIso = editorialModifiedIso(`/blog/${slug}`, lang, article.dateModified)
  const baseFaq = lang === 'it' ? AIRFRYER_ARTICLE_FAQS_IT[slug] ?? article.faq : lang === 'fr' ? DOMOTIQUE_ARTICLE_FAQS_FR[slug] ?? AIRFRYER_ARTICLE_FAQS_FR[slug] ?? article.faq : lang === 'en' ? AIRFRYER_ARTICLE_FAQS_EN[slug] ?? article.faq : article.faq
  const editorialPath = `/blog/${slug}`
  const searchFaq = getUkSearchIntent(editorialPath, lang)?.faq.map(({ question, answer }) => ({
    question: { en: question },
    answer: { en: answer },
  })) ?? []
  const articleFaq: FAQItem[] = [...searchFaq, ...(baseFaq ?? [])]
  const editorialLead = lang === 'it' ? AIRFRYER_ARTICLE_LEADS_IT[slug] : lang === 'fr' ? DOMOTIQUE_ARTICLE_LEADS_FR[slug] : lang === 'en' ? AIRFRYER_ARTICLE_LEADS_EN[slug] : undefined
  const dict = await getDictionary(lang)
  const related = getRelatedArticles(article)
  const recommendations = getArticleRecommendations(article, lang)
  const articleModels = getArticleAffiliateModels(article, lang)
  const energyExample = lang === 'en' && slug === 'heissluftfritteuse-stromverbrauch-kosten'
    ? articleModels.find(({ url }) => url)
    : undefined
  const britishAmazon = await requestsBritishAmazon(lang)
  const evidence = comparisonEvidence(`/${lang}${editorialPath}`)
  const ukComparison = britishAmazon && !market ? britishComparison(slug) : null
  const ukDryerVerdict: ArticleVerdict | null = britishAmazon && !market && lang === 'en' && slug === 'waermepumpentrockner-vergleich'
    ? {
      question: 'Which heat pump tumble dryers should UK buyers compare?',
      picks: [
        { model: 'Bosch Series 6 WQG245R2GB', role: '9 kg with self-cleaning condenser', url: ukAmazonSearch('Bosch WQG245R2GB'), why: 'Official UK model, 9 kg, self-cleaning condenser and automatic moisture sensing. Confirm the full code and the available offer.' },
        { model: 'Beko BM3T3822', role: '8 kg alternative', url: ukAmazonSearch('Beko BM3T3822'), why: 'Listed by Beko UK as an 8 kg heat-pump dryer. A smaller rated load may suit households with fewer items.' },
        { model: 'Miele TQ 1000 WP Nova Edition', role: 'Premium laundry care', url: ukAmazonSearch('Miele TQ 1000 WP Nova Edition'), why: 'The exact UK Miele reference has a 9 kg drum and wool and steam programmes. Compare the total purchase cost.' },
      ],
    } : null
  const quickAnswer: ArticleVerdict | null = ukComparison ?? ukDryerVerdict ?? getQuickAnswer(article, lang) ?? (energyExample ? {
    question: 'What should you compare before buying an air fryer?',
    picks: [{
      model: energyExample.name,
      url: energyExample.url,
      role: 'Example from this guide',
      why: 'Compare the energy used for the same portion. If you already own an air fryer, measure a typical cooking cycle before buying a replacement.',
    }],
  } : null)
  const ninjaPhilipsIt = lang === 'it' && slug === 'ninja-vs-philips-quel-choisir'
  const longGuideNav = (LONG_GUIDE_NAV as Partial<Record<string, typeof LONG_GUIDE_NAV[keyof typeof LONG_GUIDE_NAV]>>)[`/${lang}/blog/${slug}`]
  // Put the editorial answer before the purchase cards on these reviewed pages.
  const historyAnswer = slug === 'histoire-evolution-airfryer' && (lang === 'en' || lang === 'fr')
  const costMode = lang !== 'en' ? null
    : slug === 'waermepumpentrockner-vergleich' ? 'dryer'
    : slug === 'comparatif-smart-plugs-mesure-energie' ? 'plug'
    : null
  const paneLocale = slug === 'robot-lave-vitre-comparatif' && (lang === 'en' || lang === 'fr') ? lang : null
  const excerptFirst = Boolean(evidence) || Boolean(paneLocale) || historyAnswer || Boolean(costMode)
    || (slug === 'station-meteo-connectee-comparatif' && ['fr', 'it', 'en', 'de'].includes(lang))
    || (lang === 'fr' && ['capteur-sol-humidite-jardin', 'balance-cuisine-connectee-comparatif'].includes(slug))
    || (lang === 'en' && slug === 'serrure-connectee-guide')
    || (slug === 'ninja-vs-philips-quel-choisir' && ['en', 'nl', 'sv'].includes(lang))
    || (lang === 'en' && slug === 'robot-cuiseur-connecte-comparatif')
    || (slug === 'eclairage-connecte-comparatif' && (lang === 'fr' || lang === 'en'))
  const verdictBeforeImage = quickAnswer !== null && promotesVerdict(lang, slug)
  // These high-click articles gained a lead and a revision line during the December review.
  // Keep the text and dates visible while restoring the previous mobile offer position.
  const compactLead = Boolean(evidence) || (lang === 'it' && slug === 'station-meteo-connectee-comparatif')
    || (lang === 'en' && ['robot-cuiseur-connecte-comparatif', 'waermepumpentrockner-vergleich'].includes(slug))
  const updatedLabel = ({
    fr: 'Mis à jour le', de: 'Aktualisiert am', es: 'Actualizado el', it: 'Aggiornato il',
    nl: 'Bijgewerkt op', pl: 'Zaktualizowano', sv: 'Uppdaterad',
  } as Partial<Record<string, string>>)[lang] ?? 'Updated'
  const updatedInHeader = ninjaPhilipsIt || (verdictBeforeImage && modifiedIso !== article.datePublished)
  // Ranked verdict as an ItemList so engines and AI assistants can lift it.
  const quickAnswerSchema = quickAnswer && {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: quickAnswer.question,
    itemListOrder: 'https://schema.org/ItemListOrderAscending',
    itemListElement: quickAnswer.picks.map((pick, i) => {
      const product = ninjaPhilipsIt ? NINJA_PHILIPS_IT_PRODUCTS[pick.model] : undefined
      const image = pick.photo ? { image: buildProductImageObject(pick.photo, lang) } : {}
      // No Product node: without a verified offer, review or rating Google flags it as invalid
      // (Search Console, 16/12/2026). The checked reference stays in the list item's text.
      return {
        '@type': 'ListItem',
        position: i + 1,
        name: product ? `${pick.model} (${product.brand} ${product.mpn}) — ${pick.role}` : `${pick.model} — ${pick.role}`,
        ...(product ? { description: pick.why } : {}),
        ...image,
      }
    }),
  }
  const catalog = recommendations?.kind === 'catalog' ? recommendations.products : []
  const cited = recommendations?.kind === 'models' ? recommendations.models : []
  const [prices, coolblue] = await Promise.all([
    // An English article can serve several markets. Never attach a UK
    // price or product link to a non-GB recommendation.
    lang === 'en' && (!britishAmazon || market) ? new Map() : editorialAmazonOffers(`/${lang}/blog/${slug}`, lang, [
      ...articleModels,
      ...cited,
      ...catalog.map((product) => ({ name: product.title, url: product.url })),
      ...(quickAnswer?.picks ?? []).map((pick) => ({ name: pick.model, url: pick.url })),
    ]),
    coolblueOffersForPage(lang, [
      ...cited.map(({ name }) => name),
      ...catalog.map(({ title, asin }) => ({ name: title, asin })),
      ...(quickAnswer?.picks ?? []).map(({ model }) => model),
    ]),
  ])
  const showOffer = (name: string, url: string) => editorialAmazonOffer(prices, name, url)
  const topProducts = catalog.map((product) => {
    const offer = showOffer(product.title, product.url)
    return offer ? { ...product, url: offer.href, asin: offer.asin, amazonOffer: offer } : product
  })
  const citedModels = cited.map((model) => {
    const offer = showOffer(model.name, model.url)
    return offer ? { ...model, url: offer.href, amazonOffer: quickAnswer?.picks.some((pick) => pick.model === model.name) ? undefined : offer } : model
  })
  const verdictPicks = (quickAnswer?.picks ?? []).map((pick) => {
    const offer = showOffer(pick.model, pick.url)
    return { ...pick, url: offer?.href ?? pick.url, amazonOffer: offer }
  })
  const affiliateModels = articleModels.map((model) => {
    const offer = showOffer(model.name, model.url)
    return offer ? { ...model, url: offer.href, asin: offer.asin } : model
  })
  const seeAllHref = recommendations?.kind !== 'catalog' || recommendations.source === 'airfryers'
    ? `/${lang}/guides/airfryers`
    : `/${lang}/cuisine-connectee/${recommendations.source}`
  const firstVerdictOffer = verdictBeforeImage && verdictPicks.find(({ url }) => url)
  const stickyProduct = firstVerdictOffer
    ? { asin: firstVerdictOffer.amazonOffer?.asin ?? '', title: firstVerdictOffer.model, url: firstVerdictOffer.url }
    : topProducts[0] ?? (citedModels[0] && { asin: showOffer(cited[0].name, cited[0].url)?.asin ?? '', title: citedModels[0].name, url: citedModels[0].url })
  const pillarSilo = getMetaSilo(article.pillar)
  const title = article.title[lang] || article.title.fr
  const rawContent = article.content[lang]
  // Buy links where the text names one of the article's own models:
  // in-text CTAs after h2 sections, model names in comparison tables.
  const regionalGroups = (names: readonly string[]) => market
    ? [{ market, offers: regionalArticleOffers(names, market) }]
    : undefined
  const quickAnswerOffers = quickAnswer && market
    ? regionalGroups((getQuickAnswer(article, market)?.picks ?? quickAnswer.picks).map(({ model }) => model))
    : undefined
  const capacityComparison = verdictBeforeImage && lang !== 'en'
    ? (quickAnswer?.picks ?? []).flatMap(({ model }) => {
        const product = topProducts.find(({ title, capacity }) => title === model && capacity)
        return product ? [product] : []
      })
    : []
  const verdict = quickAnswer && (
    <>
      <script type="application/ld+json" suppressHydrationWarning dangerouslySetInnerHTML={{ __html: JSON.stringify(quickAnswerSchema) }} />
      <QuickAnswer question={quickAnswer.question} picks={verdictPicks} lang={lang} placement="quick_answer"
        offers={coolblue} regionalOffers={quickAnswerOffers ?? undefined} priorityOffer={verdictBeforeImage} />
    </>
  )
  const ctaNames = topProducts.length > 0
    ? topProducts.map(({ asin, title }) => affiliateModels.find((item) => item.asin === asin)?.name ?? title)
    : citedModels.map(({ name }) => name)
  const inlineOffers = regionalGroups(topProducts.length > 0 ? ctaNames.slice(0, 1) : ctaNames)
  const bottomOffers = regionalGroups(ctaNames)
  const stickyOffers = (verdictBeforeImage && quickAnswerOffers?.some(({ offers }) => offers.length)) ? quickAnswerOffers : bottomOffers
  const affiliateContent = enrichArticleHtml(rawContent, affiliateModels, lang, market)
  const enrichedContent = britishAmazon
    ? britishAmazonArticleHtml(affiliateContent, affiliateModels)
    : affiliateContent
  // US / Canada: some models the article discusses are sold in Europe only.
  const availabilityNotice = marketAvailabilityNotice(article, lang, {
    picksAbove: quickAnswer !== null,
    html: rawContent,
    models: affiliateModels,
  })
  // Wrap tables in a scrollable container so they scroll horizontally on mobile
  // without breaking the table layout algorithm (`display: block` shrinks cells).
  const content = enrichedContent.replace(
    /<table(\s[^>]*)?>/gi,
    '<div class="blog-table-wrap" tabindex="0"><table$1>'
  ).replace(/<\/table>/gi, '</table></div>')
  const [contentBeforeCta, contentAfterCta] = splitBeforeNthH2(content, 2)
  const excerpt = article.excerpt[lang] || article.excerpt.fr
  const summary = <p className={`text-lg sm:text-xl text-slate-600 leading-relaxed ${compactLead ? 'mb-4' : 'mb-6'}`}>{excerpt}</p>
  const categoryLabel = CATEGORIES[article.category]?.[lang] || CATEGORIES[article.category]?.fr

  // Normalize the hero image to an absolute URL (required for Article rich results).
  const heroImageRaw = article.images[0]?.src
  const heroImage = heroImageRaw
    ? (heroImageRaw.startsWith('http') ? heroImageRaw : `${BASE_URL}${heroImageRaw}`)
    : `${BASE_URL}/og-image.png`
  const heroImageAlt = article.images[0]?.alt[lang] || article.images[0]?.alt.fr || title

  const articleSchema = buildArticleSchema({
    lang,
    path: `/blog/${slug}`,
    title,
    description: excerpt,
    image: heroImage,
    imageAlt: heroImageAlt,
    datePublished: article.datePublished,
    dateModified: modifiedIso,
    // Not ReviewArticle: that type requires an itemReviewed we don't model.
    articleType: 'Article',
    articleSection: categoryLabel,
    wordCount: content.replace(/<[^>]+>/g, '').split(/\s+/).length,
  })

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: dict.breadcrumb_home || 'Home', item: `${BASE_URL}/${lang}` },
      { '@type': 'ListItem', position: 2, name: 'Blog', item: `${BASE_URL}/${lang}/blog` },
      // No category level: categories have no URL of their own.
      { '@type': 'ListItem', position: 3, name: title, item: `${BASE_URL}/${lang}/blog/${slug}` },
    ],
  }

  // Describe the visible FAQ; structured data does not guarantee visibility.
  const faqSchema = articleFaq && articleFaq.length > 0 ? {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: articleFaq.map((faq: FAQItem) => ({
      '@type': 'Question',
      name: faq.question[lang] || faq.question.fr,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer[lang] || faq.answer.fr,
      },
    })),
  } : null

  const faqTitle: Record<string, string> = {
    fr: 'Questions fréquentes',
    en: 'Frequently asked questions',
    de: 'Häufig gestellte Fragen',
    es: 'Preguntas frecuentes',
    it: 'Domande frequenti',
    nl: 'Veelgestelde vragen',
    pl: 'Najczęstsze pytania',
    sv: 'Vanliga frågor',
    us: 'Frequently asked questions',
    ca: 'Frequently Asked Questions',
  }

  const dateFormatted = new Date(article.datePublished).toLocaleDateString(
    BCP47_LOCALE[lang], { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }
  )
  const modifiedFormatted = new Date(modifiedIso).toLocaleDateString(
    BCP47_LOCALE[lang], { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }
  )

  return (
    <div className="min-h-screen bg-[#FBFBFD] text-slate-900 font-sans overflow-x-clip">
      <script type="application/ld+json" suppressHydrationWarning dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />
      <script type="application/ld+json" suppressHydrationWarning dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      {faqSchema && (
        <script type="application/ld+json" suppressHydrationWarning dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      )}
      <Navbar currentLang={lang} />

      <main id="main">
      <article className={`max-w-3xl mx-auto px-6 ${compactLead ? 'pt-4 pb-12 md:pt-8' : 'py-12'}`}>
        {/* Breadcrumb */}
        <nav className={`flex items-center gap-2 text-sm text-slate-500 flex-wrap ${compactLead ? 'mb-3 md:mb-5' : 'mb-8'}`}>
          <Link href={`/${lang}`} className="inline-flex min-h-11 items-center hover:text-brand-600 transition-colors">{dict.breadcrumb_home || 'Home'}</Link>
          <span aria-hidden="true"><ChevronRight className="h-3.5 w-3.5 text-slate-400" /></span>
          <Link href={`/${lang}/blog`} className="inline-flex min-h-11 items-center hover:text-brand-600 transition-colors">Blog</Link>
          <span aria-hidden="true"><ChevronRight className="h-3.5 w-3.5 text-slate-400" /></span>
          <span className="text-slate-600">{categoryLabel}</span>
        </nav>

        {/* Header */}
        <header className="mb-10">
          <div className={`flex flex-wrap items-center gap-x-3 gap-y-1 ${compactLead ? 'mb-2' : 'mb-4'}`}>
            <span className="inline-block rounded-full bg-brand-50 px-3 py-1 text-xs font-bold text-brand-600">{categoryLabel}</span>
            {updatedInHeader && (
              <span className="text-sm text-slate-600">{updatedLabel} <time dateTime={modifiedIso}>{modifiedFormatted}</time></span>
            )}
          </div>
          <h1 className={`text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight leading-tight ${compactLead ? 'mb-3' : 'mb-5'}`}>{title}</h1>
          {excerptFirst && summary}
          {verdictBeforeImage && verdict}
          {!excerptFirst && summary}
          {evidence && (
            <a href={'#' + evidence[0]} className="inline-flex min-h-11 items-center text-sm font-semibold text-brand-700 underline underline-offset-4">
              {evidence[1]}
            </a>
          )}
          {verdictBeforeImage && <ArticleCapacityComparison lang={lang} products={capacityComparison} picks={verdictPicks} />}

          {/* Meta */}
          <div className="flex flex-wrap items-center gap-4 text-sm text-slate-500 border-t border-b border-slate-100 py-4">
            <AuthorByline lang={lang} />
            <span>{lang === 'fr' ? 'Publié le' : lang === 'de' ? 'Veröffentlicht am' : lang === 'es' ? 'Publicado el' : lang === 'it' ? 'Pubblicato il' : lang === 'nl' ? 'Gepubliceerd op' : lang === 'pl' ? 'Opublikowano' : lang === 'sv' ? 'Publicerad' : lang === 'us' ? 'Published' : lang === 'ca' ? 'Published' : 'Published'} <time dateTime={article.datePublished}>{dateFormatted}</time></span>
            {!updatedInHeader && modifiedIso !== article.datePublished && (
              <span>{updatedLabel} <time dateTime={modifiedIso}>{modifiedFormatted}</time></span>
            )}
            <span>{longGuideNav?.minutes ?? article.readingTime} min {lang === 'fr' ? 'de lecture' : lang === 'de' ? 'Lesezeit' : lang === 'es' ? 'de lectura' : lang === 'it' ? 'di lettura' : lang === 'nl' ? 'leestijd' : lang === 'pl' ? 'czytania' : lang === 'sv' ? 'läsning' : lang === 'us' ? 'read' : lang === 'ca' ? 'read' : 'read'}</span>
          </div>
        </header>

        {/* Hero Image */}
        {editorialLead && (
          <section aria-label={lang === 'it' ? 'In breve' : lang === 'fr' ? 'En bref' : 'In brief'} className="mb-8 rounded-2xl border border-brand-100 bg-brand-50 p-6">
            <p className="text-lg leading-relaxed text-slate-800">{editorialLead}</p>
          </section>
        )}

        {article.images[0] && (
          <div className="relative w-full aspect-video rounded-2xl overflow-hidden mb-10 bg-slate-100">
            <Image
              src={article.images[0].src}
              alt={article.images[0].alt[lang] || article.images[0].alt.fr}
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 720px"
              priority={!verdictBeforeImage}
            />
          </div>
        )}

        {!verdictBeforeImage && verdict}
        {availabilityNotice && <MarketAvailabilityNotice text={availabilityNotice} />}
        {longGuideNav && (
          <nav aria-label={longGuideNav.label} className="mb-8 rounded-xl border border-slate-200 bg-white p-4">
            <ol className="grid gap-x-6 text-sm sm:grid-cols-2">
              {longGuideNav.sections.map(([anchor, label]) => (
                <li key={anchor}>
                  <a href={'#' + anchor} className="inline-flex min-h-11 items-center gap-2 font-semibold text-brand-700 underline-offset-2 hover:underline">
                    {label}
                  </a>
                </li>
              ))}
            </ol>
          </nav>
        )}

        <UkSearchIntent path={editorialPath} lang={lang} />

        {/* Article Content — product block after the 2nd h2, not after the FAQ */}
        <div className={PROSE_CLASSES} dangerouslySetInnerHTML={{ __html: contentBeforeCta }} />
        {paneLocale && <WindowSizeCheck lang={paneLocale} />}
        {costMode && <RunningCost mode={costMode} />}
        <RegionalArticleOffers groups={inlineOffers} placement="product_block" surface="after-h2">
          <ArticleModelLinks models={citedModels} lang={lang} offers={coolblue} id="article-products" />
          {topProducts.length > 0 && (
            <ArticleProductCTA products={topProducts.slice(0, 1)} lang={lang} variant="inline" seeAllHref={seeAllHref} offers={coolblue} />
          )}
        </RegionalArticleOffers>
        {contentAfterCta && <div className={PROSE_CLASSES} dangerouslySetInnerHTML={{ __html: contentAfterCta }} />}

        {britishAmazon && slug === 'nettoyeur-vapeur-connecte' && (
          <section aria-labelledby="steam-spot-cleaner" className="my-8 rounded-xl border border-slate-200 bg-white p-5">
            <h2 id="steam-spot-cleaner" className="text-xl font-bold text-slate-950">For upholstery stains rather than whole floors</h2>
            <p className="my-3 text-slate-700">The BISSELL SpotClean HydroSteam 3689E is a portable extractor. It collects dirty liquid in a separate tank and is intended for compatible upholstery and carpets, as described in the <a className="underline" href="https://www.bissell.co.uk/akeneo_cdn/BUN3689E/bis_user_guide#page=1">BISSELL manual</a>. Check the fabric care label and the instructions for the chosen mode.</p>
            <AffiliateLink href={ukAmazonSearch('BISSELL SpotClean HydroSteam 3689E')} asin="" productName="BISSELL SpotClean HydroSteam 3689E"
              lang="en" position={1} location="article_bottom" placement="product_block" surface="bottom" preserveLabel
              className="inline-flex min-h-11 items-center rounded-full bg-brand-600 px-4 text-sm font-bold text-white">
              Search Amazon UK for the 3689E
            </AffiliateLink>
          </section>
        )}

        <ChristmasGiftArticleLink lang={lang} slug={slug} />

        {/* FAQ Section */}
        {articleFaq && articleFaq.length > 0 && (
          <section className="mt-12 mb-8">
            <h2 className="text-2xl font-bold text-slate-900 mb-6">{faqTitle[lang] || faqTitle.fr}</h2>
            <div className="space-y-4">
              {articleFaq.map((faq: FAQItem, idx: number) => (
                <details key={idx} className="group bg-white border border-slate-200 rounded-xl shadow-sm" open={idx === 0}>
                  <summary className="flex items-center justify-between cursor-pointer p-5 text-left font-semibold text-slate-900 hover:text-brand-600 transition-colors">
                    <span>{faq.question[lang] || faq.question.fr}</span>
                    <svg className="w-5 h-5 flex-shrink-0 ml-4 text-slate-400 group-open:rotate-180 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
                  </summary>
                  <div className="px-5 pb-5 text-slate-600 leading-relaxed border-t border-slate-100 pt-4">{faq.answer[lang] || faq.answer.fr}</div>
                </details>
              ))}
            </div>
          </section>
        )}

        {/* Pillar Link */}
        <div className="mt-12 p-6 bg-gradient-to-br from-brand-50 to-accent-50 rounded-2xl border border-brand-100">
          <p className="text-sm font-bold text-brand-900 mb-2">
            {lang === 'fr' ? 'Article issu de notre guide complet' : lang === 'de' ? 'Artikel aus unserem umfassenden Ratgeber' : lang === 'es' ? 'Artículo de nuestra guía completa' : lang === 'it' ? 'Articolo dalla nostra guida completa' : lang === 'nl' ? 'Artikel uit onze complete gids' : lang === 'pl' ? 'Artykuł z naszego kompletnego poradnika' : lang === 'sv' ? 'Artikel ur vår stora guide' : lang === 'us' ? 'From our complete guide' : lang === 'ca' ? 'Article from our comprehensive guide' : 'Article from our comprehensive guide'}
          </p>
          <Link href={`/${lang}/${article.pillar}`} className="inline-flex min-h-11 items-center text-brand-700 font-bold hover:underline text-lg">
            {pillarSilo
              ? `${pillarSilo.title[lang] ?? pillarSilo.title.fr} →`
              : lang === 'fr' ? 'Voir le guide complet des airfryers 2026 →' : lang === 'de' ? 'Zum kompletten Airfryer-Ratgeber 2026 →' : lang === 'es' ? 'Ver la guía completa de freidoras 2026 →' : lang === 'it' ? 'Vai alla guida completa 2026 →' : lang === 'nl' ? 'Naar de complete airfryer-gids 2026 →' : lang === 'pl' ? 'Zobacz kompletny poradnik po frytkownicach beztłuszczowych 2026 →' : lang === 'sv' ? 'Se hela airfryerguiden 2026 →' : lang === 'us' ? 'See the complete 2026 air fryer guide →' : lang === 'ca' ? 'See the complete air fryer guide 2026 →' : 'See the complete air fryer guide 2026 →'}
          </Link>
        </div>

        {/* Product Recommendations CTA */}
        <RegionalArticleOffers groups={bottomOffers} placement="product_block" surface="bottom">
          {topProducts.length > 0 && (
            <ArticleProductCTA products={topProducts} lang={lang} variant="bottom" seeAllHref={seeAllHref} offers={coolblue} />
          )}
          <ArticleModelLinks models={citedModels} lang={lang} offers={coolblue} surface="bottom" />
        </RegionalArticleOffers>
        {!market && stickyProduct && <ArticleStickyBuyBar product={stickyProduct} lang={lang} offers={coolblue[stickyProduct.title]} />}
        {stickyOffers?.map(({ market, offers: [offer] }) => offer && (
          <ArticleStickyBuyBar key={market} market={market} lang={lang}
            product={{ asin: '', title: offer.name, url: offer.url }} />
        ))}
        <AffiliateClickTracker lang={lang} />

        {lang === 'en' && !market && <ShellyUkOffers path={editorialPath} />}
        {lang === 'fr' && slug === 'comparatif-robot-aspirateur-laveur' &&
          <DecemberFeedOfferCards programme="narwalFr" page={'/fr' + editorialPath} exclude={['Narwal Freo Z Ultra']} />}
        {lang === 'nl' && <NarwalNlOption path={editorialPath} />}

        {/* Related Articles */}
        {related.length > 0 && (
          <section className="mt-16 border-t border-slate-100 pt-12">
            <h2 className="text-2xl font-bold mb-8">
              {lang === 'fr' ? 'Articles connexes' : lang === 'de' ? 'Verwandte Artikel' : lang === 'es' ? 'Artículos relacionados' : lang === 'it' ? 'Articoli correlati' : lang === 'nl' ? 'Gerelateerde artikelen' : lang === 'pl' ? 'Powiązane artykuły' : lang === 'sv' ? 'Relaterade artiklar' : lang === 'us' ? 'Related articles' : lang === 'ca' ? 'Related Articles' : 'Related Articles'}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {related.map(r => (
                <Link
                  key={r.slug}
                  href={`/${lang}/blog/${r.slug}`}
                  className="group flex gap-4 p-4 bg-white rounded-2xl border border-slate-200 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition duration-200"
                >
                  {r.images[0] && (
                    <div className="w-20 h-20 flex-shrink-0 relative rounded-lg overflow-hidden bg-slate-100">
                      <Image src={r.images[0].src} alt={r.images[0].alt[lang] || r.images[0].alt.fr} fill className="object-cover" sizes="80px" loading="lazy" />
                    </div>
                  )}
                  <div>
                    <span className="text-xs text-slate-500">{r.readingTime} min</span>
                    <h3 className="text-sm font-bold text-slate-900 mt-1 group-hover:text-brand-600 transition-colors line-clamp-2">
                      {r.title[lang] || r.title.fr}
                    </h3>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}
      </article>
      </main>

      {/* Footer */}
      <SiteFooter
        currentLang={lang}
        variant="compact"
      />

      <CookieBanner lang={lang} dict={{ cookie_banner_text: dict.cookie_banner_text, cookie_accept: dict.cookie_accept, cookie_reject: dict.cookie_reject, cookie_learn_more: dict.cookie_learn_more }} />
    </div>
  )
}
