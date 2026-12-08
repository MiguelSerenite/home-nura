import { brandFeedPrices } from '@/lib/merchant-offers/ecovacs-feed'
import { BRAND_PROGRAMMES } from '@/lib/merchant-offers/types'

const supported: ReadonlySet<string> = new Set([BRAND_PROGRAMMES.fr.advertiserId, BRAND_PROGRAMMES.it.advertiserId, BRAND_PROGRAMMES.emmaIt.advertiserId])

export async function GET(_: Request, { params }: { params: Promise<{ advertiser: string }> }) {
  const { advertiser } = await params
  if (!supported.has(advertiser)) return new Response(null, { status: 404 })
  return Response.json(await brandFeedPrices(advertiser), {
    headers: { 'Cache-Control': 'public, max-age=300, s-maxage=1800' },
  })
}
