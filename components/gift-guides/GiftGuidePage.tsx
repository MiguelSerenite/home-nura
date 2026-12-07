/**
 * A market’s seasonal page with recipient ideas, relevant guides and an FAQ.
 * Christmas adds market-specific product picks to the recipient sections.
 */

import Link from 'next/link'
import type { ReactNode } from 'react'
import Navbar from '@/components/Navbar'
import FaqSection from '@/components/FaqSection'
import { SectionHero, SiteFooter } from '@/components/ui'
import BlackFridayBreadcrumb from '@/components/black-friday/Breadcrumb'
import { blackFridayPath } from '@/lib/black-friday'
import { HUB_COPY } from '@/lib/black-friday/copy/hub'
import { UI } from '@/lib/black-friday/copy/ui'
import { giftGuideCards, giftGuidePath, type GiftGuide } from '@/lib/gift-guides'
import { buildBreadcrumbListSchema, buildClusterItemListSchema } from '@/lib/seo'

type GuideLink = { label: string; path: string }

export default function GiftGuidePage({ guide, children, parent, relatedGuide, productCards, budgetHeading }: {
  guide: GiftGuide
  children?: ReactNode
  parent?: GuideLink
  relatedGuide?: GuideLink | null
  productCards?: Readonly<Record<string, ReactNode>>
  budgetHeading?: string
}) {
  const { lang } = guide
  const ui = UI[lang]
  const path = giftGuidePath(guide)
  const cards = giftGuideCards(guide)
  const related = relatedGuide === undefined ? { label: HUB_COPY[lang].h1, path: blackFridayPath() } : relatedGuide

  const breadcrumbSchema = buildBreadcrumbListSchema(lang, [
    { name: ui.home, path: '' },
    ...(parent ? [{ name: parent.label, path: parent.path }] : []),
    { name: guide.label, path },
  ])
  const itemListSchema = buildClusterItemListSchema({
    lang,
    path,
    name: guide.h1,
    description: guide.metaDescription,
    items: cards.map((card) => ({ name: card.name, path: card.path })),
  })

  return (
    <div className="min-h-screen bg-white">
      {[breadcrumbSchema, itemListSchema].map((schema) => (
        <script
          key={schema['@type']}
          type="application/ld+json"
          suppressHydrationWarning
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      ))}

      <Navbar currentLang={lang} />

      <main id="main">
        <BlackFridayBreadcrumb items={[{ name: ui.home, href: `/${lang}` }, ...(parent ? [{ name: parent.label, href: `/${lang}${parent.path}` }] : []), { name: guide.label }]} />

        <SectionHero title={guide.h1} padding={productCards ? "sm" : "md"} showAccent={!productCards} className="[overflow-wrap:anywhere]">
          <p className="mx-auto max-w-2xl text-base leading-relaxed text-slate-600">{guide.intro}</p>
        </SectionHero>

        {!productCards && children}
        <section aria-labelledby="gift-categories" className="max-w-6xl mx-auto px-4 md:px-6 pb-14">
          <div className="mb-4 flex flex-wrap items-baseline justify-between gap-x-5 gap-y-1">
            <h2 id="gift-categories" className="text-2xl font-bold tracking-tight text-slate-900 md:text-3xl">
              {guide.categoriesTitle}
            </h2>
            {budgetHeading && <Link href="#gift-budget" className="text-sm font-semibold text-brand-700 underline">{budgetHeading}</Link>}
          </div>
          <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {cards.map((card) => (
              <li key={card.category}>
                {productCards ? (
                  <section data-gift-recipient={card.category} aria-labelledby={`recipient-${card.category}`} className="h-full rounded-2xl border border-slate-200 bg-slate-50 p-4">
                    <h3 id={`recipient-${card.category}`} className="text-lg font-bold leading-tight text-slate-900">{card.name}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-slate-700">{card.line}</p>
                    {productCards[card.category]}
                    <Link href={`/${lang}${card.path}`} data-gift-category-link className="mt-3 inline-flex min-h-11 items-center text-sm font-semibold text-brand-700 underline">
                      {ui.seeSelection} →
                    </Link>
                  </section>
                ) : <Link
                  href={`/${lang}${card.path}`}
                  className="group flex h-full flex-col rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition duration-200 hover:-translate-y-1 hover:border-brand-200 hover:shadow-md"
                >
                  <h3 className="text-xl font-bold leading-tight text-slate-900 transition-colors group-hover:text-brand-700">
                    {card.name}
                  </h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600">{card.line}</p>
                  <span className="mt-4 text-sm font-semibold text-brand-700">{ui.seeSelection} →</span>
                </Link>}
              </li>
            ))}
          </ul>
        </section>

        {productCards && children}
        {related && (
          <div className="mx-auto max-w-5xl px-4 pb-12 md:px-6">
            <Link
              href={`/${lang}${related.path}`}
              className="block rounded-2xl border border-slate-200 bg-slate-50 p-5 font-semibold text-slate-900 transition-colors hover:border-brand-200 hover:text-brand-700"
            >
              {related.label} →
            </Link>
          </div>
        )}

        <FaqSection faqs={[...guide.faq]} title={ui.faqTitle} />
      </main>

      <SiteFooter currentLang={lang} />
    </div>
  )
}
