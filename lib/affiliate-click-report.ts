/**
 * Reads the affiliate clicks back from a Vercel log export and counts them
 * by placement, market, store and tracking ID (scripts/analytics/affiliate-clicks.ts).
 *
 * /api/click writes one JSON line per click, `{"event":"affiliate_click",…}`.
 * The export can be `vercel logs --json` output (the line is the record's
 * message), a JSON array saved from the dashboard, or raw log text: each
 * record counts once. Lines logged before placements (up to 01/11/2026)
 * have no placement, no tag and their store under `marketplace`; their
 * market follows from the language.
 */
import { AMAZON_MARKETS } from '@/lib/amazon'
import { isValidLang } from '@/lib/i18n'

export const CLICK_EVENT = 'affiliate_click'
const VERDICT_EVENT = 'affiliate_beacon_verdict'
type AffiliateLogEvent = typeof CLICK_EVENT | typeof VERDICT_EVENT
/** Value shown for a field a log line does not have. */
export const NO_VALUE = '(none)'

export interface ClickRecord {
  at: string
  path: string
  lang: string
  market: string
  placement: string
  surface: string
  model: string
  store: string
  targetStore: string
  country: string
  tag: string
  merchant: string
  network: string
  programme: string
  clickref: string
}

export type ClickField = Exclude<keyof ClickRecord, 'at'>

/**
 * A flat `{"event":"affiliate_click",…}` object inside any text (the log
 * line has no nested object); braces and escaped quotes inside its string
 * values do not end it.
 */
const EMBEDDED_AFFILIATE_EVENT = /\{"event":"(?:affiliate_click|affiliate_beacon_verdict)"(?:[^{}"]|"(?:[^"\\]|\\.)*")*\}/g
/** Control, invisible formatting and line separator characters: never printed to the terminal. */
const UNPRINTABLE = /[\p{Cc}\p{Cf}\u2028\u2029]/gu

function text(value: unknown): string {
  const printable = typeof value === 'string' ? value.replace(UNPRINTABLE, '') : ''
  return printable.length > 0 ? printable : NO_VALUE
}

function toRecord(line: Record<string, unknown>): ClickRecord {
  const lang = text(line.lang)
  const marketOfLang = isValidLang(lang) ? AMAZON_MARKETS[lang].market : NO_VALUE
  return {
    at: text(line.at),
    path: text(line.path),
    lang,
    market: typeof line.market === 'string' ? text(line.market) : marketOfLang,
    placement: text(line.placement),
    surface: text(line.surface),
    model: text(line.model),
    store: text(line.store ?? line.marketplace),
    targetStore: text(line.targetStore),
    country: text(line.country),
    tag: text(line.tag),
    merchant: text(line.merchant),
    network: text(line.network),
    programme: text(line.program_id),
    clickref: text(line.clickref),
  }
}

function parseJson(value: string): unknown {
  try {
    return JSON.parse(value)
  } catch {
    return undefined
  }
}

function isAffiliateEvent(value: unknown, event: AffiliateLogEvent): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && (value as Record<string, unknown>).event === event
}

function embeddedEvents(value: string, event: AffiliateLogEvent): Record<string, unknown>[] {
  return [...value.matchAll(EMBEDDED_AFFILIATE_EVENT)].map((match) => parseJson(match[0]))
    .filter((line): line is Record<string, unknown> => isAffiliateEvent(line, event))
}

/** The first matching event in a log record, depth first. */
function eventIn(value: unknown, event: AffiliateLogEvent): Record<string, unknown> | null {
  if (isAffiliateEvent(value, event)) return value
  if (typeof value === 'string') return embeddedEvents(value, event)[0] ?? null
  if (typeof value !== 'object' || value === null) return null
  for (const child of Object.values(value)) {
    const found = eventIn(child, event)
    if (found) return found
  }
  return null
}

function recordsOf(json: unknown): unknown[] {
  return Array.isArray(json) ? json : [json]
}

function extractEvents(exported: string, event: AffiliateLogEvent): Record<string, unknown>[] {
  const match = (record: unknown) => eventIn(record, event)
  const whole = parseJson(exported)
  const lines =
    whole !== undefined
      ? recordsOf(whole).map(match)
      : exported.split('\n').flatMap((line) => {
          const json = parseJson(line)
          return json === undefined ? embeddedEvents(line, event) : recordsOf(json).map(match)
        })
  return lines.filter((line): line is Record<string, unknown> => line !== null)
}

/** Every click of a log export, in the export's order. */
export function extractClicks(exported: string): ClickRecord[] {
  return extractEvents(exported, CLICK_EVENT).map(toRecord)
}

/** Only beacons actually classified by this deployment, never geographic proxies. */
export function extractAffiliateVerdicts(exported: string) {
  const counts = { human: 0, bot: 0, unknown: 0 }
  for (const { verdict } of extractEvents(exported, VERDICT_EVENT)) {
    if (verdict === 'human' || verdict === 'bot') counts[verdict]++
    else counts.unknown++
  }
  return counts
}

export function formatAffiliateVerdicts({ bot, human, unknown }: ReturnType<typeof extractAffiliateVerdicts>) {
  const classified = bot + human
  const total = classified + unknown
  if (!total) return 'Aucun verdict observé dans cet export. Part de robots indéterminée.'
  const share = classified ? ` (${SHARE.format(100 * bot / classified)} %)` : ' (part indéterminée)'
  return `Robots ${bot}/${classified} verdicts déterminés${share}. Indéterminés ${unknown}/${total} beacons observés.`
}

/** Clicks per value of `field`, most clicked first (ties in alphabetical order). */
export function countBy(clicks: readonly ClickRecord[], field: ClickField): [string, number][] {
  const counts = clicks.reduce((acc, click) => acc.set(click[field], (acc.get(click[field]) ?? 0) + 1), new Map<string, number>())
  return [...counts.entries()].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
}

export interface CrossTab {
  rows: string[]
  cols: string[]
  counts: Record<string, Record<string, number>>
}

/** Clicks per pair of values, rows and columns ordered by their totals. */
export function crossTab(clicks: readonly ClickRecord[], rowField: ClickField, colField: ClickField): CrossTab {
  const counts = clicks.reduce<Record<string, Record<string, number>>>((acc, click) => {
    const row = acc[click[rowField]] ?? {}
    return { ...acc, [click[rowField]]: { ...row, [click[colField]]: (row[click[colField]] ?? 0) + 1 } }
  }, {})
  return {
    rows: countBy(clicks, rowField).map(([value]) => value),
    cols: countBy(clicks, colField).map(([value]) => value),
    counts,
  }
}

const SHARE = new Intl.NumberFormat('fr-FR', { minimumFractionDigits: 1, maximumFractionDigits: 1 })
const TOP_PAGES = 10

function countTable(title: string, rows: [string, number][], total: number): string {
  const width = Math.max(...rows.map(([value]) => value.length), 1)
  const lines = rows.map(([value, count]) => `  ${value.padEnd(width)}  ${String(count).padStart(5)}  ${SHARE.format((100 * count) / total)} %`)
  return [title, ...lines].join('\n')
}

function crossTable(title: string, tab: CrossTab): string {
  const width = Math.max(...tab.rows.map((row) => row.length), 1)
  const colWidth = Math.max(...tab.cols.map((col) => col.length), 5)
  const header = `  ${''.padEnd(width)}  ${tab.cols.map((col) => col.padStart(colWidth)).join(' ')}`
  const lines = tab.rows.map(
    (row) => `  ${row.padEnd(width)}  ${tab.cols.map((col) => String(tab.counts[row]?.[col] ?? 0).padStart(colWidth)).join(' ')}`,
  )
  return [title, header, ...lines].join('\n')
}

/** Plain-text report: totals, then clicks per placement, market, store, tracking ID, placement × market and × surface, and page. */
export function formatClickReport(clicks: readonly ClickRecord[]): string {
  if (clicks.length === 0) return 'Aucun clic affilié dans cet export (filtrer les logs sur "affiliate_click").'
  const dates = clicks.map((c) => c.at).filter((at) => at !== NO_VALUE).sort()
  const period = dates.length > 0 ? ` (${dates[0]} → ${dates[dates.length - 1]})` : ''
  const total = clicks.length
  return [
    `${total} clics affiliés${period}`,
    countTable('Par emplacement (placement)', countBy(clicks, 'placement'), total),
    countTable('Par marché (market)', countBy(clicks, 'market'), total),
    countTable('Par boutique du lien (store)', countBy(clicks, 'store'), total),
    countTable('Par boutique visée (targetStore)', countBy(clicks, 'targetStore'), total),
    countTable('Par pays du visiteur (country)', countBy(clicks, 'country'), total),
    countTable('Par identifiant de suivi (tag)', countBy(clicks, 'tag'), total),
    countTable('Par marchand', countBy(clicks, 'merchant'), total),
    countTable('Par réseau', countBy(clicks, 'network'), total),
    crossTable('Programme × marché', crossTab(clicks, 'programme', 'market')),
    crossTable('Emplacement × marché', crossTab(clicks, 'placement', 'market')),
    crossTable('Emplacement × position (surface : after-h2 = milieu d\'article, bottom = fin)', crossTab(clicks, 'placement', 'surface')),
    countTable(`Pages (${TOP_PAGES} premières)`, countBy(clicks, 'path').slice(0, TOP_PAGES), total),
  ].join('\n\n')
}
