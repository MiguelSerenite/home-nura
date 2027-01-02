import { describe, expect, it, vi } from 'vitest'
import { freshMerchantDate, merchantExpiry } from '@/lib/merchant-offers/priority'
import { decemberFeedProducts } from '@/lib/merchant-offers/december-feed'
import { narwalWebsiteOffers } from '@/lib/merchant-offers/narwal-fr'
import { getUkAwinOffers } from '@/lib/merchant-offers/uk-awin-feed'

vi.mock('@/lib/merchant-offers/narwal-fr', () => ({ narwalWebsiteOffers: vi.fn() }))
vi.mock('@/lib/merchant-offers/uk-awin-feed', () => ({ getUkAwinOffers: vi.fn() }))

const checkedAt = '2027-01-02T07:58:25.000Z'
const path = '/products/narwal-freo-20?variant=56059722367281'
const item = { name: 'Narwal Freo 20', stock: 'in', price: '799 €', checkedAt } as const

describe('Narwal FR price evidence', () => {
  it('withdraws a cached page at one hour without shortening independent feed evidence', () => {
    const expiry = Date.parse(checkedAt) + 3600000
    expect(merchantExpiry(checkedAt, 'narwal-website')).toBe(expiry)
    expect(freshMerchantDate(checkedAt, expiry - 1, 'narwal-website')).toBe(true)
    expect(freshMerchantDate(checkedAt, expiry, 'narwal-website')).toBe(false)
    expect(freshMerchantDate(checkedAt, Date.parse('2027-01-02T09:04:39Z'), 'narwal-website')).toBe(false)
    expect(freshMerchantDate(checkedAt, expiry)).toBe(true)
  })

  it('withdraws the price on disagreement and preserves explicit stock withdrawals', async () => {
    vi.mocked(narwalWebsiteOffers).mockResolvedValue([[path, { ...item, price: '869,00 €', source: 'narwal-website' }]])
    vi.mocked(getUkAwinOffers).mockResolvedValueOnce(new Map([[path, item]]))
    expect(await decemberFeedProducts('114674')).toEqual({})
    vi.mocked(getUkAwinOffers).mockResolvedValueOnce(new Map([[path, { ...item, stock: 'out' as const }]]))
    expect((await decemberFeedProducts('114674'))[path]?.stock).toBe('out')
  })
})
