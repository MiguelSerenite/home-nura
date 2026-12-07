import sitemap from '@/app/sitemap'
import { renderSitemapView, SITEMAP_VIEW_GROUPS } from '@/lib/sitemap-views'

export const dynamic = 'force-static'
export const revalidate = 3600
export const dynamicParams = false

export function generateStaticParams() {
  return SITEMAP_VIEW_GROUPS.map((group) => ({ group }))
}

export async function GET(_request: Request, { params }: { params: Promise<{ group: string }> }): Promise<Response> {
  const { group } = await params
  return new Response(renderSitemapView(group, group === 'langues' ? [] : sitemap()), {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  })
}
