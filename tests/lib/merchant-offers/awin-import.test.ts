import { describe, expect, it } from 'vitest'
import { awinFeedLastModified, parseFeedDate } from '@/lib/merchant-offers/feed'
import { freshMerchantDate } from '@/lib/merchant-offers/priority'

describe('Awin feed import evidence', () => {
  it('uses the upstream Last-Modified in UTC, never the download clock', () => {
    const header = new Headers({ Date: 'Mon, 14 Dec 2026 10:00:00 GMT' })
    expect(awinFeedLastModified(header)).toBeNull()
    header.set('Last-Modified', 'Sun, 13 Dec 2026 10:00:00 GMT')
    const stamp = awinFeedLastModified(header)
    expect(parseFeedDate(stamp!)).toBe('2026-12-13T10:00:00.000Z')
    expect(freshMerchantDate(stamp!, Date.parse('2026-12-14T10:00:00Z'))).toBe(false)
  })
})
