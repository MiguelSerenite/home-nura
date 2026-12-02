import type { MetadataRoute } from 'next'
import { BASE_URL } from './seo'

/**
 * robots.txt — Phase U (expands Phase T)
 *
 * Strategy: maximum visibility to every well-behaved crawler, including
 * AI bots that feed LLM training + retrieval (GPTBot, ClaudeBot, etc.).
 * Home Nura is an affiliate discovery site — being quotable inside
 * LLM answers drives traffic the same way organic SERPs do.
 *
 * Contract:
 *   - Every AI crawler is listed explicitly (rather than relying on
 *     the `*` fallback) so the intent is documented and so that changing
 *     one bot's rules later doesn't require touching the others.
 *   - Every rule disallows `/admin/` and `/api/` — internal routes with
 *     no indexable HTML. `/_next/` stays crawlable (render resources).
 *   - Legal pages (mentions-legales, politique-confidentialite,
 *     politique-cookies) are NOT disallowed here — they're noindex'd
 *     via per-page `robots` metadata instead. Disallowing them in
 *     robots.txt would block Google from *reading* the noindex tag.
 *   - Points to the canonical sitemap and declares the canonical host.
 *
 * Served by app/robots.txt/route.ts (robotsTxt below) rather than an
 * app/robots.ts metadata route, because Next.js cannot write a comment
 * line: the file ends with the pointer to /llms.txt for AI assistants
 * (passe SEO du 01/12/2026). robotsTxt writes the rules exactly as
 * Next.js did (same order, same blank lines).
 *
 * Note: this file REPLACES the legacy `public/robots.txt`. Next.js
 * serves whichever is found first, and `public/*` wins over `app/*`,
 * so the static file must stay deleted or it will shadow this module.
 */

// `/_next/` is deliberately NOT listed: it serves the CSS, JS, fonts and
// optimised images (`/_next/image`) crawlers need to render the pages.
// Search Console reported `/_next/static/media/*.woff2` as "Blocked by
// robots.txt" (2026-11-16) while it was disallowed.
const INTERNAL_PATHS = ['/admin/', '/api/']

// Crawlers we want to explicitly welcome. Listing them one-by-one (rather
// than letting them fall through to the `*` rule) makes the intent legible
// and lets us tighten or relax per-bot rules in the future without a rewrite.
const ALLOWED_AI_CRAWLERS = [
  // OpenAI — GPTBot (training), OAI-SearchBot (ChatGPT search index),
  // ChatGPT-User (live fetch when a user asks about a page)
  'GPTBot',
  'OAI-SearchBot',
  'ChatGPT-User',
  // Anthropic (Claude) — training, search index and live user fetch
  'ClaudeBot',
  'Claude-SearchBot',
  'Claude-User',
  'anthropic-ai',
  // Google (Gemini, Bard, and other generative products)
  'Google-Extended',
  // Perplexity — index + live user fetch
  'PerplexityBot',
  'Perplexity-User',
  // Microsoft Bing — powers Copilot and is a retrieval source for
  // ChatGPT search; listed explicitly to document the intent
  'bingbot',
  // Apple Intelligence, DuckDuckGo AI answers, Meta AI, Mistral Le Chat
  'Applebot-Extended',
  'DuckAssistBot',
  'Meta-ExternalAgent',
  'MistralAI-User',
  // Common Crawl (feeds many LLM training sets)
  'CCBot',
  // Amazon
  'Amazonbot',
  // ByteDance (Doubao, etc.)
  'Bytespider',
  // Cohere
  'cohere-ai',
]

export default function robots(): MetadataRoute.Robots {
  const perBotRules = ALLOWED_AI_CRAWLERS.map((userAgent) => ({
    userAgent,
    allow: '/',
    disallow: INTERNAL_PATHS,
  }))

  return {
    rules: [
      // Explicit opt-in for AI crawlers — order matters: specific rules
      // should come before the wildcard so crawlers can match their own
      // entry instead of falling through.
      ...perBotRules,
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
