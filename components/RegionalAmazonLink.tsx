'use client'

import { createContext, useContext, type ComponentProps, type ReactNode } from 'react'
import { britishAmazonDestination } from '@/lib/amazon-uk-routing'

const BritishAmazon = createContext(false)

export function BritishAmazonProvider({ enabled, children }: { enabled: boolean; children: ReactNode }) {
  return <BritishAmazon.Provider value={enabled}>{children}</BritishAmazon.Provider>
}

export function useBritishAmazon() {
  return useContext(BritishAmazon)
}

export default function RegionalAmazonLink({ href, model, ...props }: ComponentProps<'a'> & { model?: string }) {
  const british = useBritishAmazon()
  return <a {...props} href={british && href ? britishAmazonDestination(href, model) : href} />
}
