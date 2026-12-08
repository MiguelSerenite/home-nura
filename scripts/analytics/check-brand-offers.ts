/**
 * Compile first. Checks every rendered Ninja/eufy offer; --production compares
 * the public HTML to that exact build, and --merchants fetches untagged product
 * URLs once each. This audit never visits the Awin click URLs.
 */
import { readdir, readFile } from 'node:fs/promises'
import { join } from 'node:path'
import { setTimeout as delay } from 'node:timers/promises'
import { chromium, type Page } from '@playwright/test'
import { AWIN_PUBLISHER_ID, BRAND_PROGRAMMES } from '@/lib/merchant-offers/types'
import { awinClickref } from '@/lib/merchant-offers/awin-clickref'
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
      const slot = anchor.match(/\sdata-awin-slot="([a-z0-9_-]+)"/)?.[1]
      if (!match || !slot || !/rel="[^"]*\bsponsored\b[^"]*\bnofollow\b/.test(anchor)) {
        throw new Error('Invalid brand offer anchor')
      }
      return { link: new URL(match[1].replace(/&amp;/g, '&')), slot }
    })
}

function checkedDestination(link: URL, path: string, lang: 'fr' | 'it', slot: string) {
  const programme = Object.values(BRAND_PROGRAMMES).find(p => p.locale === lang && p.advertiserId === link.searchParams.get('awinmid'))
  const clickref = awinClickref(lang, path, slot)
  const query = link.searchParams
  if (!programme || link.origin !== 'https://www.awin1.com' || link.pathname !== '/cread.php' ||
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

async function productionResponse(page: Page, path: string) {
  for (let attempt = 0; ; attempt++) {
    const response = await page.goto(BASE_URL + path, { waitUntil: 'domcontentloaded', timeout: 20000 })
    if (!response) throw new Error('Empty response for ' + path)
    if (response.status() !== 429 || attempt >= 2) return response
    const reset = await response.headerValue('retry-after')
    const seconds = reset && /^\d+$/.test(reset) ? Number(reset) : reset ? (Date.parse(reset) - Date.now()) / 1000 : 3
    if (Number.isFinite(seconds) && seconds > 45) return response
    await delay(1000 * (Number.isFinite(seconds) ? Math.max(1, seconds) : 3))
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
      pages.set(path, offers.map(({ link }) => link.href).sort())
      for (const { link, slot } of offers) destinations.add(checkedDestination(link, path, lang, slot))
    }
  }
  if (!anchors) throw new Error('The local build did not render any brand offers')
  console.log(anchors + ' liens sur ' + pages.size + ' pages, ' + destinations.size + ' fiches distinctes')
  if (PRODUCTION) {
    const browser = await chromium.launch()
    try {
      const page = await browser.newPage({ extraHTTPHeaders: { DNT: '1' } })
      await page.route('**/_vercel/insights/**', (route) => route.abort())
      for (const [path, expected] of pages) {
        const response = await productionResponse(page, path)
        const live = offersIn(await response.text()).map(({ link }) => link.href).sort()
        if (response.status() !== 200 || JSON.stringify(live) !== JSON.stringify(expected)) {
          throw new Error('Production incompatible pour ' + path + ' (HTTP ' + response.status() + ')')
        }
        await delay(250)
      }
    } finally {
      await browser.close()
    }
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
