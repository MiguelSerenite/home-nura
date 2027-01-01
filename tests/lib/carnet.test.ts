import {describe, it, expect} from 'vitest'
import {stories, match} from '@/lib/carnet'
import {published, issue} from '@/lib/edition.mjs'
import {brandOfferFor} from '@/lib/merchant-offers/brand-offers'
const now = Date.parse('2027-01-07T05:00:00Z')
describe('Dated French buying guides',()=>{
 it('releases once at 06:00 Paris and never loops',()=>{
  expect(published(stories, Date.parse('2027-01-01T04:59:59Z'))).toHaveLength(0)
  expect(published(stories, Date.parse('2027-01-01T05:00:00Z'))).toHaveLength(1)
  expect(published(stories, now+10*86400000)).toHaveLength(7)
  expect(new Set(stories.map(s=>s.slug)).size).toBe(7)
  expect(issue(stories,stories.at(-1)?.slug,now-1,()=>null).status).toBe(404)
 })
 it('shows only fresh, unambiguous exact in-stock products from their own programmes',()=>{
  for(const story of stories){
   const offer=brandOfferFor(story.model,'fr','/fr/carnet/'+story.slug)
   expect(offer?.advertiserId).toBe(story.mid)
   const key=new URL(offer!.destination).pathname
   const row={amount:120,checkedAt:new Date(now-1).toISOString()}
   const result=match(story,{[story.mid]:{[key]:row}},now)
   expect(result?.url).toBe(offer?.url)
   expect(match(story,{other:{[key]:row}},now)).toBeNull()
   for(const delta of [{amount:0},{amount:NaN},{checkedAt:new Date(now-86400000).toISOString()},{checkedAt:new Date(now+1).toISOString()}])
    expect(match(story,{[story.mid]:{[key]:{...row,...delta}}},now)).toBeNull()
   expect(issue(stories,story.slug,now,()=>null).body).not.toContain('awin1.com')
  }
 })
})
import {dailyReading} from '@/lib/price-memory.mjs'
import assert from 'node:assert/strict'
it('a comparative reading uses two distinct observed days and never historic links',async()=>{
 const saved=new Map()
 const cache={get:(key:string)=>saved.get(key),set:(key:string,value:unknown)=>saved.set(key,value)}
 const start=Date.parse('2027-03-27T05:10:00Z')
 const tomorrow=Date.parse('2027-03-28T04:10:00Z')
 const pair=(price:number,at:number)=>[{story:stories[0],offer:{price,at,url:'not-for-cache'}}]
 assert.deepEqual(await dailyReading(cache,pair(399,start),start),[])
 assert.equal(JSON.stringify([...saved]).includes('not-for-cache'),false)
 assert.deepEqual(await dailyReading(cache,pair(390,start),tomorrow),[])
 assert.deepEqual((await dailyReading(cache,pair(379,tomorrow),tomorrow)).map((row:{delta:number})=>row.delta),[-2000])
 assert.deepEqual(await dailyReading(cache,[],tomorrow),[])
})
