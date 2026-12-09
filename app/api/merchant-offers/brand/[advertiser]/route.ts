import { decemberProgramme } from '@/lib/merchant-offers/december-programmes'
import { decemberFeedProducts } from '@/lib/merchant-offers/december-feed'
import { brandFeedPrices } from '@/lib/merchant-offers/ecovacs-feed'
import { BRAND_PROGRAMMES } from '@/lib/merchant-offers/types'

const supported: ReadonlySet<string> = new Set([BRAND_PROGRAMMES.fr.advertiserId, BRAND_PROGRAMMES.it.advertiserId, BRAND_PROGRAMMES.emmaIt.advertiserId])

export async function GET(_: Request, { params }: { params: Promise<{ advertiser: string }> }) {
  const { advertiser } = await params
  const current = decemberProgramme(advertiser)
  if (!current && !supported.has(advertiser)) return new Response(null, { status: 404 })
  return Response.json(current ? await decemberFeedProducts(advertiser) : await brandFeedPrices(advertiser), {
    headers: { 'Cache-Control': 'public, max-age=300, s-maxage=1800' },
  })
}
