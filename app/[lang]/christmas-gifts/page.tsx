import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import GiftGuidePage from '@/components/gift-guides/GiftGuidePage'
import { CHRISTMAS_GUIDES, CHRISTMAS_LOCALES, CHRISTMAS_PATH, type ChristmasLocale } from '@/lib/gift-guides/copy/christmas-gifts'
import { getSecretSantaGuide, SECRET_SANTA_PATH } from '@/lib/gift-guides/copy/secret-santa'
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
  const exchange = getSecretSantaGuide(guide.lang)
  return (
    <GiftGuidePage guide={guide}>
      <section aria-labelledby="gift-budget" className="mx-auto max-w-6xl px-4 pb-12 md:px-6">
        <h2 id="gift-budget" className="mb-5 text-2xl font-bold text-slate-900">{guide.budgetHeading}</h2>
        <dl className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {guide.budgets.map(({ label, idea }) => (
            <div key={label} className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
              <dt className="font-bold text-slate-900">{label}</dt>
              <dd className="mt-1 text-sm leading-relaxed text-slate-700">{idea}</dd>
            </div>
          ))}
        </dl>
        {exchange && (
          <Link href={'/' + guide.lang + SECRET_SANTA_PATH} className="mt-4 flex min-h-11 items-center font-semibold text-brand-700 underline">
            {exchange.label}
          </Link>
        )}
        {guide.blanketGuide && (
          <Link href={'/' + guide.lang + guide.blanketGuide.path} className="mt-4 inline-block font-semibold text-brand-700 underline">
            {guide.blanketGuide.label}
          </Link>
        )}
      </section>
      <section aria-labelledby="gift-delivery" className="mx-auto max-w-6xl px-4 pb-12 md:px-6">
        <h2 id="gift-delivery" className="mb-2 text-xl font-bold text-slate-900">{guide.deliveryHeading}</h2>
        <p className="max-w-3xl text-sm leading-relaxed text-slate-700">{guide.delivery}</p>
        {guide.source && <a href={guide.source.url} className="mt-2 inline-block text-sm font-semibold text-brand-700 underline">{guide.source.label}</a>}
      </section>
    </GiftGuidePage>
  )
}
