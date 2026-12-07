import { createElement, Fragment } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import FaqSection from '@/components/FaqSection'
import { getCategory, getCategoryFaq } from '@/lib/catalog'

describe('portable heater safety FAQ', () => {
  it.each([
    { locale: 'es', question: /radiador de aceite.*toda la noche/, advice: /Apaga .* antes de irte a dormir/, wallSocket: /toma de pared, sin alargadores ni regletas/ },
    { locale: 'en', question: /heater into an extension lead/, advice: /Never use an extension lead or a multiway adaptor/, wallSocket: /directly into a wall socket/ },
    { locale: 'ca', question: /heater into an extension cord/, advice: /Never use an extension cord or a power bar/, wallSocket: /directly into a wall outlet/ },
    { locale: 'nl', question: /kachel veilig op een verlengsnoer/, advice: /zonder verlengsnoer, stekkerdoos/, wallSocket: /rechtstreeks aan op een wandstopcontact/ },
    { locale: 'pl', question: /grzejnik olejowy.*na noc/, advice: /Wyłącz .* przed snem/, wallSocket: /bezpośrednio do gniazdka ściennego, bez przedłużacza/ },
  ] as const)('shows the same safety advice to people and crawlers in $locale', ({ locale, question, advice, wallSocket }) => {
    const faqs = getCategoryFaq(locale, getCategory('chauffages-appoint')!)
    const answer = faqs.find((entry) => question.test(entry.question))
    expect(answer?.answer).toMatch(advice)
    expect(answer?.answer).toMatch(wallSocket)

    const html = renderToStaticMarkup(createElement(FaqSection, { faqs, title: 'FAQ' }))
    const schema = html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)!
    expect(JSON.parse(schema[1]).mainEntity.find((entry: { name: string }) => entry.name === answer!.question)?.acceptedAnswer.text).toBe(answer!.answer)
    expect(html.replace(schema[0], '')).toContain(renderToStaticMarkup(createElement(Fragment, null, answer!.answer)))
  })
})
