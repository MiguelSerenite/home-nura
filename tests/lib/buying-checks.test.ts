import { describe, expect, it } from 'vitest'
import { getArticleBySlug } from '@/lib/blog'
import { LANGUAGES } from '@/lib/i18n'

describe('Manufacturer checks across translations', () => {
  const coffee = getArticleBySlug('cafetiere-connectee-guide')!
  const windows = getArticleBySlug('robot-lave-vitre-comparatif')!
  for (const lang of LANGUAGES) {
    it('links to DeLonghi compatibility and avoids attributing Coffee Link to Rivelia in ' + lang, () => {
      const body = coffee.content[lang]!
      expect(body).toContain('delonghi.com/en/e/app/coffee/availability')
      const row = body.split('<tr>').find(r => r.startsWith("<td>De'Longhi Rivelia"))?.split('</tr>')[0]
      expect(row).toContain('EXAM440.55.B')
      expect(row).not.toContain('Coffee Link')
    })
    it('uses the clear pane minimum for the W2 Omni in ' + lang, () => {
      const body = windows.content[lang]!
      expect(body).toContain('ecovacs.com/uk/shop/winbot-window-cleaning-robot/winbot-w2-omni')
      expect(body).toContain('30 × 40 cm')
      expect(body).not.toMatch(/30 × 30 cm|12 × 12 in/)
    })
  }
})
