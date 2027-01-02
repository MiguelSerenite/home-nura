/**
 * Shared route of the market pages (lib/market-pages): duels at
 * /{lang}/vs/{slug}, guides at /{lang}/guides/{slug} (the static guide
 * folders beside it keep their URLs: Next.js prefers static segments) and
 * news at /{lang}/news/{slug}. Each page exists in the locale that owns
 * it only; every other locale or slug is a 404 (dynamicParams = false in
 * each route file).
 */

import { connection } from 'next/server'
import { coolblueOffersForPage } from '@/lib/merchant-offers/coolblue'
import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { editorialAmazonOffer, editorialAmazonOffers } from '@/lib/amazon-creators/editorial'
import { hasEditorialAmazonPrices } from '@/lib/amazon-creators/editorial-cohort'
import { getCategoryGuides } from '@/lib/catalog/category-guides'
import { getCatalogEntries } from '@/lib/category-catalog/data'
import { getStaticProducts } from '@/lib/products'
import { hasMarketDecision, marketDecision, marketModelUrl } from '@/lib/market-models'
import { northAmericanOfferMarket } from '@/lib/request-country'
import { marketPageHref } from '@/lib/market-pages/data'
import { marketPickUrl } from '@/lib/market-pages/picks'
import { pickId, pickName } from '@/lib/pick-names'
import MarketPageView from '@/components/market-pages/MarketPageView'
import type { MarketPageType } from '@/lib/market-pages/config'
import { marketPageMetadata, marketPageStaticParams, resolveMarketPage } from '@/lib/market-pages/routes'
import { getDictionary } from './dictionaries'

// These guides compare UK references. Keep their editorial tables and show
// any verified local recommendations in a separate buying block.
const REGIONAL_CATEGORIES: Readonly<Record<string, string>> = {
  'best-electric-heaters-uk': 'chauffages-appoint',
  'ninja-vs-tower-air-fryer': 'airfryers',
  'shark-vs-dyson-cordless-vacuum': 'aspirateurs-balais',
}

type Params = Promise<{ lang: string; slug: string }>

export function marketPageRoute(type: MarketPageType) {
  return {
    generateStaticParams: () => marketPageStaticParams(type),

    async generateMetadata({ params }: { params: Params }): Promise<Metadata> {
      const { lang, slug } = await params
      const page = resolveMarketPage(lang, type, slug)
      return page ? marketPageMetadata(page) : {}
    },

    async Page({ params }: { params: Params }) {
      const { lang, slug } = await params
      const page = resolveMarketPage(lang, type, slug)
      if (!page) notFound()
      const dict = await getDictionary(page.locale)
      const path = marketPageHref(page)
      const offerMarket = type === 'news' ? undefined : await northAmericanOfferMarket(page.locale)
      const category = REGIONAL_CATEGORIES[page.slug]
      const localPicks = offerMarket ? page.picks.flatMap((pick) => {
        if (!hasMarketDecision(offerMarket, pick.model)) return []
        const { name } = marketDecision(offerMarket, pick.model)
        return name ? [{ model: name, url: marketModelUrl(offerMarket, name) }] : []
      }) : []
      const categoryPicks = offerMarket && category ? (category === 'airfryers'
        ? getStaticProducts(offerMarket).map(({ title, url }) => ({ model: title, url }))
        : [...getCategoryGuides(category, offerMarket).picks,
            ...getCatalogEntries(category, offerMarket).map(({ name, url }) => ({ model: name, url }))]) : []
      const regionalPicks = [...localPicks, ...categoryPicks]
        .filter((pick, index, picks) => pick.url && picks.findIndex(({ model }) => model === pick.model) === index)
        .slice(0, 3)
      const models = !offerMarket && hasEditorialAmazonPrices(path) ? page.picks.map((pick) => ({
        id: pickId(pick), name: pickName(pick), url: marketPickUrl(pick, page.locale),
      })) : []
      const verified = await editorialAmazonOffers(path, page.locale, models)
      const amazonOffers = new Map(models.flatMap(({ id, name, url }) => {
        const offer = editorialAmazonOffer(verified, name, url)
        return offer ? [[id, offer] as const] : []
      }))
      const compareCoffee = path === '/de/vs/delonghi-magnifica-evo-oder-philips-3300'
      if (compareCoffee) await connection()
      const coolblue = compareCoffee ? await coolblueOffersForPage(page.locale,
        page.picks.map((pick) => ({ name: pickName(pick), asin: pick.asin ?? undefined })),
      ) : undefined
      return <MarketPageView page={page} coolblue={coolblue} buyLabel={dict.buy_button} faqTitle={dict.faq_title} amazonOffers={amazonOffers} regional={offerMarket && { market: offerMarket, picks: regionalPicks }} />
    },
  }
}
