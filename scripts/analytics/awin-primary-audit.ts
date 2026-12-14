/** Read rendered offers and compare snapshots without navigating through any merchant button. */
import { chromium } from 'playwright'
import { readFile } from 'node:fs/promises'
import { BEATBOT_FR_PAGES } from '../../lib/merchant-offers/december-programmes'
import { freshMerchantDate } from '../../lib/merchant-offers/priority'
import { AWIN_PUBLISHER_ID } from '../../lib/merchant-offers/types'

const ORIGIN = 'https://homenura.com'
const BASE = '/securite-maison/'
const cameras = ['cameras-exterieur', 'cameras-interieur', 'sonnettes-video']
const coolblue = ['/guides/airfryers', '/entretien-maison/aspirateurs-robots']
const samples = [
  { programme: '32299', market: 'IT', edition: 'it', paths: ['/guides/airfryers', '/blog/ninja-vs-philips-quel-choisir', '/blog/test-ninja-foodi-flexdrawer', '/christmas-gifts'] },
  { programme: '108890', market: 'FR', edition: 'fr', paths: cameras.map((slug) => BASE + slug) },
  { programme: '122884', market: 'GB', edition: 'en', paths: cameras.map((slug) => BASE + slug) },
  { programme: '85171', market: 'DE', edition: 'de', paths: [...coolblue, '/confort-air/purificateurs-air', '/cuisine-connectee/cafetieres', '/entretien-maison/aspirateurs-balais'] },
  { programme: '85161', market: 'NL', edition: 'nl', paths: coolblue },
  { programme: '85165', market: 'BE', edition: 'nl', paths: coolblue },
  { programme: '85165', market: 'BE', edition: 'fr', paths: coolblue },
  { programme: '123172', market: 'FR', edition: 'fr', paths: BEATBOT_FR_PAGES.map((path) => path.slice(3)) },
]

interface Sample {
  path: string
  status: number
  served: number
  freshPrimary: number
  stalePrimary: number
  invalid: number
}

async function audit() {
  const priorPath = process.argv[2]
  const prior = priorPath ? JSON.parse(await readFile(priorPath, 'utf8')) as {
    observedAt: string; programmes: { key: string; freshPrimary: number }[]
  } : null
  const now = Date.now()
  const browser = await chromium.launch({ channel: 'chrome' })
  try {
    const programmes = []
    for (const { programme, market, edition, paths } of samples) {
      const context = await browser.newContext({ extraHTTPHeaders: { DNT: '1' }, viewport: { width: 390, height: 844 } })
      await context.route('**/*', (route) => {
        return new URL(route.request().url()).origin === ORIGIN && !route.request().url().includes('/_vercel/insights/')
          ? route.continue() : route.abort()
      })
      // Exercise the UI's documented country gating without contacting an affiliate or forging a Vercel click.
      await context.addInitScript((country) => {
        const assign = () => {
          if (document.documentElement?.dataset.hnCountry !== country && document.documentElement) {
            document.documentElement.dataset.hnCountry = country
          }
        }
        new MutationObserver(assign).observe(document, { subtree: true, childList: true, attributes: true, attributeFilter: ['data-hn-country'] })
        assign()
      }, market)
      const rows = await Promise.all(paths.map(async (suffix): Promise<Sample> => {
        const path = '/' + edition + suffix
        const page = await context.newPage()
        try {
          const status = (await page.goto(ORIGIN + path, { waitUntil: 'domcontentloaded', timeout: 20_000 }))?.status() ?? 0
          await page.waitForLoadState('networkidle', { timeout: 7000 }).catch(() => undefined)
          const links = await page.locator('main a[href*="awin1.com/"]').evaluateAll((anchors) => anchors.flatMap((element) => {
            if (!(element instanceof HTMLAnchorElement) || !element.getClientRects().length || getComputedStyle(element).visibility === 'hidden') return []
            const url = new URL(element.href)
            const wrapper = element.closest('[data-merchant-primary]')
            return [{ programme: url.searchParams.get('awinmid') ?? url.searchParams.get('m'),
              publisher: url.searchParams.get('awinaffid') ?? url.searchParams.get('a'), rel: element.rel,
              primary: Boolean(wrapper), date: wrapper?.getAttribute('data-merchant-feed-checked-at') ??
                wrapper?.querySelector<HTMLTimeElement>('[data-merchant-feed-price] time, [data-merchant-verified-price] time')?.dateTime }]
          }))
          const offers = links.filter((link) => link.programme === programme)
          return { path, status, served: offers.length,
            freshPrimary: offers.filter((link) => link.primary && freshMerchantDate(link.date, now)).length,
            stalePrimary: offers.filter((link) => link.primary && !freshMerchantDate(link.date, now)).length,
            invalid: offers.filter((link) => link.publisher !== AWIN_PUBLISHER_ID || !link.rel.split(/\s+/).includes('sponsored') || !link.rel.split(/\s+/).includes('nofollow')).length }
        } catch {
          return { path, status: 0, served: 0, freshPrimary: 0, stalePrimary: 0, invalid: 0 }
        } finally {
          await page.close()
        }
      }))
      await context.close()
      const key = [programme, market, edition].join('/')
      const freshPrimary = rows.reduce((total, row) => total + row.freshPrimary, 0)
      const yesterday = prior && now - Date.parse(prior.observedAt) > 18 * 3600_000 &&
        now - Date.parse(prior.observedAt) < 30 * 3600_000 ? prior.programmes.find((row) => row.key === key) : undefined
      programmes.push({ key, freshPrimary, delta: yesterday && rows.every((row) => row.status === 200) ? freshPrimary - yesterday.freshPrimary : null, rows })
    }
    console.log(JSON.stringify({ observedAt: new Date(now).toISOString(), programmes }, null, 2))
  } finally {
    await browser.close()
  }
}

void audit().catch((error: unknown) => {
  console.error(error instanceof Error ? error.message : 'Awin sample audit failed')
  process.exitCode = 1
})
