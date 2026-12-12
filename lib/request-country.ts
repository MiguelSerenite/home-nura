import 'server-only'
import { headers } from 'next/headers'

export async function requestsBritishAmazon(lang: string): Promise<boolean> {
  return lang === 'en' && (await headers()).get('x-vercel-ip-country')?.toUpperCase() === 'GB'
}

export async function requestsUsAmazon(lang: string): Promise<boolean> {
  return lang === 'en' && (await headers()).get('x-vercel-ip-country')?.toUpperCase() === 'US'
}
