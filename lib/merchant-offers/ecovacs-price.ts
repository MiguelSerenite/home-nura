export interface EcovacsPrice {
  amount: number
  checkedAt: string
}

export const ECOVACS_PRICE_MAX_AGE = 48 * 60 * 60 * 1000

export function freshEcovacsPrice(price: EcovacsPrice | undefined, now: number) {
  if (!price) return undefined
  const age = now - Date.parse(price.checkedAt)
  return age >= 0 && age < ECOVACS_PRICE_MAX_AGE ? price : undefined
}

export function favourEcovacs(price: EcovacsPrice | undefined, amazon: { displayAmount: string; checkedAt: string; market: string } | undefined, now: number) {
  if (!price || amazon?.market !== 'fr' || now - Date.parse(amazon.checkedAt) < 0 ||
      !(now - Date.parse(amazon.checkedAt) < 60 * 60 * 1000)) return false
  const amount = amazon.displayAmount.replace(/\s/g, '').match(/^([\d.]+)(,\d{2})?€$/)
  if (!amount) return false
  const value = Number(amount[1].replace(/\./g, '') + (amount[2]?.replace(',', '.') ?? ''))
  return price.amount <= value
}
