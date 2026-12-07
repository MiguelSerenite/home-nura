import 'server-only'

import { getCache } from '@vercel/functions'
import { amazonPriceAsin, creatorsStore, freshAmazonPrices, parseAmazonPrices, PRICE_MAX_AGE_SECONDS, type AmazonPrice, type ChristmasPriceMarket, type CreatorsMarket } from './price'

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
const MIN_BACKOFF_MS = 5 * 60 * 1000
const CACHE_NAMESPACE = 'homenura-amazon-creators-gifts-v3'
type RuntimeCache = ReturnType<typeof getCache>
type Prices = Record<string, AmazonPrice>
const pendingPrices = new Map<string, Promise<Prices>>()
let token: { value: string; expiresAt: number } | undefined
let tokenRequest: Promise<string> | undefined
let nextRequestAt = 0
let catalogQueue: Promise<void> = Promise.resolve()

interface MarketBackoff {
  delay: number
  until: number
}

const localBackoffs = new Map<CreatorsMarket, MarketBackoff>()

class RateLimited extends Error {
  constructor(readonly retryAfter: number = 0) {
    super('Creators request limited')
  }
}

function retryAfterMs(value: string | null, now = Date.now()) {
  if (!value) return 0
  if (/^\d+$/.test(value)) {
    const ms = Number(value) * 1000
    return Number.isSafeInteger(ms) ? ms : 0
  }
  return Math.max(0, Date.parse(value) - now) || 0
}

function responseLimited(response: Response) {
  return response.status === 429 || (response.status === 503 && response.headers.has('retry-after'))
}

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

export function christmasPriceMarket(lang: string): ChristmasPriceMarket | null {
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
    if (responseLimited(response)) throw new RateLimited(retryAfterMs(response.headers.get('retry-after')))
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

async function getItems(market: CreatorsMarket, itemIds: string[], bearer: string) {
  const { baseUrl, tag } = creatorsStore(market)
  const marketplace = new URL(baseUrl).hostname
  const hour = new Date().toISOString().slice(0, 13) + ':00Z'
  let status = 0
  try {
    const response = await fetch(GET_ITEMS, {
      method: 'POST',
      headers: { Authorization: `Bearer ${bearer}`, 'Content-Type': 'application/json', 'x-marketplace': marketplace },
      body: JSON.stringify({ itemIds, itemIdType: 'ASIN', condition: 'New', partnerTag: tag, marketplace, resources: RESOURCES }),
      redirect: 'error',
      cache: 'no-store',
      signal: AbortSignal.timeout(2500),
    })
    status = response.status
    if (status === 401) token = undefined
    if (responseLimited(response)) throw new RateLimited(retryAfterMs(response.headers.get('retry-after')))
    if (!response.ok) throw new Error(`Creators GetItems ${status}`)
    const body = await response.json() as { errors?: Array<{ code?: string }> } | null
    const limited = Array.isArray(body?.errors) && body.errors.some((error) =>
      typeof error?.code === 'string' && /^(?:TooManyRequests(?:Exception)?|Throttl(?:ed|ing(?:Exception)?)|RequestThrottled|RateLimitExceeded)$/i.test(error.code),
    )
    return { prices: parseAmazonPrices(body, market, itemIds, new Date().toISOString()), limited }
  } finally {
    console.info(`[amazon-creators] getItems market=${market} hour=${hour} calls=1 http200=${Number(status === 200)} http429=${Number(status === 429)} status=${status}`)
  }
}

function queueCatalog<T>(work: () => Promise<T>): Promise<T> {
  const current = catalogQueue.then(work)
  catalogQueue = current.then(() => undefined, () => undefined)
  return current
}

async function currentBackoff(cache: RuntimeCache, market: CreatorsMarket) {
  const local = localBackoffs.get(market)
  const shared = await cache.get(`quota:${market}`).catch(() => undefined) as MarketBackoff | undefined
  return (local?.until ?? 0) > (shared?.until ?? 0) ? local : shared
}

async function pauseMarket(cache: RuntimeCache, market: CreatorsMarket, previous: MarketBackoff | undefined, retryAfter: number) {
  if (previous && previous.until > Date.now()) return
  const delay = Math.max(MIN_BACKOFF_MS, (previous?.delay ?? 0) * 2)
  const wait = Math.max(delay, retryAfter)
  const state = { delay, until: Date.now() + wait }
  localBackoffs.set(market, state)
  await cache.set(`quota:${market}`, state, { ttl: Math.ceil(wait / 1000) + PRICE_MAX_AGE_SECONDS }).catch(() => undefined)
}

async function readOffers(cache: RuntimeCache, key: string, ids: string[]) {
  const rows = await Promise.all(ids.map(async (asin) => [
    asin, await cache.get(`asin:${key}:${asin}`).catch(() => undefined) as AmazonPrice | undefined,
  ] as const))
  const valid = freshAmazonPrices(Object.fromEntries(rows.flatMap(([asin, offer]) => offer ? [[asin, offer]] : [])))
  const checks = await Promise.all(ids.filter((asin) => !valid[asin]).map(async (asin) =>
    await cache.get(`miss:${key}:${asin}`).catch(() => undefined) ? [] : [asin],
  ))
  return { valid, missing: checks.flat() }
}

async function writeOffers(cache: RuntimeCache, key: string, ids: string[], prices: Prices, missTtl: number) {
  await Promise.all(ids.map(async (asin) => {
    const price = prices[asin]
    // A concurrent empty response must not overwrite an offer in a separate invocation.
    const write = price
      ? cache.set(`asin:${key}:${asin}`, price, { ttl: PRICE_MAX_AGE_SECONDS })
      : cache.set(`miss:${key}:${asin}`, true, { ttl: missTtl })
    await write.catch(() => undefined)
  }))
}

async function refreshPrices(key: string, market: CreatorsMarket, ids: string[], config: Credentials): Promise<Prices> {
  const cache = getCache({ namespace: CACHE_NAMESPACE })
  const { valid, missing } = await readOffers(cache, key, ids)
  if (!missing.length) return valid

  // Keep the remaining lifetime of valid offers produced by the previous deployment.
  const legacy = await cache.get(`${key}:${ids.join(',')}`).catch(() => undefined) as Prices | undefined
  const previousOffers = freshAmazonPrices(legacy ?? {})
  const known = { ...valid }
  const remaining = missing.filter((asin) => {
    if (!previousOffers[asin]) return true
    known[asin] = previousOffers[asin]
    return false
  })
  if (remaining.length === 0) return known
  const initialBackoff = await currentBackoff(cache, market)
  if (initialBackoff && initialBackoff.until > Date.now()) return freshAmazonPrices(known)

  for (let offset = 0; offset < remaining.length; offset += BATCH_SIZE) {
    const batch = remaining.slice(offset, offset + BATCH_SIZE)
    const proceed = await queueCatalog(async () => {
      const current = await readOffers(cache, key, batch)
      Object.assign(known, current.valid)
      if (!current.missing.length) return true
      const previous = await currentBackoff(cache, market)
      if (previous && previous.until > Date.now()) return false

      try {
        const bearer = await accessToken(config)
        const wait = nextRequestAt - Date.now()
        if (wait > 0) await new Promise((resolve) => setTimeout(resolve, wait))
        nextRequestAt = Date.now() + 1050
        const { prices, limited } = await getItems(market, current.missing, bearer)
        Object.assign(known, prices)
        await writeOffers(cache, key, limited ? Object.keys(prices) : current.missing, prices, 5 * 60)
        if (limited) {
          await pauseMarket(cache, market, previous, 0)
          return false
        }
        if (previous && (await currentBackoff(cache, market))?.until === previous.until) {
          localBackoffs.delete(market)
          await cache.set(`quota:${market}`, { delay: 0, until: 0 }, { ttl: 60 }).catch(() => undefined)
        }
        return true
      } catch (error) {
        if (error instanceof RateLimited) await pauseMarket(cache, market, previous, error.retryAfter)
        else await writeOffers(cache, key, current.missing, {}, 60)
        return false
      }
    })
    if (!proceed) break
  }
  return freshAmazonPrices(known)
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
  const key = `${market}:${creatorsStore(market).tag}`
  const pendingKey = `${key}:${ids.join(',')}`
  const pending = pendingPrices.get(pendingKey)
  if (pending) return pending
  const request = refreshPrices(key, market, ids, resolution.credentials).catch(() => ({})).finally(() => pendingPrices.delete(pendingKey))
  pendingPrices.set(pendingKey, request)
  return request
}
