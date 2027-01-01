const site = 'Home Nura'
const origin = 'https://homenura.com'
const ending = ''
const home = '/fr' + ending
const path = slug => '/fr/carnet' + (slug ? '/' + slug : '') + ending
const escape = text => String(text).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;')
const clock = new Intl.DateTimeFormat('fr-FR',{timeZone:'Europe/Paris', year:'numeric', month:'2-digit', day:'2-digit', hour:'2-digit', hourCycle:'h23'})
const currency = new Intl.NumberFormat('fr-FR',{style:'currency',currency:'EUR'})
const date = value => new Date(value).toLocaleDateString('fr-FR',{ timeZone:'Europe/Paris', day:'numeric', month:'long', year:'numeric' })
const stamp = value => new Date(value).toLocaleString('fr-FR',{ timeZone:'Europe/Paris', dateStyle:'medium', timeStyle:'short' })

export function published(stories, now) {
 const {year,month,day,hour} = Object.fromEntries(clock.formatToParts(now).map(p=>[p.type,p.value]))
 const today = year+'-'+month+'-'+day
 return stories.filter(s=>s.day<today || (s.day===today && Number(hour)>=6)).sort((a,b)=>b.day.localeCompare(a.day))
}

// A live comparison belongs to one stable URL. No cloned article or new date
// is generated when the feed is unchanged. Only compare like-for-like categories.
function bulletin(entries) {
 const groups = new Map()
 for(const {story, offer} of entries) {
  if(!offer) continue
  if(!groups.has(story.group)) groups.set(story.group,[])
  groups.get(story.group).push({story,offer})
 }
 return Array.from(groups, ([name,rows])=>{
  rows.sort((a,b)=>a.offer.price-b.offer.price)
  const low=rows[0].offer.price
  const spread=rows.at(-1).offer.price-low
  return '<section><h2>'+escape(name)+'</h2>'+rows.map(({story,offer})=>
   '<p><a href="'+path(story.slug)+'">'+escape(story.model)+'</a> · '+currency.format(offer.price)+'<br><small>Source du '+stamp(offer.at)+' (Paris)</small></p>').join('')+
   (rows.length<2?'<p>Un seul prix vérifiable. Comparaison suspendue.</p>':
    '<p>Les '+rows.length+' modèles suivis affichent un écart de '+currency.format(spread)+
    ' entre les deux extrêmes, soit '+(100*spread/low).toFixed(1).replace('.',',')+' % du prix le plus bas. Sur trois ans, cela représente '+currency.format(spread/36)+' par mois, hors entretien et financement.</p>')+'</section>'
 }).join('')
}

function movement(entries,changes) {
 if(!changes.length)return ''
 const lines=changes.flatMap(change=>{
  const entry=entries.find(({story})=>story.mid+'/'+(story.id||story.model)===change.key)
  if(!entry?.offer)return []
  const difference=change.delta
  const label=difference===0?'prix inchangé':(difference>0?'hausse de ':'baisse de ')+currency.format(Math.abs(difference)/100)
  return ['<li><a href="'+path(entry.story.slug)+'">'+escape(entry.story.model)+'</a> · '+label+'</li>']
 })
 if(!lines.length)return ''
 return '<article><h2>Les variations du '+date(changes[0].observed)+'</h2><p>Comparaison avec le relevé du '+stamp(changes[0].before)+' (Paris). Seules les références identiques avec une nouvelle source datée figurent ici. Un écart ponctuel ne prouve pas une promotion.</p><ul>'+lines.join('')+'</ul></article>'
}

export function issue(stories, slug, now, lookup, changes=[]) {
 const active = published(stories,now)
 const story = active.find(s=>s.slug===slug)
 if(slug && !story) return {status:404,body:'Page introuvable'}
 const title = story?.title || 'Le carnet d’achat'
 const intro = story?.intro || 'Des guides pratiques et un relevé des offres françaises. Les prix proviennent des flux partenaires, hors frais de livraison. Chaque modèle est contrôlé à la consultation.'
 const entries = active.map(story=>({story,offer:lookup(story)}))
 const available = entries.find(e=>e.story===story)?.offer
 const list = entries.filter(e=>e.story!==story).map(({story:s})=>'<li><time datetime="'+s.day+'">'+date(s.day)+'</time><br><a href="'+path(s.slug)+'">'+escape(s.title)+'</a></li>').join('')
 const body = story ?
   '<article><time datetime="'+story.day+'">Édition du '+date(story.day)+'</time><h1>'+escape(title)+'</h1><p class="lead">'+escape(intro)+'</p>'+
   '<h2>'+escape(story.question)+'</h2><p>'+escape(story.method)+'</p><h2>Quand passer son tour</h2><p>'+escape(story.limit)+'</p>'+
   '<p><a href="'+escape(story.guide)+'">Consulter notre guide détaillé et ses sources</a></p>'+
   '<section><h2>'+escape(story.model)+'</h2>'+
   (available ? '<p>'+currency.format(available.price)+' hors livraison · source du '+stamp(available.at)+' (Paris). Vérifiez la variante et le total au panier.</p>'+
    '<p>Lien affilié. '+site+' peut percevoir une commission sur votre achat.</p><a class="offer" href="'+escape(available.url)+'" rel="sponsored nofollow noopener noreferrer">Voir '+escape(story.model)+' chez le fabricant →</a>' :
    '<p>Offre non confirmée pour cette référence. Aucun lien marchand tant que le stock et le prix ne sont pas vérifiables.</p>')+
   '</section><p>Guide fondé sur la référence du fabricant et une méthode de comparaison, sans essai en laboratoire.</p></article>' :
   '<h1>'+title+'</h1><p class="lead">'+intro+'</p>'+movement(entries,changes)+(bulletin(entries)||'<p>Aucune comparaison de prix disponible pour le moment.</p>')
 return {status:200,body:'<!doctype html><html lang="fr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>'+escape(title)+' | '+site+'</title><meta name="description" content="'+escape(intro)+'"><link rel="canonical" href="'+origin+path(slug)+'">'+
  '<style>body{background:#fcfbf7;color:#1c342b;font:1.08rem/1.65 system-ui;margin:0}main{max-width:43rem;padding:2rem 6%;margin:auto}nav{display:flex;justify-content:space-between;gap:1rem;margin-bottom:3rem}h1,h2{font-family:Georgia,serif;line-height:1.12;text-wrap:balance}h1{font-size:clamp(2rem,5vw,3.2rem);margin:.5em 0}h2{font-size:1.65rem;margin-top:1.8em}a{color:#185343;font-weight:650;text-underline-offset:.2em}section{background:#e8f0e9;padding:1.4rem;border-radius:1rem;margin:2rem 0}section h2{margin-top:0}.offer{display:inline-block;background:#174e3c;color:white;border-radius:.6rem;padding:.8rem 1rem;text-decoration:none}.lead{font-size:1.22rem}li{list-style:none;padding:1rem 0;border-top:1px solid #b1c6b8}ul{padding:0}time,small{font-size:.92rem;color:#406253}</style></head>'+
  '<body><main><nav><a href="'+home+'">'+site+'</a><a href="'+path('')+'">Carnet d’achat</a></nav>'+body+(list?'<h2>Les articles</h2><ul>'+list+'</ul>':'')+'</main></body></html>'}
}
export function html(result) {
 return new Response(result.body,{status:result.status,headers:{'Content-Type':'text/html; charset=utf-8','Cache-Control':'private, no-store','X-Content-Type-Options':'nosniff','Referrer-Policy':'strict-origin-when-cross-origin'}})
}
