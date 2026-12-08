import 'server-only'
import { headers } from 'next/headers'

export async function requestsBritishAmazon(lang: string): Promise<boolean> {
  return lang === 'en' && (await headers()).get('x-vercel-ip-country')?.toUpperCase() === 'GB'
}
