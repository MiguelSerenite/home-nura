import {it,expect} from 'vitest'
import {existsSync} from 'node:fs'
import {features,position} from '@/lib/daily-reading'
it('rotates through seven different in-house guides, without a direct merchant link',()=>{
 expect(features).toHaveLength(7)
 expect(new Set(features.map(x=>x.slug)).size).toBe(7)
 for(const {slug} of features){
  expect(slug).toMatch(/^[a-z0-9-]+$/)
  expect(existsSync('lib/blog/articles/'+slug+'.ts')).toBe(true)
 }
})
it('rolls over at Paris midnight in winter, summer and at both clock changes',()=>{
 for(const boundary of ['2027-01-01T23:00:00Z','2027-07-01T22:00:00Z','2027-03-28T22:00:00Z','2027-10-31T23:00:00Z']){
  const t=Date.parse(boundary)
  expect(position(t)).toBe((position(t-1)+1)%features.length)
  expect(position(t)).toBe(position(t+12*3600000))
 }
})
