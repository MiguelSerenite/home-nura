import Link from 'next/link'
import { notFound } from 'next/navigation'
import { connection } from 'next/server'
import { januaryGuidesArePublished } from '@/lib/gift-guides/seasonal-dates'
import { winterProductCards } from '@/components/gift-guides/winter-product-cards'
import GiftGuidePage from '@/components/gift-guides/GiftGuidePage'
import { buildPageMetadata } from '@/lib/seo'
import { JANUARY_GUIDES } from '@/lib/gift-guides/copy/january-2027'

export const dynamicParams = false
const guide = JANUARY_GUIDES.fr

export function generateStaticParams() {
  return [{ lang: 'fr' }]
}

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }) {
  if ((await params).lang !== 'fr') return {}
  return buildPageMetadata({ lang: 'fr', path: '/soldes-hiver', title: guide.metaTitle + ' | Home Nura', description: guide.metaDescription, locales: ['fr'] })
}

export default async function WinterSalesPage({ params }: { params: Promise<{ lang: string }> }) {
  if ((await params).lang !== 'fr') notFound()
  await connection()
  if (!januaryGuidesArePublished()) notFound()
  return (
    <GiftGuidePage guide={guide} relatedGuide={null} productCards={await winterProductCards(guide)}>
      <section aria-labelledby="winter-sale-start" className="mx-auto max-w-5xl px-4 pb-10 md:px-6">
        <h2 id="winter-sale-start" className="mb-2 text-xl font-bold text-slate-900">Calendrier national de droit commun</h2>
        <p>Les soldes d’hiver se déroulent du mercredi 6 janvier 2027 à 8 h au mardi 2 février inclus. Ce calendrier national s’applique aussi au commerce en ligne. Pour les magasins, certains départements et collectivités suivent un calendrier distinct.</p>
        <Link className="mt-3 inline-block text-sm font-semibold text-brand-700 underline" href="https://www.service-public.gouv.fr/particuliers/actualites/A17952">
          Calendrier 2027 et exceptions sur Service Public
        </Link>
      </section>
    </GiftGuidePage>
  )
}
