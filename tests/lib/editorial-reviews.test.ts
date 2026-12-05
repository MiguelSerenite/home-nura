import { describe, expect, it } from 'vitest'
import sitemap from '@/app/sitemap'
import reviews from '@/data/editorial-reviews.json'
import { editorialModifiedIso } from '@/lib/editorial-dates'
import { selectChangedUrls } from '@/lib/indexnow-changes'
import { BASE_URL } from '@/lib/seo'

describe('locale-specific editorial reviews', () => {
  it('updates the reviewed URLs and preserves dates in other languages', () => {
    const entries = sitemap()
    for (const [path, date] of Object.entries(reviews)) {
      expect(date).toMatch(/^\d{4}-\d{2}-\d{2}$/)
      const entry = entries.find((item) => item.url === `${BASE_URL}${path}`)
      expect(entry, path).toBeDefined()
      expect(new Date(entry!.lastModified!).toISOString().slice(0, 10)).toBe(date)
      const other = entries.find((item) => item.url === `${BASE_URL}${path.replace('/fr/', '/en/')}`)
      expect(new Date(other!.lastModified!).toISOString().slice(0, 10)).not.toBe(date)
    }
    expect(editorialModifiedIso('/guides/airfryers', 'en', '2026-11-01')).toBe('2026-11-01')
    expect(editorialModifiedIso('/guides/airfryers', 'fr', '2027-01-01')).toBe('2027-01-01')
  })
  it('notifies only the four reviewed URLs even when shared templates change', () => {
    const files = ['data/editorial-reviews.json', 'app/sitemap.ts', 'app/[lang]/blog/[slug]/page.tsx', 'lib/blog/articles/airfryer-economies-energie.ts']
    expect(selectChangedUrls(files, {}, reviews).sort()).toEqual(Object.keys(reviews).map((path) => `${BASE_URL}${path}`).sort())
    expect(selectChangedUrls(['data/editorial-reviews.json', 'app/sitemap.ts'], reviews, reviews)).toEqual([])
    expect(selectChangedUrls(['components/Navbar.tsx'], {}, reviews)).toEqual([])
  })
  it('still notifies translations of an article changed without a locale review', () => {
    const urls = selectChangedUrls(['lib/blog/articles/example.ts'], {}, {})
    expect(urls).toContain(`${BASE_URL}/fr/blog/example`)
    expect(urls).toContain(`${BASE_URL}/us/blog/example`)
  })
})
