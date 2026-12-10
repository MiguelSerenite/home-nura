import { NextResponse } from 'next/server'
import { track } from '@vercel/analytics/server'
import { checkBotId } from 'botid/server'
import { rateLimited, getClientIp } from '@/lib/rate-limit'
import { affiliateProgramme, affiliateTarget, articleSlugOf, conversionPlacement, MAX_CLICK_BODY_LENGTH, parseAffiliateClick } from '@/lib/affiliate-click'

/**
 * /api/click — first-party affiliate click log.
 *
 * Receives keepalive posts from lib/analytics.ts
 * (trackAffiliateClick) and writes one JSON line per valid click to the
 * runtime logs (Vercel → Logs, filter on "affiliate_click"). Same pattern
 * as /api/vitals: no third-party script, no cookie, no personal data —
 * the IP is only used for the in-memory rate limit, never logged.
 *
 * Each line names the block clicked (`placement`), the reader's market
 * (`market`, from the page language), the Amazon store and the tracking ID
 * of the link: README.md ("Clics affiliés") and
 * scripts/analytics/affiliate-clicks.ts read them back from the logs.
 *
 * Security:
 *   - Body capped at MAX_CLICK_BODY_LENGTH; strict field validation
 *     (closed lists of placements, surfaces, locales, Amazon stores and
 *     tracking IDs; bounded path and model). Unknown fields are dropped.
 *   - 30 hits per minute per IP: plenty for a reader, tight for a script.
 */

const CLICKS_PER_MINUTE = 30
const ONE_MINUTE_MS = 60 * 1000

type ClickVerdict = 'human' | 'bot' | 'unknown'

async function classifyClick(): Promise<ClickVerdict> {
  try {
    const result = await checkBotId({ advancedOptions: { checkLevel: 'basic' } })
    if (result.isVerifiedBot) return 'bot'
    if (result.bypassed) return 'unknown'
    if (result.isBot) return 'bot'
    if (result.isHuman) return 'human'
  } catch {
    // Infrastructure failures remain measurable without being called bots.
  }
  return 'unknown'
}

export async function POST(request: Request) {
  const ip = getClientIp(request.headers)
  if (rateLimited(ip, { namespace: 'click', windowMs: ONE_MINUTE_MS, max: CLICKS_PER_MINUTE })) {
    return NextResponse.json({ ok: false, error: 'rate_limited' }, { status: 429 })
  }

  let raw: unknown
  try {
    // sendBeacon posts text/plain: read text, then parse.
    const text = await request.text()
    if (text.length > MAX_CLICK_BODY_LENGTH) {
      return NextResponse.json({ ok: false, error: 'payload_too_large' }, { status: 413 })
    }
    raw = text ? JSON.parse(text) : null
  } catch {
    return NextResponse.json({ ok: false, error: 'invalid_json' }, { status: 400 })
  }

  const click = parseAffiliateClick(raw)
  if (!click) {
    return NextResponse.json({ ok: false, error: 'invalid_payload' }, { status: 400 })
  }

  if (request.headers.get('dnt') === '1' || request.headers.get('sec-gpc') === '1') {
    return new NextResponse(null, { status: 204 })
  }

  if (process.env.VERCEL === '1') {
    const verdict = await classifyClick()
    console.log(JSON.stringify({ event: 'affiliate_beacon_verdict', at: new Date().toISOString(), verdict }))
    if (verdict === 'bot') return new NextResponse(null, { status: 204 })
  }

  const country = request.headers.get('x-vercel-ip-country')?.toUpperCase()
  const programme = affiliateProgramme(click.store, click.tag, click.lang)
  console.log(
    JSON.stringify({
      event: 'affiliate_click',
      at: new Date().toISOString(),
      path: click.path,
      articleSlug: articleSlugOf(click.path),
      lang: click.lang,
      market: click.market,
      placement: click.placement,
      conversionPlacement: conversionPlacement(click),
      surface: click.surface,
      model: click.model,
      store: click.store,
      ...programme,
      targetStore: affiliateTarget(click.store, click.tag)?.store ?? click.store,
      country: country && /^[A-Z]{2}$/.test(country) ? country : null,
      tag: click.tag,
    }),
  )

  if (process.env.VERCEL_ENV === 'production') {
    // Only the two report dimensions and the public page are sent to Analytics.
    await track('click_affiliate', { placement: click.placement, merchant: programme.merchant }, {
      headers: { referer: 'https://homenura.com' + click.path },
    })
  }
  return new NextResponse(null, { status: 204, headers: { 'x-hn-click-accepted': '1' } })
}

export async function GET() {
  return NextResponse.json({ ok: false, error: 'method_not_allowed' }, { status: 405 })
}
