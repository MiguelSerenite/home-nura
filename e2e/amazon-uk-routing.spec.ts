import { expect, test } from '@playwright/test'

const GIFT = '/en/christmas-gifts'
const DUEL = '/en/blog/ninja-vs-philips-quel-choisir'
const samples = [GIFT, GIFT + '/parents', GIFT + '/secret-santa', DUEL, '/en', '/en/guides/airfryers', '/en/entretien-maison/aspirateurs-robots']

function affiliateLinks(html: string) {
  return [...html.matchAll(/<a\b[^>]*\shref="(https:\/\/www\.amazon\.(?:fr|co\.uk)\/[^"]+)"/g)]
    .map(([, href]) => new URL(href.replaceAll('&amp;', '&')))
    .filter((url) => url.searchParams.has('tag'))
}

test('British English pages serve direct UK affiliate links in the initial response', async ({ request }) => {
  for (const path of samples) {
    const response = await request.get(path, { headers: { 'x-vercel-ip-country': 'GB' } })
    expect(response.ok(), path).toBe(true)
    const html = await response.text()
    expect(response.headers()['cache-control'], path).toContain('no-store')
    expect(html, path).toMatch(/As an Amazon Associate|qualifying purchases/i)
    const links = affiliateLinks(html)
    expect(links.length, path).toBeGreaterThan(0)
    expect(links.every((link) => link.hostname === 'www.amazon.co.uk' && link.searchParams.get('tag') === 'homenurauk-21'), path).toBe(true)
    if (path === DUEL) {
      expect(links.some((link) => link.pathname === '/dp/B0D9S9Y16Y')).toBe(true)
      expect(links.some((link) => link.pathname === '/dp/B0D67569TZ')).toBe(true)
    }
    if (path === GIFT) {
      expect(links.some((link) => link.pathname === '/s' && !!link.searchParams.get('k'))).toBe(true)
      expect(html).toContain('www.amazon.co.uk/gp/help/customer/display.html?nodeId=GR4836Q7YLZ8M5QK')
      expect(html).not.toContain('digprjsurvey.amazon.co.uk')
    }
  }
})

test('FR, IE and DE keep the existing English store behaviour after a GB request', async ({ request }) => {
  for (const path of [GIFT, DUEL]) {
    const original = affiliateLinks(await (await request.get(path)).text()).map((link) => link.href)
    const british = await request.get(path, { headers: { 'x-vercel-ip-country': 'GB' } })
    expect(british.ok()).toBe(true)
    for (const country of ['IE', 'DE', 'FR']) {
      const response = await request.get(path, { headers: { 'x-vercel-ip-country': country } })
      expect(response.ok(), path + ' ' + country).toBe(true)
      const links = affiliateLinks(await response.text())
      expect(links.some((link) => link.hostname === 'www.amazon.fr' && link.searchParams.get('tag') === 'homenuraen05-21')).toBe(true)
      expect(links.map((link) => link.href)).toEqual(original)
    }
  }
})
