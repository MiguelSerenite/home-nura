/** A confirmed Awin offer needs a fresh, positively dated price and stock signal. */
export const MERCHANT_OFFER_MAX_AGE = 24 * 60 * 60 * 1000

export function freshMerchantDate(checkedAt: string | undefined, now = Date.now()): boolean {
  const age = now - Date.parse(checkedAt ?? '')
  return age >= 0 && age < MERCHANT_OFFER_MAX_AGE
}

// Awin can supply a currency code before the amount without whitespace.
export function hasMerchantPrice(price: string | undefined, currency?: 'EUR' | 'GBP' | 'CAD' | 'USD'): boolean {
  const match = /^(?:(EUR|GBP|CAD|USD|[€£$])\s*([\d.,]+)|([\d.,]+)\s*(EUR|GBP|CAD|USD|[€£$]))$/i.exec(price?.trim() ?? '')
  if (!match) return false
  const unit = (match[1] ?? match[4]).toUpperCase()
  const raw = match[2] ?? match[3]
  // Accept both Awin thousands conventions, never malformed or mixed groups.
  const normalized = /^\d{1,3}(?:\.\d{3})+(?:,\d{1,2})?$/.test(raw) ? raw.replaceAll('.', '')
    : /^\d{1,3}(?:,\d{3})+(?:\.\d{1,2})?$/.test(raw) ? raw.replaceAll(',', '') : raw
  if (!/^\d+(?:[.,]\d{1,2})?$/.test(normalized)) return false
  const amount = Number(normalized.replace(',', '.'))
  return Number.isFinite(amount) && amount > 0 &&
    (!currency || unit === currency || unit === { EUR: '€', GBP: '£', CAD: '$', USD: '$' }[currency])
}

// Awin My Programmes, 25 December 2026. Network averages, not site revenue.
// ECB rates, 23 December 2026, quoted per EUR. Missing EPC leaves Amazon first.
const NETWORK_EPC: Readonly<Record<string, number>> = {
  '107077': 0.07 / 0.83670, // Meross UK, 25 December. Secondary only.
  '116027': 0.19, // LG Italia
  '126513': 1.77 / 1.0678, '67898': 0.19,
  '85171': 1.70, '85165': 0.64, '85161': 0.61, '103269': 0.58, '32299': 0.25,
  '108890': 0.18, '112902': 0.48, '114674': 1.07, '112896': 0.48, '30763': 0.15,
  '19571': 0.19 / 0.83670, '110966': 0.09 / 0.83670, '30761': 0.33 / 0.83670,
  '122884': 0.39 / 0.83670, '121796': 0.13 / 0.83670,
  '121792': 0.12, '123172': 0.77, '32623': 0.78,
  '119535': 0.26, '21198': 0.29,
  '18530': 1.00 / 1.5356, // Samsung Canada (CAD)
  '23678': 5.31, '23675': 0.59, '23676': 0.02, '23677': 0.03,
  '15685': 0.02,
}

// Use the high end of the account estimate until we have comparable measured EPC.
const AMAZON_REFERENCE_EPC = 0.15
export interface MeasuredEpc {
  programme: string
  through: string
  clicks: number
  approvedEur: number
}

/** Rows must come from the same complete 30-day observation window, in EUR. */
export const HOME_NURA_EPC: readonly MeasuredEpc[] = []

export function expectedEpc(programme: string, now: number, measurements = HOME_NURA_EPC): number {
  const row = measurements.find((candidate) => {
    const age = now - Date.parse(candidate.through)
    return candidate.programme === programme && age >= 0 && age < 7 * MERCHANT_OFFER_MAX_AGE &&
      Number.isInteger(candidate.clicks) && candidate.clicks > 0 &&
      Number.isFinite(candidate.approvedEur) && candidate.approvedEur >= 0
  })
  return row ? row.approvedEur / row.clicks : programme === 'amazon' ? AMAZON_REFERENCE_EPC : NETWORK_EPC[programme] ?? 0
}

export function eligibleMerchantEpc(programme: string, checkedAt: string | undefined, now: number): number {
  return freshMerchantDate(checkedAt, now) ? expectedEpc(programme, now) : 0
}
