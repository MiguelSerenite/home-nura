import { coolblueOffersForPage } from '@/lib/merchant-offers/coolblue'
import { northAmericanOfferMarket } from '@/lib/request-country'
import Navbar from '@/components/Navbar'
import Link from 'next/link'
import type { Metadata } from 'next'
import { buildPageMetadata } from '@/lib/seo'
import Comparator from '@/components/Comparator'
import { getSmartKitchenProducts } from '@/lib/smart-kitchen-products'
import { SectionHero, SiteFooter } from '@/components/ui'
import { resolveLang } from '@/lib/i18n'
import { ChevronRight } from 'lucide-react'


const pageContent: Record<string, {
  title: string
  subtitle: string
  intro: string
  kicker: string
  breadcrumbRoot: string
  breadcrumb: string
}> = {
  fr: {
    kicker: 'Outil de comparaison',
    title: 'Comparateur cuisine connectée',
    subtitle: 'Comparez jusqu\'à 3 modèles côte à côte',
    intro: 'Multicuiseurs, cafetières, balances, thermomètres, prises — sélectionnez les modèles qui vous intéressent et consultez leurs caractéristiques en parallèle. Note Nura, capacité, points forts et limites.',
    breadcrumbRoot: 'Cuisine connectée',
    breadcrumb: 'Comparateur',
  },
  en: {
    kicker: 'Comparison tool',
    title: 'Smart kitchen comparison tool',
    subtitle: 'Compare up to 3 models side by side',
    intro: 'Multicookers, coffee machines, scales, thermometers, smart plugs: pick the models you\'re considering and compare their specs at a glance, with the Nura Score, capacity, pros and cons.',
    breadcrumbRoot: 'Smart kitchen',
    breadcrumb: 'Compare',
  },
  de: {
    kicker: 'Vergleichstool',
    title: 'Produktvergleich smarte Küche',
    subtitle: 'Vergleichen Sie bis zu 3 Modelle nebeneinander',
    intro: 'Multikocher, Kaffeevollautomaten, Küchenwaagen, Fleischthermometer, WLAN-Steckdosen: Wählen Sie die Modelle aus, die Sie interessieren, und sehen Sie Nura Score, Fassungsvermögen, Stärken und Schwächen direkt nebeneinander.',
    breadcrumbRoot: 'Smarte Küche',
    breadcrumb: 'Produktvergleich',
  },
  es: {
    kicker: 'Herramienta de comparación',
    title: 'Comparador de cocina conectada',
    subtitle: 'Compara hasta 3 modelos a la vez',
    intro: 'Ollas, cafeteras, básculas, termómetros y enchufes: elige los modelos que te interesan y consulta sus características una al lado de otra. Nota Nura, capacidad, puntos fuertes y puntos débiles.',
    breadcrumbRoot: 'Cocina conectada',
    breadcrumb: 'Comparador',
  },
  it: {
    kicker: 'Strumento di confronto',
    title: 'Comparatore cucina smart',
    subtitle: 'Confronta fino a 3 modelli fianco a fianco',
    intro: 'Multicooker, macchine da caffè, bilance, termometri, prese smart: scegli i modelli che ti interessano e confrontane le caratteristiche una accanto all\'altra. Punteggio Nura, capacità, punti di forza e limiti.',
    breadcrumbRoot: 'Cucina smart',
    breadcrumb: 'Comparatore',
  },
  nl: {
    kicker: 'Vergelijkingstool',
    title: 'Vergelijker slimme keuken',
    subtitle: 'Vergelijk tot 3 modellen naast elkaar',
    intro: 'Multicookers, koffiemachines, weegschalen, thermometers en slimme stekkers: kies de modellen die je overweegt en zet hun specificaties naast elkaar. Nura Score, capaciteit, sterke punten en minpunten.',
    breadcrumbRoot: 'Slimme keuken',
    breadcrumb: 'Vergelijker',
  },
  pl: {
    kicker: 'Narzędzie porównawcze',
    title: 'Porównywarka urządzeń do inteligentnej kuchni',
    subtitle: 'Porównaj do 3 modeli obok siebie',
    intro: 'Multicookery, ekspresy do kawy, wagi, termometry, inteligentne gniazdka — wybierz modele, które Cię interesują, i porównaj ich parametry obok siebie: Ocena Nura, pojemność, mocne strony i ograniczenia.',
    breadcrumbRoot: 'Inteligentna kuchnia',
    breadcrumb: 'Porównywarka',
  },
  sv: {
    kicker: 'Jämförelseverktyg',
    title: 'Jämförelseverktyg för smart kök',
    subtitle: 'Jämför upp till 3 modeller sida vid sida',
    intro: 'Multikokare, kaffemaskiner, köksvågar, stektermometrar, smarta pluggar – välj de modeller du funderar på och se deras data bredvid varandra. Nura Score, volym, styrkor och svagheter.',
    breadcrumbRoot: 'Smart kök',
    breadcrumb: 'Jämförelseverktyg',
  },
  us: {
    kicker: 'Comparison tool',
    title: 'Smart kitchen comparison tool',
    subtitle: 'Compare up to 3 models side by side',
    intro: 'Multicookers, coffee makers, scales, thermometers, smart plugs — pick the models you\'re considering and line up their specs: Nura Score, capacity, pros and cons.',
    breadcrumbRoot: 'Smart kitchen',
    breadcrumb: 'Compare',
  },
  ca: {
    kicker: 'Comparison tool',
    title: 'Smart kitchen comparison tool',
    subtitle: 'Compare up to 3 models side by side',
    intro: 'Multicookers, coffee makers, scales, thermometers, smart plugs — pick the models you\'re considering and compare their specs at a glance: Nura score, capacity, strengths and trade-offs.',
    breadcrumbRoot: 'Smart kitchen',
    breadcrumb: 'Compare',
  },
}

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params
  const safeLang = resolveLang(lang)
  const c = pageContent[safeLang] || pageContent.fr
  return buildPageMetadata({
    lang: safeLang,
    path: '/cuisine-connectee/comparateur',
    title: `${c.title} | Home Nura`,
    description: c.intro,
  })
}

export default async function SmartKitchenComparatorPage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params
  const safeLang = resolveLang(lang)
  const c = pageContent[safeLang] || pageContent.fr
  const rawProducts = getSmartKitchenProducts((await northAmericanOfferMarket(safeLang)) ?? safeLang)
  const offers = await coolblueOffersForPage(safeLang, rawProducts.map(({ title, asin }) => ({ name: title, asin })))
  const products = rawProducts.map((p) => ({
    asin: p.asin,
    title: p.title,
    priceNumeric: p.priceNumeric,
    visual: p.visual,
    url: p.url,
    nuraScore: p.nuraScore,
    capacity: p.capacity,
    bestFor: p.bestFor,
    pros: p.pros,
    cons: p.cons,
  }))

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: `https://homenura.com/${safeLang}` },
      { '@type': 'ListItem', position: 2, name: c.breadcrumbRoot, item: `https://homenura.com/${safeLang}/cuisine-connectee` },
      { '@type': 'ListItem', position: 3, name: c.breadcrumb, item: `https://homenura.com/${safeLang}/cuisine-connectee/comparateur` },
    ],
  }

  return (
    <div className="min-h-screen bg-white">
      <script
        type="application/ld+json"
        suppressHydrationWarning
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <Navbar currentLang={safeLang} />

      <main id="main">
      {/* Breadcrumb */}
      <nav className="max-w-6xl mx-auto px-6 pt-10 text-xs text-slate-500" aria-label="Breadcrumb">
        <ol className="flex items-center gap-2 flex-wrap">
          <li>
            <Link href={`/${safeLang}`} className="hover:text-brand-600 transition-colors">
              Home
            </Link>
          </li>
          <li aria-hidden="true"><ChevronRight className="h-3.5 w-3.5 text-slate-400" /></li>
          <li>
            <Link href={`/${safeLang}/cuisine-connectee`} className="hover:text-brand-600 transition-colors">
              {c.breadcrumbRoot}
            </Link>
          </li>
          <li aria-hidden="true"><ChevronRight className="h-3.5 w-3.5 text-slate-400" /></li>
          <li className="text-slate-600 font-medium">{c.breadcrumb}</li>
        </ol>
      </nav>

      {/* Hero */}
      <SectionHero
        kicker={c.kicker}
        title={c.title}
        subtitle={c.subtitle}
        intro={c.intro}
      />

      {/* Comparator */}
      <section className="max-w-6xl mx-auto px-4 md:px-6 pb-20">
        <Comparator products={products} offers={offers} currentLang={safeLang} />
      </section>
      </main>

      {/* Footer */}
      <SiteFooter
        currentLang={safeLang}
      />
    </div>
  )
}
