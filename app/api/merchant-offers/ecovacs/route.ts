import { ecovacsFeedPrices } from '@/lib/merchant-offers/ecovacs-feed'

export async function GET() {
  return Response.json(await ecovacsFeedPrices(), {
    headers: { 'Cache-Control': 'public, max-age=300, s-maxage=1800' },
  })
}
