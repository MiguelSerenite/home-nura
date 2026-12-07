export const CHRISTMAS_NAV_START = Date.parse('2026-12-01T00:00:00+01:00')
export const JANUARY_GUIDE_START = Date.parse('2026-12-26T00:00:00+01:00')
export const JANUARY_NAV_END = Date.parse('2027-02-03T00:00:00+01:00')

export function seasonalNavPhase(now = Date.now()): 'christmas' | 'january' | null {
  if (now >= JANUARY_GUIDE_START && now < JANUARY_NAV_END) return 'january'
  if (now >= CHRISTMAS_NAV_START && now < JANUARY_GUIDE_START) return 'christmas'
  return null
}

export function januaryGuidesArePublished(now = Date.now()): boolean {
  return now >= JANUARY_GUIDE_START
}
