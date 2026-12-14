import { describe, it, expect } from 'vitest'
import { getAllArticles } from '@/lib/blog'
import { ARTICLE_MODELS, getArticleModels } from '@/lib/blog/article-models'
import { getArticleRecommendations } from '@/lib/blog/article-products'

describe('article models', () => {
  const slugs = new Set(getAllArticles().map((a) => a.slug))

  it('only references existing articles', () => {
    expect(Object.keys(ARTICLE_MODELS).filter((s) => !slugs.has(s))).toEqual([])
  })

  it('prefers catalog products, and falls back to cited models with store search links', () => {
    const withCatalog = getArticleRecommendations({ slug: 'cafetiere-connectee-guide', pillar: 'cuisine-connectee' }, 'fr')
    expect(withCatalog?.kind).toBe('catalog')
    const lock = getArticleRecommendations({ slug: 'serrure-connectee-guide', pillar: 'securite-maison' }, 'es')
    expect(lock?.kind).toBe('models')
    if (lock?.kind === 'models') {
      expect(lock.models[0]).toMatchObject({
        name: 'Nuki Smart Lock Pro (5th generation)',
        url: 'https://www.amazon.fr/s?k=Nuki+Smart+Lock+Pro+%285th+generation%29&tag=homenuraes-21',
      })
      // The manufacturer's photo comes along when data/product-images.json has one.
      expect(lock.models[0].photo?.id).toBe('nuki-smart-lock-pro-5th-gen')
    }
    expect(getArticleRecommendations({ slug: 'meal-prep-airfryer-semaine', pillar: 'culture' }, 'fr')).toBeNull()
  })

  it('caps the list at 5 non-empty, unique model names', () => {
    for (const slug of Object.keys(ARTICLE_MODELS)) {
      const models = getArticleModels(slug)
      expect(models.length, slug).toBeGreaterThan(0)
      expect(models.length, slug).toBeLessThanOrEqual(5)
      expect(new Set(models).size, slug).toBe(models.length)
      expect(models.every((m) => m.trim().length > 2), slug).toBe(true)
    }
  })

  it('returns nothing for articles without cited models', () => {
    expect(getArticleModels('meal-prep-airfryer-semaine')).toEqual([])
  })
})


it('adds the exact Xiaomi Lite as a sixth, distinct offer only in its four editions', () => {
  const slug = 'guide-purificateur-air-2026'
  const original = getArticleModels(slug)
  for (const lang of ['nl', 'de', 'it', 'es']) {
    expect(getArticleModels(slug, lang)).toEqual([...original, 'Xiaomi Smart Air Purifier 4 Lite'])
  }
  expect(getArticleModels(slug, 'fr')).toEqual(original)
  expect(getArticleModels(slug, 'us')).toEqual(original)
})
