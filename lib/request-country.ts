import 'server-only'
import { headers } from 'next/headers'
import type { NorthAmericanMarket } from '@/lib/market-models/config'

export async function requestsBritishAmazon(lang: string): Promise<boolean> {
  return lang === 'en' && (await headers()).get('x-vercel-ip-country')?.toUpperCase() === 'GB'
}

export async function northAmericanOfferMarket(lang: string): Promise<NorthAmericanMarket | undefined> {
  if (lang !== 'en') return
  const country = (await headers()).get('x-vercel-ip-country')?.toUpperCase()
  if (country === 'US') return 'us'
  if (country === 'CA') return 'ca'
}
