import type { MetadataRoute } from 'next'
import { getArticleBySlug } from '@/lib/blog'
import { LANGUAGES, isValidLang } from '@/lib/i18n'
import { BASE_URL } from '@/lib/seo'

const EDITORIAL_GROUPS = ['guides', 'comparatifs', 'cadeaux'] as const
export const SITEMAP_VIEW_GROUPS = ['complet', 'langues', ...EDITORIAL_GROUPS, ...LANGUAGES]
type Entry = MetadataRoute.Sitemap[number]

const XML_START = '<?xml version="1.0" encoding="UTF-8"?>'
const NS = 'http://www.sitemaps.org/schemas/sitemap/0.9'
const escapeXml = (text: string) => text.replace(/[<>&"']/g, (char) =>
  ({ '<': '&lt;', '>': '&gt;', '&': '&amp;', '"': '&quot;', "'": '&apos;' })[char] ?? char,
)

function editorialGroup(path: string) {
  if (/^\/(?:christmas-gifts|black-friday|sinterklaas|boxing-day|regalos-de-reyes|soldes-hiver|january-deals)(?:\/|$)/.test(path)) return 'cadeaux'
  const articleSlug = /^\/blog\/([^/]+)$/.exec(path)?.[1]
  if ((articleSlug && getArticleBySlug(articleSlug)?.category === 'comparatifs') ||
      /^\/(?:vs\/|comparateur(?:\/|$)|cuisine-connectee\/comparateur(?:\/|$))|(?:^|[-/])(?:vs|comparatif)(?:[-/]|$)/.test(path)) {
    return 'comparatifs'
  }
  if (/^\/(?:guides|blog)(?:\/|$)/.test(path)) return 'guides'
  return undefined
}

export function sitemapEntriesForView(entries: MetadataRoute.Sitemap, group: string): Entry[] {
  if (group === 'complet') return entries
  return entries.filter(({ url }) => {
    const [, locale, ...parts] = new URL(url).pathname.split('/')
    return isValidLang(group) ? locale === group : editorialGroup('/' + parts.join('/')) === group
  })
}

export function renderSitemapView(group: string, entries: MetadataRoute.Sitemap): string {
  if (group === 'langues') {
    const links = LANGUAGES.map((lang) => '<sitemap><loc>' + BASE_URL + '/sitemap-' + lang + '.xml</loc></sitemap>')
    return [XML_START, '<sitemapindex xmlns="' + NS + '">', ...links, '</sitemapindex>'].join('\n')
  }
  const lines = sitemapEntriesForView(entries, group).map(({ url, lastModified, changeFrequency, priority, alternates, images }) => {
    const links = Object.entries(alternates?.languages ?? {}).flatMap(([lang, href]) =>
      href ? ['<xhtml:link rel="alternate" hreflang="' + escapeXml(lang) + '" href="' + escapeXml(href) + '" />'] : [],
    )
    const photos = (images ?? []).map((image) =>
      '<image:image><image:loc>' + escapeXml(image) + '</image:loc></image:image>',
    )
    const updated = lastModified ? '<lastmod>' + escapeXml(new Date(lastModified).toISOString()) + '</lastmod>' : ''
    const frequency = group === 'complet' && changeFrequency ? '<changefreq>' + changeFrequency + '</changefreq>' : ''
    const ranking = group === 'complet' && priority != null ? '<priority>' + priority + '</priority>' : ''
    return '<url><loc>' + escapeXml(url) + '</loc>' + updated + frequency + ranking + links.join('') + photos.join('') + '</url>'
  })
  return [
    XML_START,
    '<urlset xmlns="' + NS + '" xmlns:xhtml="http://www.w3.org/1999/xhtml" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">',
    ...lines,
    '</urlset>',
  ].join('\n')
}
