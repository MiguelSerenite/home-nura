import { getMarketPages } from '@/lib/market-pages/data'
import cookingDuel from '@/data/market-pages/de/thermomix-oder-monsieur-cuisine.json'
import { describe, expect, it } from 'vitest'
import sitemap from '@/app/sitemap'
import reviews from '@/data/editorial-reviews.json'
import { editorialModifiedIso } from '@/lib/editorial-dates'
import { selectChangedUrls } from '@/lib/indexnow-changes'
import { BASE_URL } from '@/lib/seo'
import { LANGUAGES } from '@/lib/i18n'

describe('locale-specific editorial reviews', () => {
  it('updates the reviewed URLs and preserves dates in other languages', () => {
    const entries = new Map(sitemap().map((entry) => [entry.url, entry]))
    const marketPaths = new Set(getMarketPages().map((page) => `/${page.locale}${page.path}`))
    for (const [path, date] of Object.entries(reviews)) {
      expect(date).toMatch(/^\d{4}-\d{2}-\d{2}(T\d{2}:\d{2}:\d{2}Z)?$/)
      const entry = entries.get(BASE_URL + path)
      expect(entry, path).toBeDefined()
      expect(new Date(entry!.lastModified!).toISOString().slice(0, 10)).toBe(date.slice(0, 10))
      // Another locale can also have a real editorial revision on the same day.
      if (!marketPaths.has(path)) {
        const route = path.slice(3)
        for (const locale of LANGUAGES) {
          const translation = `/${locale}${route}`
          const other = entries.get(BASE_URL + translation)
          if (other && !(translation in reviews)) {
            expect(new Date(other.lastModified!).toISOString().slice(0, 10)).not.toBe(date.slice(0, 10))
          }
        }
      }
    }
    expect(editorialModifiedIso('/guides/airfryers', 'de', '2026-11-01')).toBe('2026-11-01')
    expect(editorialModifiedIso('/guides/airfryers', 'fr', '2027-01-01')).toBe('2027-01-01')
  // This integration generates the entire multilingual sitemap; CI exceeded 5s.
  }, 15_000)
  it('notifies only the reviewed URLs even when shared templates change', () => {
    const files = ['data/editorial-reviews.json', 'app/sitemap.ts', 'app/[lang]/blog/[slug]/page.tsx', 'lib/blog/articles/airfryer-economies-energie.ts']
    expect(selectChangedUrls(files, {}, reviews).sort()).toEqual(Object.keys(reviews).map((path) => `${BASE_URL}${path}`).sort())
    expect(selectChangedUrls(['data/editorial-reviews.json', 'app/sitemap.ts'], reviews, reviews)).toEqual([])
    expect(selectChangedUrls(['components/Navbar.tsx'], {}, reviews)).toEqual([])
  })
  it('submits the English batch without resubmitting the French batch', () => {
    const before = Object.fromEntries(Object.entries(reviews).filter(([path]) => !path.startsWith('/en/')))
    const files = ['data/editorial-reviews.json', 'app/[lang]/guides/airfryers/page.tsx', 'lib/blog/articles/histoire-evolution-airfryer.ts']
    expect(selectChangedUrls(files, before, reviews).sort()).toEqual(Object.keys(reviews).filter((path) => path.startsWith('/en/')).map((path) => `${BASE_URL}${path}`).sort())
  })
  it('submits only the new domotique batch', () => {
    const selected = ['/fr/energie-domotique/hubs-domotique', '/fr/energie-domotique/interrupteurs', '/fr/blog/box-domotique-hub-comparatif', '/fr/blog/interrupteur-connecte-comparatif', '/fr/blog/maison-connectee-matter-thread-2026']
    const before = Object.fromEntries(Object.entries(reviews).filter(([path]) => !selected.includes(path)))
    expect(selectChangedUrls(['data/editorial-reviews.json', 'components/CategoryHub.tsx', 'lib/blog/articles/box-domotique-hub-comparatif.ts'], before, reviews).sort()).toEqual(selected.map((path) => BASE_URL + path).sort())
  })
  it('submits only the new Italian airfryer batch', () => {
    const selected = ["/it/guides/airfryers","/it/blog/test-ninja-foodi-flexdrawer","/it/blog/ninja-vs-philips-quel-choisir","/it/blog/test-ninja-foodi-max-dual-zone"]
    const before = Object.fromEntries(Object.entries(reviews).filter(([path]) => !selected.includes(path)))
    expect(selectChangedUrls(['data/editorial-reviews.json', 'app/[lang]/guides/airfryers/page.tsx', 'lib/blog/articles/test-ninja-foodi-flexdrawer.ts'], before, reviews).sort()).toEqual(selected.map((path) => BASE_URL + path).sort())
  })
  it('submits only the two cooking guides and keeps the original German publication date', () => {
    const selected = ["/fr/blog/robot-cuiseur-connecte-comparatif","/de/vs/thermomix-oder-monsieur-cuisine"]
    const before = Object.fromEntries(Object.entries(reviews).filter(([path]) => !selected.includes(path)))
    expect(selectChangedUrls(['data/editorial-reviews.json', 'data/market-pages/de/thermomix-oder-monsieur-cuisine.json', 'lib/blog/articles/robot-cuiseur-connecte-comparatif.ts'], before, reviews).sort()).toEqual(selected.map((path) => BASE_URL + path).sort())
    expect(cookingDuel.published).toBe('2026-11-01')
    expect(cookingDuel.updated).toBe(reviews[selected[1] as keyof typeof reviews])
  })
  it('notifies a second same-day Italian correction without resubmitting other locales', () => {
    const selected = ["/it/guides/migliore-friggitrice-ad-aria-ninja", "/it/blog/test-ninja-foodi-flexdrawer", "/it/blog/test-ninja-foodi-max-dual-zone", "/it/blog/meilleur-airfryer-xxl-grande-famille", "/it/blog/airfryer-simple-vs-double-panier", "/it/guides/friggitrice-ad-aria-1-o-2-cestelli"]
    const before: Record<string, string> = { ...reviews }
    for (const path of selected) delete before[path]
    before['/it/blog/test-ninja-foodi-flexdrawer'] = '2026-12-05'
    before['/it/blog/test-ninja-foodi-max-dual-zone'] = '2026-12-05'
    const files = ['data/editorial-reviews.json', ...selected.filter((path) => path.includes('/blog/')).map((path) => `lib/blog/articles/${path.split('/').pop()}.ts`)]
    expect(selectChangedUrls(files, before, reviews).sort()).toEqual(selected.map((path) => BASE_URL + path).sort())
    const entry = sitemap().find((item) => item.url === `${BASE_URL}/it/blog/test-ninja-foodi-flexdrawer`)
    expect(new Date(entry!.lastModified!).toISOString()).toBe(new Date(reviews['/it/blog/test-ninja-foodi-flexdrawer']).toISOString())
  }, 15_000)
  it('still notifies translations of an article changed without a locale review', () => {
    const urls = selectChangedUrls(['lib/blog/articles/example.ts'], {}, {})
    expect(urls).toContain(`${BASE_URL}/fr/blog/example`)
    expect(urls).toContain(`${BASE_URL}/us/blog/example`)
  })
})
