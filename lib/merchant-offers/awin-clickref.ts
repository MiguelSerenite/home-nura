/** Awin’s Click References report retains the first 50 characters. */
export function awinClickref(lang: string, pagePath: string, placement: string): string {
  const relativePath = pagePath.split('/').filter(Boolean).slice(1).join('/')
  const slug = relativePath.split('/').at(-1)?.toLowerCase().replace(/[^a-z0-9_-]/g, '-') || 'accueil'
  const prefix = 'homenura_' + lang + '_'
  const suffix = '_' + placement
  const room = 50 - prefix.length - suffix.length
  if (slug.length <= room) return prefix + slug + suffix
  // Distinguish long slugs with a shared prefix while keeping the placement readable.
  const hash = [...relativePath].reduce((value, char) => Math.imul(value ^ char.charCodeAt(0), 16777619), 2166136261)
  const id = (hash >>> 0).toString(36)
  return prefix + slug.slice(0, room - id.length - 1) + '-' + id + suffix
}
