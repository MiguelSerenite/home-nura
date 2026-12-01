// SERP length limits for <title> and meta description, applied by
// buildPageMetadata to every page in every locale.
//
// Google shows about 60 characters of a title and 155 of a description.
// A longer text used to be cut on a word boundary and closed with "…",
// which Google then displays as a broken sentence (passe SEO du
// 01/12/2026: 1 271 titles over 60 and 2 700 descriptions cut by "…").
// The rule is now: never an ellipsis; keep whole sentences, else stop at
// a clause break, else just before a phrase (preposition, conjunction),
// else on the last word that can end a phrase.

import type { Lang } from './i18n'
import { isWeakEnding, startsPhrase } from './seo-length-words'

export const TITLE_MAX = 60
export const DESCRIPTION_MAX = 155
export const BRAND_SUFFIX = ' | Home Nura'

/** A cut shorter than this reads as a stub: try the next rule instead. */
const TITLE_MIN = 30
const DESCRIPTION_MIN = 70
/** Whole sentences this long are enough; shorter ones get part of the next sentence. */
const DESCRIPTION_FULL = 120
/** Shortest part of a sentence worth adding after whole sentences. */
const CLAUSE_MIN = 25

/** Places where a title can stop on its own, after the text before them. */
const TITLE_BREAKS = [' | ', ' – ', ' — ', ' - ', ' : ', ': ', ' ? ', '? ', ' ; ', '; ', ', ', ' (']
/** Places where a description clause can stop (a period is then added). */
const CLAUSE_BREAKS = [' ; ', '; ', ' : ', ': ', ' – ', ' — ', ', ', ' (']

const TRAILING_PUNCTUATION = /[\s,;:–—\-(|…]+$/u

function tidyEnd(text: string): string {
  return text.replace(TRAILING_PUNCTUATION, '').trimEnd()
}

/** Drop the words a phrase cannot end on, then trailing punctuation. */
function closePhrase(words: readonly string[], lang: Lang): string {
  let end = words.length
  while (end > 1 && isWeakEnding(words[end - 1], lang)) end--
  return tidyEnd(words.slice(0, end).join(' '))
}

/** Longest prefix of `text` that ends just before one of `breaks`, within [min, max]. */
function cutAtBreak(text: string, breaks: readonly string[], min: number, max: number): string | undefined {
  let best = -1
  for (const sep of breaks) {
    let at = text.indexOf(sep, min)
    while (at !== -1 && at <= max) {
      // A question mark stays: "… perd-il le Wi-Fi ?" is a whole question.
      const end = sep.trim().startsWith('?') ? at + sep.trimEnd().length : at
      if (end <= max && end > best) best = end
      at = text.indexOf(sep, at + 1)
    }
  }
  return best === -1 ? undefined : tidyEnd(text.slice(0, best))
}

/** Longest prefix that stops just before a new phrase (preposition, conjunction), within [min, max]. */
function cutBeforePhrase(text: string, min: number, max: number, lang: Lang): string | undefined {
  const words = text.split(/\s+/)
  let best: string | undefined
  for (let i = 1; i < words.length; i++) {
    if (words.slice(0, i).join(' ').length > max) break
    if (!startsPhrase(words[i], lang)) continue
    const prefix = closePhrase(words.slice(0, i), lang)
    if (prefix.length >= min) best = prefix
  }
  return best
}

/** Last word boundary within `max`, without a word that cannot end a phrase. */
function cutAtWord(text: string, max: number, lang: Lang): string {
  const words = text.slice(0, max + 1).split(/\s+/)
  if (text.length > max) words.pop()
  return closePhrase(words, lang)
}

/**
 * Fit a title within 60 characters without an ellipsis: drop the brand
 * suffix, then stop at a clause break, then before a phrase (a question
 * keeps its question mark), then on a word that can end a phrase.
 */
export function fitTitle(title: string, lang: Lang): string {
  const clean = title.trim()
  if (clean.length <= TITLE_MAX) return clean
  const base = clean.endsWith(BRAND_SUFFIX) ? clean.slice(0, -BRAND_SUFFIX.length).trimEnd() : clean
  if (base.length <= TITLE_MAX) return base
  const question = /\s*\?$/u.exec(base)?.[0] ?? ''
  const beforePhrase = cutBeforePhrase(base, TITLE_MIN, TITLE_MAX - question.length, lang)
  return (
    cutAtBreak(base, TITLE_BREAKS, TITLE_MIN, TITLE_MAX) ??
    (beforePhrase && `${beforePhrase}${question}`) ??
    cutAtWord(base, TITLE_MAX, lang)
  )
}

/** Last sentence end (. ! ?) within [min, max], followed by a new sentence. */
function cutAtSentence(text: string, min: number, max: number): string | undefined {
  const ends = [...text.matchAll(/[.!?](?=\s+[\p{Lu}\p{N}«"“¿¡])/gu)]
    .map((m) => (m.index ?? 0) + 1)
    .filter((end) => end >= min && end <= max)
  return ends.length > 0 ? text.slice(0, ends[ends.length - 1]).trimEnd() : undefined
}

/**
 * Fit a meta description within 155 characters without an ellipsis: keep
 * whole sentences; when they leave room, add the start of the next one up
 * to a clause break; with no sentence that fits, stop at a
 * clause, before a phrase or on a word that can end one. A period closes
 * whatever was cut.
 */
export function fitDescription(description: string, lang: Lang): string {
  const clean = description.trim()
  if (clean.length <= DESCRIPTION_MAX) return clean
  const sentences = cutAtSentence(clean, DESCRIPTION_MIN, DESCRIPTION_MAX)
  if (sentences && sentences.length >= DESCRIPTION_FULL) return sentences
  const head = sentences ? `${sentences} ` : ''
  const rest = clean.slice(head.length).trimStart()
  const max = DESCRIPTION_MAX - head.length - 1
  const min = Math.max(DESCRIPTION_MIN - head.length, CLAUSE_MIN)
  // After whole sentences, only a clause break: a cut before a phrase can drop the verb.
  const clause = cutAtBreak(rest, CLAUSE_BREAKS, min, max) ?? (sentences ? undefined : cutBeforePhrase(rest, min, max, lang))
  if (clause) return `${head}${clause}${/[.!?]$/.test(clause) ? '' : '.'}`
  if (sentences) return sentences
  const body = cutAtWord(clean, DESCRIPTION_MAX - 1, lang)
  return /[.!?]$/.test(body) ? body : `${body}.`
}
