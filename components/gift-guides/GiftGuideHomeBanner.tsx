/**
 * Home page entry to the market's gift guide (Sinterklaas on /nl, Boxing
 * Day on /ca, Reyes on /es) once Black Friday is past, so the guide keeps
 * an internal link from a page Google crawls when the Black Friday banner
 * disappears. Renders nothing outside the window (lib/gift-guides).
 */

import Link from 'next/link'
import { giftGuidePath, homeGiftGuidesFor } from '@/lib/gift-guides'
import { getChristmasParentsGuide } from '@/lib/gift-guides/copy/christmas-parents'
import { getChristmasGuideInSeason } from '@/lib/gift-guides/copy/christmas-gifts'
import { resolveLang } from '@/lib/i18n'

export function GiftGuideHomeBanner({ lang }: { lang: string }) {
  const safeLang = resolveLang(lang)
  const christmas = getChristmasGuideInSeason(safeLang)
  const parents = christmas && getChristmasParentsGuide(safeLang)
  const guides = [...(christmas ? [christmas] : []), ...homeGiftGuidesFor(safeLang)]
  if (guides.length === 0) return null
  return (
    <nav aria-label={guides[0].label} className="px-4 sm:px-6 pb-12">
      <ul className="max-w-5xl mx-auto space-y-3">
        {guides.map((guide) => (
          <li key={guide.slug} className="rounded-3xl bg-slate-900 p-6 md:p-8 text-white">
            <p className="text-[11px] font-bold uppercase tracking-[0.3em] text-brand-200">{guide.label}</p>
            <Link
              href={`/${safeLang}${giftGuidePath(guide)}`}
              className="mt-3 block text-xl md:text-2xl font-bold tracking-tight underline-offset-4 hover:underline"
            >
              {guide.h1} →
            </Link>
            {parents && guide.slug === christmas?.slug && (
              <Link href={`/${safeLang}${giftGuidePath(parents)}`} className="mt-4 inline-flex min-h-11 items-center text-sm font-semibold text-brand-100 underline underline-offset-4">
                {parents.label} →
              </Link>
            )}
          </li>
        ))}
      </ul>
    </nav>
  )
}
