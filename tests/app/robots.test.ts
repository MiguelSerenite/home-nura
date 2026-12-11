import { describe, it, expect } from 'vitest'
import robots, { LLMS_TXT_LINE, robotsTxt } from '@/lib/robots'
import { BASE_URL } from '@/lib/seo'
import { GET } from '@/app/robots.txt/route'
// Next.js's own robots.txt writer, to prove the route serves the same rules.
import { resolveRobots } from 'next/dist/build/webpack/loaders/metadata/resolve-route-data'

describe('lib/robots.ts', () => {
  const result = robots()
  const rules = Array.isArray(result.rules) ? result.rules : [result.rules]
  const wildcardRule = rules.find((r) => r.userAgent === '*')
  const wildcardDisallow = (
    Array.isArray(wildcardRule?.disallow)
      ? wildcardRule?.disallow
      : [wildcardRule?.disallow]
  ) as string[]

  it('ends with a catch-all wildcard rule', () => {
    expect(rules.length).toBeGreaterThanOrEqual(2)
    expect(rules[rules.length - 1].userAgent).toBe('*')
  })

  it('includes explicit rules for major AI crawlers', () => {
    const userAgents = rules.map((r) => r.userAgent)
    for (const bot of [
      'GPTBot',
      'ClaudeBot',
      'anthropic-ai',
      'Google-Extended',
      'PerplexityBot',
      'CCBot',
      'Amazonbot',
      // AI *search* agents — they fetch pages live to cite them in answers
      'OAI-SearchBot',
      'Claude-SearchBot',
      'Claude-User',
      'Perplexity-User',
      'bingbot',
    ]) {
      expect(userAgents, `missing explicit rule for ${bot}`).toContain(bot)
    }
  })

  it('allows the search indexers while declining training use', () => {
    for (const agent of ['Googlebot', 'bingbot', 'OAI-SearchBot', 'Claude-SearchBot', 'Applebot', 'meta-webindexer']) {
      expect(rules.find(({ userAgent }) => userAgent === agent)).toMatchObject({ allow: '/', disallow: ['/admin/', '/api/'] })
    }
    for (const agent of ['GPTBot', 'ClaudeBot', 'Google-Extended', 'Applebot-Extended', 'Meta-ExternalAgent', 'CCBot']) {
      expect(rules.find(({ userAgent }) => userAgent === agent)).toEqual({ userAgent: agent, disallow: '/' })
    }
  })

  it('the public crawl rules disallow /api/ and /admin/', () => {
    for (const rule of rules.filter(({ allow }) => allow === '/')) {
      const disallow = Array.isArray(rule.disallow) ? rule.disallow : [rule.disallow]
      expect(disallow, `rule for ${rule.userAgent}`).toEqual(
        expect.arrayContaining(['/api/', '/admin/'])
      )
    }
  })

  it('no rule blocks /_next/ — crawlers need the CSS, JS, fonts and images to render pages', () => {
    // Search Console listed /_next/static/media/*.woff2 under "Blocked by
    // robots.txt" (2026-11-16). Google asks that render resources stay
    // crawlable; /_next/image also serves every optimised product photo.
    for (const rule of rules.filter(({ allow }) => allow === '/')) {
      const disallow = Array.isArray(rule.disallow) ? rule.disallow : [rule.disallow]
      for (const path of disallow as string[]) {
        expect('/_next/static/'.startsWith(path), `rule for ${rule.userAgent}: ${path}`).toBe(false)
        expect('/_next/image'.startsWith(path), `rule for ${rule.userAgent}: ${path}`).toBe(false)
      }
    }
  })

  it('wildcard rule disallows internal /api routes', () => {
    expect(wildcardDisallow).toContain('/api/')
  })

  it('points to the sitemap on the canonical host', () => {
    expect(result.sitemap).toBe(`${BASE_URL}/sitemap.xml`)
  })

  it('declares the canonical host', () => {
    expect(result.host).toBe(BASE_URL)
  })

  it('does NOT disallow legal pages — they use meta-robots noindex', () => {
    // Disallowing in robots.txt would prevent Google from reading the
    // noindex directive. Must remain crawlable even though indexed: false.
    for (const rule of rules.filter(({ allow }) => allow === '/')) {
      const disallow = Array.isArray(rule.disallow) ? rule.disallow : [rule.disallow]
      const asString = disallow.join(' ')
      expect(asString).not.toMatch(/mentions-legales|politique-confidentialite|politique-cookies/)
    }
  })
})

describe('robots.txt route (app/robots.txt/route.ts)', () => {
  it('writes the rules exactly as the Next.js metadata route did', () => {
    expect(robotsTxt().startsWith(resolveRobots(robots()))).toBe(true)
  })

  it('ends with the /llms.txt line for AI assistants, after a blank line', () => {
    expect(LLMS_TXT_LINE).toBe(`# Fichier pour les assistants IA : ${BASE_URL}/llms.txt`)
    expect(robotsTxt()).toBe(`${resolveRobots(robots())}\n${LLMS_TXT_LINE}\n`)
  })

  it('serves the file as plain text', async () => {
    const res = GET()
    expect(res.headers.get('content-type')).toBe('text/plain; charset=utf-8')
    expect(await res.text()).toBe(robotsTxt())
  })
})
