import 'server-only'

import { getCache } from '@vercel/functions'
import { amazonMarket } from '@/lib/amazon'
import { amazonPriceAsin, freshAmazonPrices, parseAmazonPrices, PRICE_MAX_AGE_SECONDS, type AmazonPrice, type CreatorsMarket } from './price'

const TOKENS = {
  '3.1': 'https://api.amazon.com/auth/o2/token',
  '3.2': 'https://api.amazon.co.uk/auth/o2/token',
  '3.3': 'https://api.amazon.co.jp/auth/o2/token',
} as const
const GET_ITEMS = 'https://creatorsapi.amazon/catalog/v1/getItems'
const RESOURCES = [
  'itemInfo.title',
  'itemInfo.manufactureInfo',
  ...['availability', 'condition', 'dealDetails', 'isBuyBoxWinner', 'price', 'type']
    .map((field) => `offersV2.listings.${field}`),
]
const BATCH_SIZE = 10
type Prices = Record<string, AmazonPrice>
const pendingPrices = new Map<string, Promise<Prices>>()
let token: { value: string; expiresAt: number } | undefined
let tokenRequest: Promise<string> | undefined
let nextRequestAt = 0

type CredentialVersion = keyof typeof TOKENS
type Credentials = { id: string; secret: string; version: CredentialVersion }
type CredentialResolution =
  | { status: 'absent' | 'invalid_version' }
  | { status: 'configured'; credentials: Credentials }

let lastCredentialStatus: CredentialResolution['status'] | undefined

function resolveAmazonCredentials(): CredentialResolution {
  const id = process.env.AMAZON_CREATORS_CREDENTIAL_ID?.trim()
  const secret = process.env.AMAZON_CREATORS_CREDENTIAL_SECRET?.trim()
  const version = process.env.AMAZON_CREATORS_CREDENTIAL_VERSION?.trim()
  if (!id || !secret || !version) return { status: 'absent' }
  if (!Object.hasOwn(TOKENS, version)) return { status: 'invalid_version' }
  return { status: 'configured', credentials: { id, secret, version: version as CredentialVersion } }
}

export function christmasPriceMarket(lang: string): CreatorsMarket | null {
  return lang === 'fr' || lang === 'it' ? lang : null
}

function accessToken(config: Credentials): Promise<string> {
  if (token && token.expiresAt > Date.now()) return Promise.resolve(token.value)
  tokenRequest ??= fetch(TOKENS[config.version], {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ grant_type: 'client_credentials', client_id: config.id, client_secret: config.secret, scope: 'creatorsapi::default' }),
    redirect: 'error',
    cache: 'no-store',
    signal: AbortSignal.timeout(2500),
  }).then(async (response) => {
    console.info('[amazon-creators] token HTTP', response.status)
    if (!response.ok) throw new Error('Creators token rejected')
    const body = await response.json() as { access_token?: string; expires_in?: number }
    if (typeof body.access_token !== 'string' || !body.access_token || typeof body.expires_in !== 'number' || !Number.isFinite(body.expires_in) || body.expires_in <= 0) {
      throw new Error('Invalid Creators token response')
    }
    token = { value: body.access_token, expiresAt: Date.now() + Math.max(0, Math.min(body.expires_in, 3600) - 60) * 1000 }
    return body.access_token
  }).finally(() => { tokenRequest = undefined })
  return tokenRequest
}

async function getItems(market: CreatorsMarket, itemIds: string[], bearer: string): Promise<Prices> {
  const { baseUrl, tag } = amazonMarket(market)
  const marketplace = new URL(baseUrl).hostname
  // Reserve one request per second across both markets in this function instance.
  const now = Date.now()
  const start = Math.max(now, nextRequestAt)
  nextRequestAt = start + 1050
  if (start > now) await new Promise((resolve) => setTimeout(resolve, start - now))
  const response = await fetch(GET_ITEMS, {
    method: 'POST',
    headers: { Authorization: `Bearer ${bearer}`, 'Content-Type': 'application/json', 'x-marketplace': marketplace },
    body: JSON.stringify({ itemIds, itemIdType: 'ASIN', condition: 'New', partnerTag: tag, marketplace, resources: RESOURCES }),
    redirect: 'error',
    cache: 'no-store',
    signal: AbortSignal.timeout(2500),
  })
  console.info('[amazon-creators] getItems', market, 'HTTP', response.status)
  if (response.status === 401) token = undefined
  if (!response.ok) throw new Error(`Creators GetItems ${response.status}`)
  return parseAmazonPrices(await response.json(), market, itemIds, new Date().toISOString())
}

async function refreshPrices(key: string, market: CreatorsMarket, ids: string[], config: Credentials): Promise<Prices> {
  const cache = getCache({ namespace: 'homenura-amazon-creators-gifts-v3' })
  const existing = await cache.get(key).catch(() => undefined) as Prices | undefined
  if (existing) return freshAmazonPrices(existing)

  const prices: Prices = {}
  let ttl = PRICE_MAX_AGE_SECONDS
  try {
    const bearer = await accessToken(config)
    for (let offset = 0; offset < ids.length; offset += BATCH_SIZE) {
      Object.assign(prices, await getItems(market, ids.slice(offset, offset + BATCH_SIZE), bearer))
    }
  } catch {
    // Missing access, quota and transient errors leave the existing purchase buttons available.
    // Store only the validated results, never a provider response or an access token.
    ttl = 60
  }
  await cache.set(key, prices, { ttl }).catch(() => undefined)
  return freshAmazonPrices(prices)
}

/** Prices are loaded for the curated links on the server, with no public product lookup endpoint. */
export async function christmasAmazonPrices(market: CreatorsMarket, links: readonly string[]): Promise<Prices> {
  const resolution = resolveAmazonCredentials()
  if (lastCredentialStatus !== resolution.status) {
    console.info('[amazon-creators] configuration', resolution.status)
    lastCredentialStatus = resolution.status
  }
  if (resolution.status !== 'configured') return {}
  const ids = [...new Set(links.flatMap((link) => amazonPriceAsin(link, market) ?? []))].sort()
  if (!ids.length) return {}
  const key = `${market}:${amazonMarket(market).tag}:${ids.join(',')}`
  const pending = pendingPrices.get(key)
  if (pending) return pending
  const request = refreshPrices(key, market, ids, resolution.credentials).catch(() => ({})).finally(() => pendingPrices.delete(key))
  pendingPrices.set(key, request)
  return request
}
