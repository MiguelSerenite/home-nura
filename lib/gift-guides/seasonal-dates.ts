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

export function subscribeToSeason(onChange: () => void) {
  let timer: number | undefined
  const refresh = () => {
    onChange()
    armTimer()
  }
  function armTimer() {
    const currentTime = Date.now()
    const boundary = [CHRISTMAS_NAV_START, JANUARY_GUIDE_START, JANUARY_NAV_END].find((date) => date > currentTime)
    if (boundary !== undefined) timer = window.setTimeout(refresh, Math.min(boundary - currentTime, 2147483647))
  }
  armTimer()
  window.addEventListener('focus', onChange)
  return () => {
    window.clearTimeout(timer)
    window.removeEventListener('focus', onChange)
  }
}
