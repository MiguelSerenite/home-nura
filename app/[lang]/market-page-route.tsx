/**
 * Shared route of the market pages (lib/market-pages): duels at
 * /{lang}/vs/{slug}, guides at /{lang}/guides/{slug} (the static guide
 * folders beside it keep their URLs: Next.js prefers static segments) and
 * news at /{lang}/news/{slug}. Each page exists in the locale that owns
 * it only; every other locale or slug is a 404 (dynamicParams = false in
 * each route file).
 */

import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { editorialAmazonOffer, editorialAmazonOffers } from '@/lib/amazon-creators/editorial'
import { hasEditorialAmazonPrices } from '@/lib/amazon-creators/editorial-cohort'
import { marketPageHref } from '@/lib/market-pages/data'
import { marketPickUrl } from '@/lib/market-pages/picks'
import { pickId, pickName } from '@/lib/pick-names'
import MarketPageView from '@/components/market-pages/MarketPageView'
import type { MarketPageType } from '@/lib/market-pages/config'
import { marketPageMetadata, marketPageStaticParams, resolveMarketPage } from '@/lib/market-pages/routes'
import { getDictionary } from './dictionaries'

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
      const models = hasEditorialAmazonPrices(path) ? page.picks.map((pick) => ({
        id: pickId(pick), name: pickName(pick), url: marketPickUrl(pick, page.locale),
      })) : []
      const verified = await editorialAmazonOffers(path, page.locale, models)
      const amazonOffers = new Map(models.flatMap(({ id, name, url }) => {
        const offer = editorialAmazonOffer(verified, name, url)
        return offer ? [[id, offer] as const] : []
      }))
      return <MarketPageView page={page} buyLabel={dict.buy_button} faqTitle={dict.faq_title} amazonOffers={amazonOffers} />
    },
  }
}
