import { LANGUAGES } from './i18n'
import { BASE_URL } from './seo'

/** Localized review dates bound notifications; shared code never triggers a full-site ping. */
export function selectChangedUrls(files: readonly string[], before: Record<string, string>, after: Record<string, string>): string[] {
  const reviewed = files.includes('data/editorial-reviews.json')
    ? Object.keys(after).filter((path) => after[path] !== before[path] && /^\/[a-z]{2}\//.test(path))
    : []
  const articles = files.flatMap((file) => {
    const slug = file.match(/^lib\/blog\/articles\/([a-z0-9-]+)\.ts$/)?.[1]
    if (!slug) return []
    const scoped = reviewed.filter((path) => path.endsWith(`/blog/${slug}`))
    return scoped.length ? scoped : LANGUAGES.map((lang) => `/${lang}/blog/${slug}`)
  })
  return [...new Set([...reviewed, ...articles])].map((path) => `${BASE_URL}${path}`)
}
