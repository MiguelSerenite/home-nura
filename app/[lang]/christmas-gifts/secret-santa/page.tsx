import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import GiftGuidePage from '@/components/gift-guides/GiftGuidePage'
import { CHRISTMAS_GUIDES, CHRISTMAS_PATH } from '@/lib/gift-guides/copy/christmas-gifts'
import { getSecretSantaGuide, SECRET_SANTA_GUIDES, SECRET_SANTA_PATH } from '@/lib/gift-guides/copy/secret-santa'
import { buildPageMetadata } from '@/lib/seo'

const LOCALES = SECRET_SANTA_GUIDES.map(({ lang }) => lang)
export const dynamicParams = false

export function generateStaticParams() {
  return LOCALES.map((lang) => ({ lang }))
}

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const guide = getSecretSantaGuide((await params).lang)
  if (!guide) return {}
  return buildPageMetadata({
    lang: guide.lang,
    path: SECRET_SANTA_PATH,
    title: guide.metaTitle + ' | Home Nura',
    description: guide.metaDescription,
    locales: LOCALES,
  })
}

export default async function SecretSantaPage({ params }: { params: Promise<{ lang: string }> }) {
  const guide = getSecretSantaGuide((await params).lang)
  if (!guide) notFound()
  const christmas = CHRISTMAS_GUIDES[guide.lang]
  const hub = { label: christmas.label, path: CHRISTMAS_PATH }
  return (
    <GiftGuidePage guide={guide} parent={hub}>
      <div className="mx-auto max-w-6xl px-4 pb-8 md:px-6">
        <Link href={'/' + guide.lang + hub.path} className="inline-flex min-h-11 items-center font-semibold text-brand-700 underline">
          {hub.label}
        </Link>
      </div>
    </GiftGuidePage>
  )
}
