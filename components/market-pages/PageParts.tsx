import Link from 'next/link'
import type { ReactNode } from 'react'
import { ChevronRight, ExternalLink } from 'lucide-react'
import { AnswerBox as AnswerBlock, DateLine, RankingBox } from '@/components/answer-first/Parts'
import RichText from '@/components/RichText'
import Kicker from '@/components/ui/Kicker'
import type { RelatedLink } from '@/lib/market-pages/data'
import { boxedSectionIndexes, rankingSectionIndex, testersSectionIndex } from '@/lib/market-pages/template-sections'
import { marketPageBreadcrumbs, marketPageSchemas } from '@/lib/market-pages/schema'
import type { MarketPage } from '@/lib/market-pages/types'
import { MARKET_PAGE_UI } from '@/lib/market-pages/ui'

const H2 = 'text-xl font-bold tracking-tight text-slate-900 md:text-3xl'

export function JsonLd({ page }: { page: MarketPage }) {
  return (
    <>
      {marketPageSchemas(page).map((schema, i) => (
        <script key={i} type="application/ld+json" suppressHydrationWarning dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      ))}
    </>
  )
}

/** Breadcrumb, kicker, H1, then "Updated {date} · By {pen name}" (the date is the JSON-LD dateModified). */
export function PageHeader({ page }: { page: MarketPage }) {
  const ui = MARKET_PAGE_UI[page.locale]
  const crumbs = marketPageBreadcrumbs(page)
  return (
    <header className="mx-auto max-w-3xl px-4 pt-4 md:px-6 md:pt-10">
      <nav aria-label={ui.breadcrumb} className="text-xs text-slate-500">
        <ol className="flex flex-wrap items-center gap-2">
          {crumbs.map((crumb, i) => (
            // On a phone the current page's crumb repeats the H1 right below it.
            <li key={crumb.path} className={`items-center gap-2 ${i === crumbs.length - 1 ? 'hidden md:flex' : 'flex'}`}>
              {i > 0 && <ChevronRight className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />}
              {i < crumbs.length - 1 ? (
                <Link href={`/${page.locale}${crumb.path}`} className="transition-colors hover:text-brand-600">
                  {crumb.name}
                </Link>
              ) : (
                <span aria-current="page" className="line-clamp-1 font-medium text-slate-600">
                  {crumb.name}
                </span>
              )}
            </li>
          ))}
        </ol>
      </nav>
      <div className="mt-3 md:mt-4">
        <Kicker>{page.kicker}</Kicker>
      </div>
      <h1 className="mt-2 text-2xl font-bold leading-tight tracking-tight text-slate-900 md:mt-3 md:text-5xl">{page.h1}</h1>
      <DateLine lang={page.locale} iso={page.updated} />
    </header>
  )
}

/** The answer first: 40 to 70 words that settle the reader's question. */
export function AnswerBox({ page, children }: { page: MarketPage; children?: ReactNode }) {
  return <AnswerBlock title={MARKET_PAGE_UI[page.locale].answerTitle} answer={page.answer}>{children}</AnswerBlock>
}

/** "Why this ranking": the weighted product criteria, the writer's own explanation, and how we compare. */
export function Ranking({ page }: { page: MarketPage }) {
  if (page.criteria.length === 0) return null
  const ui = MARKET_PAGE_UI[page.locale]
  const explanation = page.sections[rankingSectionIndex(page)]
  return (
    <RankingBox lang={page.locale} title={ui.rankingTitle} intro={ui.rankingIntro} criteria={page.criteria} methodologyLabel={ui.methodologyLink}>
      {explanation && <RichText blocks={explanation.blocks} />}
    </RankingBox>
  )
}

/** The writer's sections, those a template box shows apart (ranking, testers). */
export function Sections({ page, contentsLabel }: { page: MarketPage; contentsLabel?: string }) {
  const boxed = boxedSectionIndexes(page)
  const sections = page.sections.flatMap((section, i) => boxed.has(i) ? [] : [{ ...section, id: `section-${i + 1}` }])
  return (
    <div data-market-page-sections className="mx-auto max-w-3xl space-y-10 px-4 py-8 md:px-6 md:py-12">
      {contentsLabel && (
        <nav aria-label={contentsLabel} className="rounded-xl border border-slate-200 bg-white p-4">
          <ol className="grid gap-x-6 text-sm sm:grid-cols-2">
            {sections.map(({ id, h2 }) => (
              <li key={id}><a href={`#${id}`} className="inline-flex min-h-11 items-center font-semibold text-brand-700 underline-offset-2 hover:underline">{h2}</a></li>
            ))}
          </ol>
        </nav>
      )}
      {sections.map((section) => (
        <section key={section.id} aria-labelledby={section.id}>
          <h2 id={section.id} className={`mb-4 scroll-mt-24 ${H2}`}>
            {section.h2}
          </h2>
          <RichText blocks={section.blocks} />
        </section>
      ))}
    </div>
  )
}

/** Independent testers' own pages: neutral links, no buy button in this box. */
export function IndependentTesters({ page }: { page: MarketPage }) {
  if (page.independentTesters.length === 0) return null
  const ui = MARKET_PAGE_UI[page.locale]
  const explanation = page.sections[testersSectionIndex(page)]
  return (
    <section id="testers" aria-labelledby="testers-title" className="mx-auto max-w-3xl scroll-mt-24 px-4 pb-8 md:px-6 md:pb-12">
      <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5 md:p-6">
        <h2 id="testers-title" className="text-lg font-bold text-slate-900 md:text-2xl">
          {ui.testersTitle}
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-slate-600">{ui.testersIntro}</p>
        {explanation && (
          <div className="mt-4">
            <RichText blocks={explanation.blocks} />
          </div>
        )}
        <ul className="mt-4 space-y-3">
          {page.independentTesters.map((tester) => (
            <li key={tester.url} className="rounded-xl border border-slate-200 bg-white p-4">
              <a href={tester.url} target="_blank" rel="noopener noreferrer" className="group inline-flex items-start gap-2 font-semibold text-slate-900 hover:text-brand-700">
                {tester.name}
                <ExternalLink className="mt-1 h-3.5 w-3.5 shrink-0 text-slate-400 group-hover:text-brand-600" aria-hidden="true" />
              </a>
              <p className="mt-1 text-sm leading-relaxed text-slate-600">{tester.note}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

/** "www.example.com/path…" for a source link. */
function displayUrl(href: string): string {
  const url = new URL(href)
  let path = url.pathname
  try {
    path = decodeURI(path)
  } catch {
    // Keep the encoded path: it still reads as a URL.
  }
  const shown = `${url.hostname.replace(/^www\./, '')}${path === '/' ? '' : path}`
  return shown.length > 80 ? `${shown.slice(0, 77)}…` : shown
}

export function Sources({ page }: { page: MarketPage }) {
  const ui = MARKET_PAGE_UI[page.locale]
  return (
    <section id="sources" aria-labelledby="sources-title" className="mx-auto max-w-3xl scroll-mt-24 px-4 pb-10 md:px-6">
      <h2 id="sources-title" className="text-lg font-bold text-slate-900 md:text-xl">
        {ui.sourcesTitle}
      </h2>
      <ol className="mt-3 list-decimal space-y-1 pl-6 text-sm text-slate-600">
        {page.sources.map((source) => (
          <li key={source}>
            <a href={source} target="_blank" rel="nofollow noopener noreferrer" className="break-words underline-offset-2 hover:text-brand-700 hover:underline">
              {displayUrl(source)}
            </a>
          </li>
        ))}
      </ol>
    </section>
  )
}

export function RelatedLinks({ page, links }: { page: MarketPage; links: readonly RelatedLink[] }) {
  if (links.length === 0) return null
  const ui = MARKET_PAGE_UI[page.locale]
  return (
    <nav aria-labelledby="related-title" className="mx-auto max-w-6xl px-4 pb-16 md:px-6">
      <h2 id="related-title" className="text-lg font-bold text-slate-900 md:text-xl">
        {ui.relatedTitle}
      </h2>
      <ul className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {links.map((link) => (
          <li key={link.href}>
            <Link
              href={link.href}
              className="flex h-full items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white px-5 py-4 font-semibold text-slate-900 transition hover:border-brand-200 hover:text-brand-700 hover:shadow-sm"
            >
              {link.label}
              <span aria-hidden="true">→</span>
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  )
}
