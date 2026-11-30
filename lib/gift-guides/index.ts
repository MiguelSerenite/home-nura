import { categoryPath, getCategory } from '@/lib/catalog'
import type { Lang } from '@/lib/i18n'
import { BOXING_DAY } from './copy/boxing-day'
import { REYES } from './copy/regalos-de-reyes'
import { SINTERKLAAS } from './copy/sinterklaas'
import type { GiftGuide } from './types'

export type * from './types'

/** Every gift guide, in calendar order. Each has its route in app/[lang]/<slug>/. */
export const GIFT_GUIDES: readonly GiftGuide[] = [SINTERKLAAS, BOXING_DAY, REYES]

/** Language-relative path of a gift guide ('/sinterklaas'). */
export function giftGuidePath(guide: Pick<GiftGuide, 'slug'>): string {
  return `/${guide.slug}`
}

export function getGiftGuide(slug: string): GiftGuide | undefined {
  return GIFT_GUIDES.find((g) => g.slug === slug)
}

/** The gift guides of a locale (linked from its Black Friday hub). */
export function giftGuidesFor(lang: Lang): GiftGuide[] {
  return GIFT_GUIDES.filter((g) => g.lang === lang)
}

/**
 * Last real change of the gift guide and Black Friday copy (sitemap
 * lastmod). These pages went online on 1 November 2026, after the
 * site-wide SITE_LAST_UPDATED_ISO: bump it with the yearly copy refresh.
 */
export const SEASONAL_PAGES_UPDATED_ISO = '2026-11-01'

/** The home banner shows a gift guide from this date (once Black Friday is past)… */
const GIFT_GUIDE_HOME_START_ISO = '2026-11-28T00:00:00Z'

/**
 * …until the end of its occasion. Evaluated at build time on the
 * statically rendered home pages, like the Black Friday banner.
 */
export function isGiftGuideHomeSeason(guide: Pick<GiftGuide, 'eventDateISO'>, now: Date = new Date()): boolean {
  const time = now.getTime()
  return time >= Date.parse(GIFT_GUIDE_HOME_START_ISO) && time <= Date.parse(`${guide.eventDateISO}T23:59:59Z`)
}

/** The gift guides of a locale to put on its home page now (usually none). */
export function homeGiftGuidesFor(lang: Lang, now: Date = new Date()): GiftGuide[] {
  return giftGuidesFor(lang).filter((g) => isGiftGuideHomeSeason(g, now))
}

export interface GiftGuideCardLink {
  category: string
  name: string
  line: string
  /** Language-relative path of the category's landing page ('/cuisine-connectee/cafetieres'). */
  path: string
}

/**
 * The cards with their hub links. A card naming a missing or non-indexable
 * category is a data error (tests/lib/gift-guides.test.ts), never skipped.
 */
export function giftGuideCards(guide: GiftGuide): GiftGuideCardLink[] {
  return guide.cards.map((card) => {
    const category = getCategory(card.category)
    if (!category?.indexable) throw new Error(`lib/gift-guides: "${card.category}" (${guide.slug}) is not an indexable catalog category`)
    return { ...card, path: categoryPath(category) }
  })
}
