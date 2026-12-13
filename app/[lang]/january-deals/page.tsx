import Link from 'next/link'
import { notFound } from 'next/navigation'
import { connection } from 'next/server'
import { januaryGuidesArePublished } from '@/lib/gift-guides/seasonal-dates'
import { winterProductCards } from '@/components/gift-guides/winter-product-cards'
import GiftGuidePage from '@/components/gift-guides/GiftGuidePage'
import { buildPageMetadata } from '@/lib/seo'
import { JANUARY_DEALS_LOCALES } from '@/lib/i18n'
import { getJanuaryDealsGuide } from '@/lib/gift-guides/copy/january-2027'

export const dynamicParams = false
const LOCALES = JANUARY_DEALS_LOCALES

export function generateStaticParams() {
  return LOCALES.map((lang) => ({ lang }))
}

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }) {
  const guide = getJanuaryDealsGuide((await params).lang)
  if (!guide) return {}
  return buildPageMetadata({ lang: guide.lang, path: '/january-deals', title: guide.metaTitle + ' | Home Nura', description: guide.metaDescription, locales: LOCALES })
}

export default async function JanuaryDealsPage({ params }: { params: Promise<{ lang: string }> }) {
  const guide = getJanuaryDealsGuide((await params).lang)
  if (!guide) notFound()
  await connection()
  if (!januaryGuidesArePublished()) notFound()
  return (
    <GiftGuidePage guide={guide} relatedGuide={null} productCards={await winterProductCards(guide)}>
      {guide.lang === 'us' && (
        <section aria-labelledby="january-floor-care" className="mx-auto max-w-5xl px-4 pb-10 md:px-6">
          <h2 id="january-floor-care" className="mb-2 text-xl font-bold text-slate-900">Floor cleaners</h2>
          <p>Decide whether you need dry debris pickup, wet cleaning or both. Check local availability of the right filters and rollers.</p>
          <Link className="mt-3 inline-block text-sm font-semibold text-brand-700 underline" href="/us/guides/floor-care/hard-floor-washers">
            Compare hard-floor washers sold in the US
          </Link>
        </section>
      )}
    </GiftGuidePage>
  )
}
