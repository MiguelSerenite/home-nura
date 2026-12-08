import { freshMerchantDate } from './priority'

export interface EcovacsPrice {
  amount: number
  checkedAt: string
}

export function freshEcovacsPrice(price: EcovacsPrice | undefined, now: number) {
  return price && freshMerchantDate(price.checkedAt, now) ? price : undefined
}
