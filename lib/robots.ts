import type { MetadataRoute } from 'next'
import { BASE_URL } from './seo'

/** Public indexers can crawl editorial pages. Training preferences are declared separately. */
// `/_next/` is deliberately NOT listed: it serves the CSS, JS, fonts and
// optimised images (`/_next/image`) crawlers need to render the pages.
// Search Console reported `/_next/static/media/*.woff2` as "Blocked by
// robots.txt" (2026-11-16) while it was disallowed.
const INTERNAL_PATHS = ['/admin/', '/api/']

const SEARCH_AGENTS = [
  'Googlebot',
  'bingbot',
  'OAI-SearchBot',
  'ChatGPT-User',
  'Claude-SearchBot',
  'Claude-User',
  'PerplexityBot',
  'Perplexity-User',
  'Applebot',
  'meta-webindexer',
  'DuckAssistBot',
  'MistralAI-User',
] as const

// Apple and Google implement these opt-outs separately from their search agents.
const TRAINING_AGENTS = [
  'GPTBot',
  'ClaudeBot',
  'anthropic-ai',
  'Google-Extended',
  'Applebot-Extended',
  'Meta-ExternalAgent',
  'CCBot',
  'Amazonbot',
  'Bytespider',
  'cohere-ai',
] as const

export default function robots(): MetadataRoute.Robots {
  const perBotRules = SEARCH_AGENTS.map((userAgent) => ({
    userAgent,
    allow: '/',
    disallow: INTERNAL_PATHS,
  }))

  return {
    rules: [
      ...perBotRules,
      ...TRAINING_AGENTS.map((userAgent) => ({ userAgent, disallow: '/' })),
      // Fallback for every other crawler (Googlebot, Bingbot, etc.).
      {
        userAgent: '*',
        allow: '/',
        disallow: INTERNAL_PATHS,
      },
    ],
    sitemap: `${BASE_URL}/sitemap.xml`,
    host: BASE_URL,
  }
}

/** Closing comment of robots.txt: where AI assistants find the site summary. */
export const LLMS_TXT_LINE = `# Fichier pour les assistants IA : ${BASE_URL}/llms.txt`

const asList = (value: string | string[] | undefined): string[] =>
  value === undefined ? [] : Array.isArray(value) ? value : [value]

/** robots.txt text: the rules as Next.js formats them, then the /llms.txt line. */
export function robotsTxt(data: MetadataRoute.Robots = robots()): string {
  const rules = Array.isArray(data.rules) ? data.rules : [data.rules]
  const blocks = rules.map((rule) =>
    [
      ...asList(rule.userAgent ?? '*').map((agent) => `User-Agent: ${agent}`),
      ...asList(rule.allow).map((path) => `Allow: ${path}`),
      ...asList(rule.disallow).map((path) => `Disallow: ${path}`),
      ...(rule.crawlDelay ? [`Crawl-delay: ${rule.crawlDelay}`] : []),
    ].join('\n') + '\n\n'
  )
  const footer = [
    ...(data.host ? [`Host: ${data.host}`] : []),
    ...asList(data.sitemap).map((url) => `Sitemap: ${url}`),
  ]
  return `${blocks.join('')}${footer.map((line) => `${line}\n`).join('')}\n${LLMS_TXT_LINE}\n`
}
