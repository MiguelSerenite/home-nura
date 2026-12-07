/**
 * Helpers on floor-care picks: display name, anchor, Amazon link, robots.
 */

import { amazonMarketModelUrl, isEuropeanVoltageModel } from '@/lib/amazon'
import { hasMarketDecision, isMarketName, marketModelUrl } from '@/lib/market-models'
import { pickName } from '@/lib/pick-names'
import type { ProductVisualKind } from '@/lib/product-visual'
import type { FloorCareGuideKey, FloorCareMarket } from './config'
import type { FloorCareGuide, FloorCarePick } from './types'

// Name helpers are shared with the market pages (lib/pick-names.ts).
export { findPick, normalizeModelName, pickId, pickName, pickNames } from '@/lib/pick-names'

/**
 * Each floor-care pick is documented on the manufacturer’s local site.
 * Search for its exact model even when no local Amazon ASIN was recorded.
 */
export function pickAmazonUrl(pick: FloorCarePick, market: FloorCareMarket): string | null {
  if (Object.entries(pick.specs).some(([key, value]) => /voltage|tension/i.test(key) && isEuropeanVoltageModel(value))) return null
  const model = pickName(pick)
  if (hasMarketDecision(market, model) || isMarketName(market, model)) return marketModelUrl(market, model) || null
  return amazonMarketModelUrl({ model, asin: pick.asin }, market) || null
}

/** Guides whose robots the clearance check lists: robot vacuums, then robot mops. */
export const ROBOT_GUIDES = ['dry', 'hardfloor'] as const satisfies readonly FloorCareGuideKey[]
export type RobotGuideKey = (typeof ROBOT_GUIDES)[number]

/** A guide's robots ("robot": true), each with its manufacturer height. */
export function robotPicks(guide: FloorCareGuide): (FloorCarePick & { heightMm: number })[] {
  return guide.picks.filter((pick): pick is FloorCarePick & { heightMm: number } => pick.robot && pick.heightMm !== null)
}

/** Neutral product card icon (components/ProductVisual) of a pick, by guide. */
export function pickVisualKind(guide: FloorCareGuideKey, pick: FloorCarePick): ProductVisualKind {
  if (pick.robot) return 'robot-vacuum'
  if (guide === 'hardfloor') return 'floor-washer'
  if (guide === 'textile') return 'carpet-cleaner'
  return 'vacuum'
}
