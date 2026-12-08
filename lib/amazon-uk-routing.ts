import { AMAZON_STORE_ID, AMAZON_UK_DIRECT } from './amazon'

// British product pages opened without a tracking tag on 8 December 2026.
const UK_ASINS: Readonly<Record<string, string>> = {
  B08GDC99PX: 'B08GDC99PX', // Tapo L530E (E27)
  B07TV364MZ: 'B07TV364MZ', // TempPro TP49
  B09BZR9JFG: 'B09BZR9JFG', // Ninja AF400UK
  B0D9S9Y16Y: 'B0D9S9Y16Y', // Philips NA330/00
  B0D67569TZ: 'B0D67569TZ', // Philips HD9876/90
  B0CFL49C1J: 'B0C9JD2B4D', // Ninja AF500UK
  B0CZPJ1HFP: 'B0CXTPK12L', // Ninja SL400UK
}

const ASIN = /^\/dp\/([A-Z0-9]{10})\/?$/
const UK_PRODUCT_NAMES: Readonly<Record<string, string>> = {
  B09ZBGWYH9: 'TP-Link Tapo P115 energy monitoring UK plug',
  B0GT4DTYWG: 'Meross MSS210P HomeKit UK 3-pin 2 pack',
  B0B3JSKTCQ: 'TP-Link Tapo P100 UK 3-pin 4 pack',
  B0BQNDGJRV: 'Xiaomi Smart Air Fryer Pro 4L UK plug',
  B0859ZJVDH: 'Moulinex Cookeo Touch WiFi CE902800 6L UK plug',
  B09N3VQBMX: 'Ninja Foodi MAX SmartLid OL750UK',
  B0BYT67H2S: 'Instant Pot Duo Plus WhisperQuiet 5.7L UK plug',
}

export function ukAmazonSearch(model: string) {
  return `${AMAZON_UK_DIRECT.baseUrl}/s?${new URLSearchParams({ k: model, tag: AMAZON_UK_DIRECT.tag })}`
}

/** Route an existing English affiliate link without modifying its content or its price. */
export function britishAmazonDestination(href: string, model = ''): string {
  let link: URL
  try { link = new URL(href) } catch { return href }
  if (link.protocol !== 'https:' || link.hostname.replace(/^www\./, '') !== 'amazon.fr' ||
      link.searchParams.get('tag') !== AMAZON_STORE_ID || link.username || link.password || link.port) return href

  const asin = ASIN.exec(link.pathname)?.[1]
  if (asin) {
    const verified = UK_ASINS[asin]
    if (verified) return `${AMAZON_UK_DIRECT.baseUrl}/dp/${verified}?tag=${AMAZON_UK_DIRECT.tag}`
    return ukAmazonSearch(UK_PRODUCT_NAMES[asin] || model.trim() || asin)
  }
  if (link.pathname === '/s' || link.pathname === '/s/') {
    const query = link.searchParams.get('k')?.trim()
    if (query) return ukAmazonSearch(query)
    return ukAmazonSearch(model.trim() || 'home appliances')
  }
  const destination = new URL(AMAZON_UK_DIRECT.baseUrl)
  destination.pathname = link.pathname
  destination.search = link.search
  destination.searchParams.set('tag', AMAZON_UK_DIRECT.tag)
  return destination.href
}

/** Article prose is generated on the server and bypasses React's anchor components. */
export function britishAmazonArticleHtml(html: string, models: readonly { name: string; url: string }[]) {
  const names = new Map(models.map(({ name, url }) => [url, name]))
  return html.replace(/(<a\b[^>]*?\shref=["'])(https:\/\/(?:www\.)?amazon\.fr\/[^"'<>]*)(["'])/gi,
    (match, begin: string, escaped: string, quote: string) => {
      const url = escaped.replaceAll('&amp;', '&')
      const destination = britishAmazonDestination(url, names.get(url))
      return destination === url ? match : begin + destination.replaceAll('&', '&amp;') + quote
    })
}
