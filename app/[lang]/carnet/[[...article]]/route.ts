import {getCache} from '@vercel/functions'
import {match, stories, type Story, type Prices} from '@/lib/carnet'
import {dailyReading} from '@/lib/price-memory.mjs'
import {html, issue, published} from '@/lib/edition.mjs'
import {brandFeedPrices, ecovacsFeedPrices} from '@/lib/merchant-offers/ecovacs-feed'

export async function GET(_: Request, {params}: {params:Promise<{lang:string,article?:string[]}>}) {
 const {lang,article=[]}=await params
 const slug=article[0] || ''
 const active: Story[]=published(stories,Date.now())
 if(lang!=='fr'||article.length>1||(slug&&!active.some(s=>s.slug===slug)))
  return html({status:404,body:'Page introuvable'})

 const selected=slug ? active.filter(s=>s.slug===slug) : active
 const sources=new Set(selected.map(s=>s.mid))
 const prices: Prices=Object.fromEntries(await Promise.all(Array.from(sources,async mid=>
  [mid,mid==='131716'?await ecovacsFeedPrices():await brandFeedPrices(mid)])))
 const now=Date.now()
 const lookup=(story:Story)=>match(story,prices,now)
 const changes=slug?[]:await dailyReading(getCache(),active.map(story=>({story,offer:lookup(story)})),now)
 return html(issue(stories,slug,now,lookup,changes))
}
