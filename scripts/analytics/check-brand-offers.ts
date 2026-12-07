/**
 * Compile first. Checks every rendered Ninja/eufy offer; --production compares
 * the public HTML to that exact build, and --merchants fetches untagged product
 * URLs once each. This audit never visits the Awin click URLs.
 */
import { readdir, readFile } from 'node:fs/promises'
import { join } from 'node:path'
import { AWIN_PUBLISHER_ID, BRAND_PROGRAMMES } from '@/lib/merchant-offers/types'
import { BASE_URL } from '@/lib/seo'

const DIST = '.next/server/app'
const PRODUCTION = process.argv.includes('--production')
const MERCHANTS = process.argv.includes('--merchants')

async function htmlFiles(folder: string): Promise<string[]> {
  const files = await readdir(folder, { withFileTypes: true })
  const paths = await Promise.all(files.map((file) => {
    const path = join(folder, file.name)
    if (file.isDirectory()) return htmlFiles(path)
    return file.name.endsWith('.html') ? [path] : []
  }))
  return paths.flat()
}

function offersIn(html: string) {
  return [...html.matchAll(/<a\b[^>]*data-aff-placement="brand_offer"[^>]*>/g)]
    .map(([anchor]) => {
      const match = anchor.match(/\shref="([^"]+)"/)
      if (!match || !/rel="[^"]*\bsponsored\b[^"]*\bnofollow\b/.test(anchor)) {
        throw new Error('Invalid brand offer anchor')
      }
      return new URL(match[1].replace(/&amp;/g, '&'))
    })
}

function checkedDestination(link: URL, path: string, lang: keyof typeof BRAND_PROGRAMMES) {
  const programme = BRAND_PROGRAMMES[lang]
  const slug = path.split('/').filter(Boolean).slice(1).at(-1) ?? 'accueil'
  const clickref = 'homenura_' + lang + '_' + slug.replace(/[^a-zA-Z0-9_-]/g, '-')
  const query = link.searchParams
  if (link.origin !== 'https://www.awin1.com' || link.pathname !== '/cread.php' ||
    query.get('awinmid') !== programme.advertiserId || query.get('awinaffid') !== AWIN_PUBLISHER_ID ||
    query.get('clickref') !== clickref) throw new Error('Unexpected tracking on ' + path + ' → ' + link)
  const destination = new URL(query.get('ued') ?? '')
  if (destination.origin !== 'https://' + programme.host || destination.search || destination.hash) {
    throw new Error('Unexpected destination on ' + path + ' → ' + destination)
  }
  return destination.href
}

async function pool<T>(items: readonly T[], processItem: (item: T) => Promise<void>) {
  for (let offset = 0; offset < items.length; offset += 6) {
    await Promise.all(items.slice(offset, offset + 6).map(processItem))
  }
}

async function main() {
  const destinations = new Set<string>()
  const pages = new Map<string, string[]>()
  let anchors = 0
  for (const lang of ['fr', 'it'] as const) {
    const files = [join(DIST, lang + '.html'), ...await htmlFiles(join(DIST, lang))]
    for (const file of files) {
      const path = '/' + file.slice(DIST.length + 1, -'.html'.length)
      const offers = offersIn(await readFile(file, 'utf8'))
      if (!offers.length) continue
      anchors += offers.length
      pages.set(path, offers.map((offer) => offer.href).sort())
      for (const offer of offers) destinations.add(checkedDestination(offer, path, lang))
    }
  }
  if (!anchors) throw new Error('The local build did not render any brand offers')
  console.log(anchors + ' liens sur ' + pages.size + ' pages, ' + destinations.size + ' fiches distinctes')
  if (PRODUCTION) {
    await pool([...pages], async ([path, expected]) => {
      const response = await fetch(BASE_URL + path, { signal: AbortSignal.timeout(20000) })
      const live = offersIn(await response.text()).map((offer) => offer.href).sort()
      if (response.status !== 200 || JSON.stringify(live) !== JSON.stringify(expected)) {
        throw new Error('Production incompatible pour ' + path + ' (HTTP ' + response.status + ')')
      }
    })
    console.log('Tous les liens Awin publics correspondent au HTML compilé')
  }
  if (MERCHANTS) {
    let unresolved = 0
    await pool([...destinations].sort(), async (url) => {
      try {
        const response = await fetch(url, { signal: AbortSignal.timeout(15000) })
        const html = await response.text()
        const title = html.match(/<title[^>]*>([^<]+)<\/title>/i)?.[1]?.trim() ?? ''
        const matched = response.status === 200 && new URL(response.url).pathname === new URL(url).pathname &&
          Boolean(title) && !/captcha|attention required|access denied|page not found|introuvable/i.test(title)
        if (!matched) unresolved++
        console.log([response.status, matched ? 'fiche' : 'à vérifier', url, title].join('\t'))
      } catch (error) {
        unresolved++
        console.log(['erreur', url, String(error)].join('\t'))
      }
    })
    if (unresolved) {
      console.log(unresolved + ' destinations à vérifier manuellement')
      process.exitCode = 2
    }
  }
}

main().catch((error: unknown) => {
  console.error(error)
  process.exitCode = 1
})
