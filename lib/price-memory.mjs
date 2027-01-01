// A market reading is never a substitute for a live offer. Save only cents,
// source timestamps and internal reference keys. A cache miss means no trend.
function calendar(now) {
 const local = Object.fromEntries(new Intl.DateTimeFormat('fr-FR',{
  timeZone:'Europe/Paris', year:'numeric', month:'2-digit', day:'2-digit', hour:'2-digit', hourCycle:'h23'
 }).formatToParts(now).map(p=>[p.type,p.value]))
 const day=local.year+'-'+local.month+'-'+local.day
 const previous=new Date(Date.parse(day)-86400000).toISOString().slice(0,10)
 return {day,previous,ready:Number(local.hour)>=6}
}

export async function dailyReading(cache,entries,now){
 const {day,previous,ready}=calendar(now)
 const prices=entries.filter(e=>e.offer).map(({story,offer})=>({
  key:story.mid+'/'+(story.id||story.model),at:offer.at,cents:Math.round(offer.price*100)
 }))
 if(!ready || !prices.length)return []
 const key='carnet-fr-v1:'
 try{
  const [last,first]=await Promise.all([cache.get(key+previous),cache.get(key+day)])
  if(!first)await cache.set(key+day,{now,prices},{ttl:48*3600})
  if(!Array.isArray(last?.prices)||!Number.isFinite(last.now)||calendar(last.now).day!==previous)return []
  return prices.flatMap(current=>{
   const prior=last.prices.find(p=>p?.key===current.key)
   if(!Number.isSafeInteger(prior?.cents) || prior.cents<=0 || prior.cents>=10000000 ||
    !Number.isFinite(prior.at) || prior.at>last.now || prior.at<=last.now-86400000 || current.at<=prior.at)return []
   return [{key:current.key,delta:current.cents-prior.cents,before:last.now,observed:now}]
  })
 }catch{return []}
}
