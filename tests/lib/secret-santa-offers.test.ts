import { describe, expect, it } from 'vitest'
import type { AmazonPrice } from '@/lib/amazon-creators/price'
import { secretSantaCandidates, verifiedSecretSantaOffers } from '@/lib/gift-guides/secret-santa-offers'

const now = Date.parse('2026-12-07T10:00:00Z')
const [thermometer, bulb] = secretSantaCandidates('it')
const valid: AmazonPrice = {
  href: thermometer.url, amount: 19.99, displayAmount: '19,99 €',
  title: 'TempPro TP49 Mini Termometro', checkedAt: new Date(now).toISOString(),
}

describe('Secret Santa verified offers', () => {
  it('shows only exact candidates with a verified offer on the right store', () => {
    expect(verifiedSecretSantaOffers('it', {
      [thermometer.asin]: valid,
      [bulb.asin]: { ...valid, href: bulb.url, title: 'Tapo L530E' },
    }, now)).toEqual([
      { category: thermometer.category, model: thermometer.model, url: thermometer.url },
      { category: bulb.category, model: bulb.model, url: bulb.url },
    ])
    expect(verifiedSecretSantaOffers('it', {}, now)).toEqual([])
  })

  it('can select distinct Italian gifts without replacing one unavailable model silently', () => {
    const candidates = secretSantaCandidates('it')
    const tp50 = candidates.find(({ model }) => model === 'TempPro TP50')!
    const l535 = candidates.find(({ model }) => model === 'Tapo L535E (E27)')!
    const p115 = candidates.find(({ model }) => model === 'Tapo P115')!
    const prices = {
      [tp50.asin]: { ...valid, title: 'TempPro TP50', href: tp50.url },
      [l535.asin]: { ...valid, title: 'Tapo L535E', href: l535.url, amount: 20 },
      [p115.asin]: { ...valid, title: 'Tapo P115', href: p115.url },
    }
    expect(verifiedSecretSantaOffers('it', prices, now).map(({ model }) => model)).toEqual(['TempPro TP50', 'Tapo P115'])
  })

  it.each([
    { amount: 20 },
    { amount: 21 },
    { amount: 0 },
    { title: 'TempPro TP50' },
    { title: undefined },
    { checkedAt: '2026-12-07T09:45:00Z' },
    { href: bulb.url },
    { href: secretSantaCandidates('fr')[0].url },
  ])('leaves out offers that cannot qualify for under €20 (%j)', (override) => {
    expect(verifiedSecretSantaOffers('it', { [thermometer.asin]: { ...valid, ...override } }, now)).toEqual([])
  })
})
