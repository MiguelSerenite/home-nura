import { decemberProgramme } from '@/lib/merchant-offers/december-programmes'
import { decemberFeedProducts } from '@/lib/merchant-offers/december-feed'
import { getArloFrFeed } from '@/lib/merchant-offers/arlo-fr-feed'
import { brandFeedPrices } from '@/lib/merchant-offers/ecovacs-feed'
import { BRAND_PROGRAMMES } from '@/lib/merchant-offers/types'

const supported: ReadonlySet<string> = new Set([BRAND_PROGRAMMES.arloFr.advertiserId, BRAND_PROGRAMMES.fr.advertiserId, BRAND_PROGRAMMES.it.advertiserId, BRAND_PROGRAMMES.emmaIt.advertiserId])

export async function GET(_: Request, { params }: { params: Promise<{ advertiser: string }> }) {
  const { advertiser } = await params
  const current = decemberProgramme(advertiser)
  if (!current && !supported.has(advertiser)) return new Response(null, { status: 404 })
  const offers = advertiser === BRAND_PROGRAMMES.arloFr.advertiserId ? await getArloFrFeed()
    : current ? await decemberFeedProducts(advertiser) : await brandFeedPrices(advertiser)
  return Response.json(offers, {
    headers: { 'Cache-Control': 'public, max-age=300, s-maxage=1800' },
  })
}
