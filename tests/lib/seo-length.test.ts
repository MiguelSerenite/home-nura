import { describe, it, expect } from 'vitest'
import { DESCRIPTION_MAX, TITLE_MAX, fitDescription, fitTitle } from '@/lib/seo-length'
import { getProblem, getCategory } from '@/lib/catalog'
import { getProblemContent, getProblemMetaDescription } from '@/lib/catalog/content'
import { getProblemGuide } from '@/lib/catalog/problem-guides'
import { PROBLEMS } from '@/lib/catalog/problems'
import { LANGUAGES } from '@/lib/i18n'

describe('fitTitle', () => {
  it('keeps titles of 60 characters or less untouched', () => {
    expect(fitTitle('Blog | Home Nura', 'fr')).toBe('Blog | Home Nura')
  })

  it('drops the brand suffix first', () => {
    const base = 'Les meilleurs aspirateurs robots pour poils danimaux 2026'
    expect(fitTitle(`${base} | Home Nura`, 'fr')).toBe(base)
  })

  it('stops at a clause break, keeping a question mark', () => {
    expect(fitTitle('Mon lave-vaisselle laisse des traces blanches sur les verres, que faire ?', 'fr')).toBe(
      'Mon lave-vaisselle laisse des traces blanches sur les verres'
    )
    expect(fitTitle('Pourquoi mon thermostat connecté perd-il le Wi-Fi ? Causes et solutions simples', 'fr')).toBe(
      'Pourquoi mon thermostat connecté perd-il le Wi-Fi ?'
    )
  })

  it('otherwise ends on a word that can close a phrase, in the page language', () => {
    expect(fitTitle('Mi localizador de objetos marca una ubicación a cientos de metros de la real', 'es')).toBe(
      'Mi localizador de objetos marca una ubicación a cientos'
    )
    expect(fitTitle("Le lame del mio robot tagliaerba si consumano troppo in fretta e strappano l'erba", 'it')).toBe(
      'Le lame del mio robot tagliaerba si consumano troppo'
    )
  })
})

describe('fitDescription', () => {
  it('keeps descriptions of 155 characters or less untouched', () => {
    expect(fitDescription('Court.', 'fr')).toBe('Court.')
  })

  it('keeps whole sentences', () => {
    const d = 'My coffee machine filter is clogged. This symptom is common and usually harmless. In most cases, a targeted clean or a small change in usage fixes the problem in under ten minutes.'
    expect(fitDescription(d, 'en')).toBe('My coffee machine filter is clogged. This symptom is common and usually harmless.')
  })

  it('ends a long first sentence on a clause, with a period', () => {
    const d = "La gaine d'un climatiseur mobile est chaude car elle transporte la chaleur extraite de la pièce, mais si elle fuit, est pliée ou non isolée, une partie de cette chaleur revient dans la pièce."
    const fitted = fitDescription(d, 'fr')
    expect(fitted.length).toBeLessThanOrEqual(DESCRIPTION_MAX)
    expect(fitted).toBe("La gaine d'un climatiseur mobile est chaude car elle transporte la chaleur extraite de la pièce, mais si elle fuit, est pliée ou non isolée.")
  })
})

describe('troubleshooting pages in every language', () => {
  it('get a title of 60 characters or less and a description of 155 or less, without an ellipsis', () => {
    for (const lang of LANGUAGES) {
      for (const p of PROBLEMS) {
        const problem = getProblem(p.slug)!
        const category = getCategory(problem.categorySlug)
        if (!category) continue
        const title = fitTitle(`${getProblemContent(lang, problem, category).title} | Home Nura`, lang)
        const description = fitDescription(
          getProblemGuide(lang, problem.slug)?.intro ?? getProblemMetaDescription(lang, problem, category),
          lang
        )
        expect(title.length, `${lang}/${p.slug}: ${title}`).toBeLessThanOrEqual(TITLE_MAX)
        expect(description.length, `${lang}/${p.slug}: ${description}`).toBeLessThanOrEqual(DESCRIPTION_MAX)
        expect(`${title} ${description}`, `${lang}/${p.slug}`).not.toMatch(/…|\.\.\./)
        expect(description, `${lang}/${p.slug}`).toMatch(/[.!?]$/)
      }
    }
  })
})
