import type { CoolblueOffers } from '@/lib/merchant-offers/types'
import QuickAnswer from '@/components/QuickAnswer'
import type { CategoryPick } from '@/lib/catalog/category-guides'
import type { NorthAmericanMarket } from '@/lib/market-models/config'
import AffiliateLink from '@/components/AffiliateLink'
import AmazonDatedPrice from '@/components/AmazonDatedPrice'
import AmazonDisclosure from '@/components/AmazonDisclosure'
import ArticleStickyBuyBar from '@/components/ArticleStickyBuyBar'
import { marketPickUrl } from '@/lib/market-pages/picks'
import { pickId, pickName } from '@/lib/pick-names'
import EmmaMattresses from '@/components/market-pages/EmmaMattresses'
import FaqSection from '@/components/FaqSection'
import Navbar from '@/components/Navbar'
import { SiteFooter } from '@/components/ui'
import type { DatedAmazonOffer } from '@/lib/amazon-creators/price'
import { relatedLinks } from '@/lib/market-pages/data'
import { marketHubOf } from '@/lib/market-pages/switch'
import type { MarketPage } from '@/lib/market-pages/types'
import ComparisonTable from './ComparisonTable'
import { AnswerBox, IndependentTesters, JsonLd, PageHeader, Ranking, RelatedLinks, Sections, Sources } from './PageParts'
import PickCards from './PickCards'

const PARTNER_GUIDES = new Set([
  '/fr/guides/narwal-flow-freo-z10-ultra-flow-2',
  '/fr/guides/eufy-solocam-s340-e340-s3-pro',
  '/fr/guides/station-meteo-vevor',
  '/de/vs/delonghi-magnifica-evo-oder-philips-3300',
  '/de/vs/anker-solix-solarbank-3-oder-c1000-gen-2',
])

const EARLY_MARKET_PICKS = new Set([
  ...PARTNER_GUIDES,
  '/es/guides/brasero-electrico',
  '/en/guides/best-electric-heaters-uk',
  '/fr/guides/aspirateur-laveur',
  '/fr/guides/couverture-chauffante',
])

interface MarketPageViewProps {
  coolblue?: CoolblueOffers
  page: MarketPage
  regional?: { market: NorthAmericanMarket; picks: CategoryPick[] }
  amazonOffers?: ReadonlyMap<string, DatedAmazonOffer>
  /** Store-neutral CTA ("View on Amazon"), the dictionary's buy_button. */
  buyLabel: string
  /** FAQ heading, the dictionary's faq_title. */
  faqTitle: string
}

/**
 * A market page, "answer first" (study § 2.6.3): header with the update
 * date and the pen name → the answer in 40–70 words → the picks (a duel
 * side by side) → the comparison table, within the first two phone
 * screens → why this ranking → the sections → independent testers (no
 * buy button there) → FAQ (FAQPage) → sources → related pages.
 */
export default function MarketPageView({ page, buyLabel, faqTitle, amazonOffers, regional, coolblue }: MarketPageViewProps) {
  const thermomixDuel = page.locale === 'de' && page.slug === 'thermomix-oder-monsieur-cuisine'
  const partnerGuide = PARTNER_GUIDES.has('/' + page.locale + page.path)
  const featured = thermomixDuel ? page.picks.find((pick) => pick.asin)
    : !regional && EARLY_MARKET_PICKS.has('/' + page.locale + page.path) ? page.picks[0] : undefined
  const name = featured ? pickName(featured) : ''
  const offer = featured ? amazonOffers?.get(pickId(featured)) : undefined
  const href = featured ? offer?.href ?? marketPickUrl(featured, page.locale) : ''
  const asin = offer?.asin ?? featured?.asin ?? ''
  return (
    <div className="min-h-screen overflow-x-clip bg-white">
      <JsonLd page={page} />
      {/* The other versions lack this page: the country selector sends them to its main hub. */}
      <Navbar currentLang={page.locale} marketHub={marketHubOf(page)} />
      <main id="main" data-market-page={page.type}>
        <PageHeader page={page} />
        <AnswerBox page={page}>
          {featured && href && (
            <div className="mt-2">
              <p className="text-sm font-bold text-slate-900">{name}</p>
              <AffiliateLink
                coolblue={coolblue?.[name]}
                href={href} asin={asin} productName={name} manufacturerUrl={featured.manufacturerUrl}
                position={1} lang={page.locale} location="category_picks" placement="quick_answer" surface="market_page"
                ariaLabel={buyLabel + ': ' + name}
                className="mt-1 inline-flex min-h-11 items-center rounded-full bg-brand-600 px-4 text-sm font-bold text-white"
              >{buyLabel} →</AffiliateLink>
              <AmazonDatedPrice offer={offer} />
              {partnerGuide && (
                <p className="mt-2 text-xs text-slate-700">
                  {page.locale === 'fr'
                    ? 'Sans fiche Amazon confirmée, le bouton lance une recherche du modèle. Chaque prix est celui du vendeur indiqué. Vérifiez le contenu du pack.'
                    : 'Ohne bestätigte Amazon-Produktseite öffnet die Schaltfläche eine Modellsuche. Preise gelten jeweils beim genannten Händler. Prüfen Sie den Lieferumfang.'}
                </p>
              )}
              <AmazonDisclosure lang={page.locale} className="mt-1 text-xs text-slate-600" />
            </div>
          )}
        </AnswerBox>
        {regional && (
          <div className="mx-auto max-w-6xl px-4 md:px-6" data-regional-market={regional.market}>
            {regional.picks.length > 0 ? (
              <QuickAnswer lang={page.locale} picks={regional.picks} placement="quick_answer" surface="market_page"
                question={regional.market === 'us' ? 'Buying in the United States?' : 'Buying in Canada?'} />
            ) : (
              <p className="rounded-xl border border-slate-200 bg-slate-50 p-4 text-sm text-slate-700">
                The models compared below are UK versions. We have no verified buying option for this guide in {regional.market === 'us' ? 'the United States' : 'Canada'}.
              </p>
            )}
          </div>
        )}
        <PickCards coolblue={coolblue} page={page} buyLabel={buyLabel} amazonOffers={amazonOffers} showAmazon={!regional} />
        <ComparisonTable coolblue={coolblue} page={page} buyLabel={buyLabel} amazonOffers={amazonOffers} showAmazon={!regional} />
        <Ranking page={page} />
        <Sections page={page} contentsLabel={partnerGuide ? (page.locale === 'de' ? 'Inhaltsverzeichnis' : 'Sommaire du guide') : thermomixDuel ? 'Inhaltsverzeichnis' : page.slug === 'couverture-chauffante' && page.locale === 'fr' ? 'Sommaire du guide' : page.slug === 'brasero-electrico' && page.locale === 'es' ? 'Índice de la guía' : undefined} />
        {page.locale === 'it' && page.slug === 'scaldasonno-coperta-elettrica' && <EmmaMattresses />}
        <IndependentTesters page={page} />
        {page.faq.length > 0 && (
          <div id="faq" className="scroll-mt-24">
            <FaqSection faqs={page.faq.map((f) => ({ question: f.q, answer: f.a }))} title={faqTitle} />
          </div>
        )}
        <Sources page={page} />
        <RelatedLinks page={page} links={relatedLinks(page)} />
        {href && !thermomixDuel && <ArticleStickyBuyBar lang={page.locale} product={{ title: name, url: href, asin }} />}
      </main>
      <SiteFooter currentLang={page.locale} />
    </div>
  )
}
