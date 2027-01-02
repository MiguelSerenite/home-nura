/** A confirmed Awin offer needs a fresh, positively dated price and stock signal. */
export const MERCHANT_OFFER_MAX_AGE = 24 * 60 * 60 * 1000

// A cached shop page can outlive a promotion even while the daily feed is current.
export const NARWAL_PAGE_MAX_AGE = 60 * 60 * 1000

export function merchantExpiry(checkedAt?: string, source?: string): number {
  return Date.parse(checkedAt ?? '') + (source === 'narwal-website' ? NARWAL_PAGE_MAX_AGE : MERCHANT_OFFER_MAX_AGE)
}

export function freshMerchantDate(checkedAt: string | undefined, now = Date.now(), source?: string): boolean {
  return now >= Date.parse(checkedAt ?? '') && now < merchantExpiry(checkedAt, source)
}

// Awin can supply a currency code before the amount without whitespace.
export function hasMerchantPrice(price: string | undefined): boolean {
  const match = /^(?:(?:EUR|GBP|CAD|USD|[€£$])\s*(\d[\d.,]*)|(\d[\d.,]*)\s*(?:EUR|GBP|CAD|USD|[€£$]))$/i.exec(price?.trim() ?? '')
  return Boolean(match && /[1-9]/.test(match[1] ?? match[2]))
}

// Awin My Programmes, 21 December 2026. Network averages, not site revenue.
// Keep the existing ECB reference rates (9 Dec GBP, 15 Dec USD).
const NETWORK_EPC: Readonly<Record<string, number>> = {
  '126513': 1.77 / 1.0733, '67898': 0.19,
  '85171': 1.70, '85165': 0.64, '85161': 0.61, '103269': 0.58, '32299': 0.25,
  '108890': 0.18, '112902': 0.48, '114674': 1.07, '112896': 0.48, '30763': 0.15,
  '19571': 0.19 / 0.83390, '110966': 0.09 / 0.83390, '30761': 0.33 / 0.83390,
  '122884': 0.39 / 0.83390, '121796': 0.13 / 0.83390,
  '121792': 0.12, '123172': 0.77, '32623': 0.78,
  '119535': 0.26, '21198': 0.29,
  // Earlier benchmarks retained where the programme has no comparable EUR figure.
  '18530': 0.07, '131716': 0.38,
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
