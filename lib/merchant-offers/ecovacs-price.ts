import { freshMerchantDate } from './priority'

export interface EcovacsPrice {
  amount: number
  checkedAt: string
}

export function freshEcovacsPrice(price: EcovacsPrice | undefined, now: number) {
  return price && Number.isFinite(price.amount) && price.amount > 0 && freshMerchantDate(price.checkedAt, now) ? price : undefined
}
