/** A confirmed Awin offer needs a fresh, positively dated price and stock signal. */
export const MERCHANT_OFFER_MAX_AGE = 24 * 60 * 60 * 1000

export function freshMerchantDate(checkedAt: string | undefined, now = Date.now()): boolean {
  const age = now - Date.parse(checkedAt ?? '')
  return age >= 0 && age < MERCHANT_OFFER_MAX_AGE
}

// Awin can supply a currency code before the amount without whitespace.
export function hasMerchantPrice(price: string | undefined): boolean {
  const match = /^(?:(?:EUR|GBP|CAD|USD|[€£$])\s*(\d[\d.,]*)|(\d[\d.,]*)\s*(?:EUR|GBP|CAD|USD|[€£$]))$/i.exec(price?.trim() ?? '')
  return Boolean(match && /[1-9]/.test(match[1] ?? match[2]))
}

// Awin programme EPC, EUR per click, reported by Miguel on 8 December 2026.
const NETWORK_EPC: Readonly<Record<string, number>> = {
  // Argendon US: $1.60, normalized with the ECB reference rate for 15 December 2026.
  '126513': 1.60 / 1.0733, '67898': 0.26,
  '85171': 2.44, '85165': 0.67, '85161': 0.59, '103269': 0.38, '32299': 0.35,
  '108890': 0.15, '112902': 0.31, '114674': 1.09, '112896': 0.87, '30763': 0.05,
  // Yale UK: £0.21, normalized with the 9 December 2026 ECB rate (0.83390 GBP/EUR).
  '19571': 0.21 / 0.83390,
  '110966': 0.06 / 0.83390,
  '121792': 0.07, '18530': 0.07, '123172': 0.77, '32623': 2.66,
  '119535': 0.23, '21198': 0.23, '131716': 0.38, // ECOVACS uses eufy's benchmark until its own EPC is available.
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
