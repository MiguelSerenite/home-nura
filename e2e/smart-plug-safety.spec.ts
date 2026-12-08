import { expect, test } from '@playwright/test'
import { LANGUAGES } from '../lib/i18n'
import { SMART_PLUG_SAFETY } from '../lib/smart-plug-safety'

const oldAdvice = /air fryer included|piloter votre airfryer|airfryer aus der ferne steuern|freidora de aire incluida|friggitrice ad aria compresa|elk apparaat mee programmeerbaar|także frytkownicę|airfryern inräknad|controlling your air fryer/i

for (const lang of LANGUAGES) {
  test(`smart plug guide ${lang} explains safe use in HTML and FAQ schema`, async ({ request }) => {
    const response = await request.get(`/${lang}/cuisine-connectee/prises-connectees`)
    expect(response.ok()).toBe(true)
    const html = await response.text()
    const safety = SMART_PLUG_SAFETY[lang]
    expect(html).toContain('aria-labelledby="plug-safety"')
    expect(html).toContain(safety.heading)
    expect(html).toContain(safety.warning)
    expect(html).toContain(safety.summary)
    const scripts = [...html.matchAll(/<script[^>]+type="application\/ld\+json"[^>]*>(.*?)<\/script>/gs)]
    const faq = scripts.map(([, body]) => JSON.parse(body)).find((schema) => schema['@type'] === 'FAQPage')
    expect(faq?.mainEntity?.some((item: { acceptedAnswer?: { text?: string } }) =>
      item.acceptedAnswer?.text === safety.warning,
    )).toBe(true)
    expect(html).not.toMatch(oldAdvice)
  })
}
