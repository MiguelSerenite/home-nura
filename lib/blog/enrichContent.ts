/**
 * Adds buy links to an article's HTML, driven by the models the article
 * itself recommends (see getArticleAffiliateModels):
 *
 * - in-text CTA boxes: after an h2 section that names one of the models,
 *   at most MAX_INLINE_CTAS per article, each model at most once, and only
 *   after the mid-article product block (inserted before the 2nd h2);
 * - comparison tables: a cell that names a model links that name.
 *
 * Where the text names none of the article's models nothing is added:
 * no link at all beats a link to the wrong product. On the US and Canadian
 * versions a model without a market equivalent (`unlinked`) is still matched,
 * so its mentions are never read as another model, but gets no link.
 *
 * Links carry `data-aff-*` attributes (placement `body_link` for the CTA
 * boxes, `table` for table cells); AffiliateClickTracker records the
 * clicks (this HTML is rendered with dangerouslySetInnerHTML).
 */
import type { ClickPlacement } from '@/lib/affiliate-click'
import type { ArticleAffiliateModel } from '@/lib/blog/article-products'
import { bestMatch, findMentions, modelKey, normalizeTokens, type ModelKey } from '@/lib/blog/model-match'
import { regionalArticleOffers } from '@/lib/blog/regional-article-offers'
import type { ArticleOfferMarket } from '@/lib/blog/article-market-route'

const MAX_INLINE_CTAS = 2
/** Product block position: before this h2 (see splitBeforeNthH2 in the page). */
const PRODUCT_BLOCK_H2 = 2
/** A cell is a model name, not a sentence, when it has at most this many extra tokens. */
const MAX_CELL_EXTRA_TOKENS = 4

const AFFILIATE_REL = 'sponsored nofollow noopener noreferrer'

/** Click placement and legacy surface of each kind of in-article link. */
const LINK_KINDS = {
  inline: { placement: 'body_link', surface: 'inline' },
  table: { placement: 'table', surface: 'table' },
} as const satisfies Record<string, { placement: ClickPlacement; surface: string }>
type LinkKind = keyof typeof LINK_KINDS

const LABELS: Record<string, { button: string; note: string }> = {
  fr: { button: 'Voir le prix sur Amazon', note: 'Lien affilié Amazon' },
  en: { button: 'Check price on Amazon', note: 'Amazon affiliate link' },
  de: { button: 'Preis bei Amazon prüfen', note: 'Amazon-Affiliate-Link' },
  es: { button: 'Ver precio en Amazon', note: 'Enlace de afiliado de Amazon' },
  it: { button: 'Vedi il prezzo su Amazon', note: 'Link affiliato Amazon' },
  nl: { button: 'Bekijk de prijs op Amazon', note: 'Amazon-affiliatelink' },
  pl: { button: 'Sprawdź cenę na Amazon', note: 'Link afiliacyjny Amazon' },
  sv: { button: 'Se priset på Amazon', note: 'Affiliatelänk till Amazon' },
  us: { button: 'View on Amazon', note: 'Amazon affiliate link' },
  ca: { button: 'Check price on Amazon', note: 'Amazon affiliate link' },
}

export function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
}

const stripTags = (html: string) => html.replace(/<[^>]+>/g, ' ')

function linkAttributes(model: ArticleAffiliateModel, kind: LinkKind): string {
  const { placement, surface } = LINK_KINDS[kind]
  const asin = model.asin ? ` data-aff-asin="${escapeHtml(model.asin)}"` : ''
  return (
    `href="${escapeHtml(model.url)}" target="_blank" rel="${AFFILIATE_REL}" data-aff-placement="${placement}"` +
    ` data-aff-surface="${surface}" data-aff-model="${escapeHtml(model.name)}"${asin}`
  )
}

export function inlineCtaHtml(model: ArticleAffiliateModel, lang: string): string {
  const labels = LABELS[lang] ?? LABELS.fr
  return (
    '<aside class="not-prose my-8 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-brand-100 bg-brand-50 p-4 sm:p-5">' +
    `<span class="min-w-0"><span class="block text-sm font-bold text-slate-900">${escapeHtml(model.label)}</span>` +
    `<span class="block text-xs text-slate-600">${labels.note}</span></span>` +
    `<a ${linkAttributes(model, 'inline')} class="inline-flex min-h-12 shrink-0 items-center rounded-full bg-brand-600 px-5 text-sm font-bold text-white hover:bg-brand-700 active:bg-brand-700 transition-colors">${labels.button} →</a>` +
    '</aside>'
  )
}

/** Models a section names, each once, in reading order. */
function modelsNamed(sectionHtml: string, keys: readonly ModelKey[]): number[] {
  const mentions = findMentions(normalizeTokens(stripTags(sectionHtml)), keys)
  return [...new Set(mentions.map((m) => m.model))]
}

/** Existing copy stays in the article. Only the purchase destination is regional. */
function regionalModel(model: ArticleAffiliateModel, market: ArticleOfferMarket): ArticleAffiliateModel | undefined {
  const [offer] = regionalArticleOffers([model.name], market)
  return offer ? { ...model, asin: undefined, name: offer.name, label: offer.name, url: offer.url } : undefined
}

interface CtaState {
  parts: readonly string[]
  used: ReadonlySet<string>
}

/**
 * One CTA after each section naming a model not yet promoted, up to
 * MAX_INLINE_CTAS. When the article's own top pick (models[0], cited) is
 * named after the product block, it gets the first CTA: a review promotes
 * its product before the alternatives it compares it with.
 */
function addInlineCtas(
  html: string,
  models: readonly ArticleAffiliateModel[],
  keys: readonly ModelKey[],
  lang: string,
  market: ArticleOfferMarket | undefined,
): string {
  const sections = html.split(/(?=<h2[\s>])/i)
  const named = sections.reduce<{ h2Count: number; models: number[][] }>(
    (acc, section) => {
      const h2Count = acc.h2Count + (/^<h2[\s>]/i.test(section) ? 1 : 0)
      const eligible = h2Count >= PRODUCT_BLOCK_H2
      return { h2Count, models: [...acc.models, eligible ? modelsNamed(section, keys) : []] }
    },
    { h2Count: 0, models: [] },
  ).models
  const offers = models.map((model) => {
    if (model.unlinked) return undefined
    return market ? regionalModel(model, market) : model
  })
  const lead = models[0]?.cited && named.some((matches) => matches.includes(0)) ? offers[0] : undefined
  const initial: CtaState = { parts: [], used: new Set() }
  const { parts } = sections.reduce<CtaState>((state, section, i) => {
    const leadPending = lead && !state.used.has(lead.name)
    const offer = state.used.size < MAX_INLINE_CTAS
      ? named[i].map((index) => offers[index])
        .find((candidate) => candidate && !state.used.has(candidate.name) && (!leadPending || candidate === lead))
      : undefined
    if (!offer) return { parts: [...state.parts, section], used: state.used }
    return {
      parts: [...state.parts, section + inlineCtaHtml(offer, market ?? lang)],
      used: new Set([...state.used, offer.name]),
    }
  }, initial)
  return parts.join('')
}

/** Links each model once per table: the first cell that is its name. */
function linkTable(tableHtml: string, models: readonly ArticleAffiliateModel[], keys: readonly ModelKey[], market: ArticleOfferMarket | undefined): string {
  const linked = new Set<number>()
  return tableHtml.replace(/(<td\b[^>]*>)([\s\S]*?)(<\/td>)/gi, (cell, open: string, inner: string, close: string) => {
    if (/<a\b/i.test(inner)) return cell
    const text = stripTags(inner)
    const match = bestMatch(text, keys)
    if (!match || linked.has(match.model) || models[match.model].unlinked) return cell
    if (normalizeTokens(text).length > match.end - match.start + MAX_CELL_EXTRA_TOKENS) return cell
    linked.add(match.model)
    const model = models[match.model]
    const linkedName = '<a ' + linkAttributes(model, 'table') + '>' + inner + '</a>'
    if (!market) return open + linkedName + close
    // Keep the table's editorial name and specifications independent of the region.
    const local = regionalModel(model, market)
    return local
      ? open + inner + ' <a ' + linkAttributes(local, 'table') + '>View ' + escapeHtml(local.label) + ' on Amazon</a>' + close
      : cell
  })
}

function linkTables(html: string, models: readonly ArticleAffiliateModel[], keys: readonly ModelKey[], market: ArticleOfferMarket | undefined): string {
  return html.replace(/<table\b[\s\S]*?<\/table>/gi, (table) => linkTable(table, models, keys, market))
}

export function enrichArticleHtml(html: string, models: readonly ArticleAffiliateModel[], lang: string, market?: ArticleOfferMarket): string {
  if (models.length === 0) return html
  const offerMarket = market ?? (lang === 'us' || lang === 'ca' ? lang : undefined)
  const keys = models.map((m) => modelKey(m.name))
  return addInlineCtas(linkTables(html, models, keys, offerMarket), models, keys, lang, offerMarket)
}
