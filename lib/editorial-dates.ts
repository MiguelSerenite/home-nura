import reviews from '@/data/editorial-reviews.json'

/** A review changes only its actual locale URL, never all translations. */
export function editorialModifiedIso(path: string, lang: string, fallback: string): string {
  const reviewed = (reviews as Record<string, string>)[`/${lang}${path}`]
  return reviewed && reviewed > fallback ? reviewed : fallback
}
