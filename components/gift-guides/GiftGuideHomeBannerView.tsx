'use client'

import Link from 'next/link'
import { useSyncExternalStore } from 'react'
import { seasonalNavPhase, subscribeToSeason } from '@/lib/gift-guides/seasonal-dates'

interface Banner {
  href: string
  label: string
  title: string
}

export default function GiftGuideHomeBannerView({ christmas, parents, january, occasions, initialPhase }: {
  christmas?: Banner
  parents?: Banner
  january?: Banner
  occasions: readonly Banner[]
  initialPhase: ReturnType<typeof seasonalNavPhase>
}) {
  const phase = useSyncExternalStore(subscribeToSeason, seasonalNavPhase, () => initialPhase)
  const seasonal = phase === 'christmas' ? christmas : phase === 'january' ? january : undefined
  const guides = [...(seasonal ? [seasonal] : []), ...occasions.filter(({ href }) => href !== seasonal?.href)]
  if (!guides.length) return null
  return (
    <nav data-home-seasonal-banner aria-label={guides[0].label} className="px-4 sm:px-6 pb-12">
      <ul className="max-w-5xl mx-auto space-y-3">
        {guides.map((guide) => (
          <li key={guide.href} className="rounded-3xl bg-slate-900 p-6 md:p-8 text-white">
            <p className="text-[11px] font-bold uppercase tracking-[0.3em] text-brand-200">{guide.label}</p>
            <Link href={guide.href} className="mt-3 block text-xl md:text-2xl font-bold tracking-tight underline-offset-4 hover:underline">
              {guide.title} →
            </Link>
            {parents && guide.href === christmas?.href && (
              <Link href={parents.href} className="mt-4 inline-flex min-h-11 items-center text-sm font-semibold text-brand-100 underline underline-offset-4">
                {parents.label} →
              </Link>
            )}
          </li>
        ))}
      </ul>
    </nav>
  )
}
