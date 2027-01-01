'use client'

import Link from 'next/link'
import { useSyncExternalStore } from 'react'
import { features, position } from '@/lib/daily-reading'

function subscribe(refresh: () => void) {
  window.addEventListener('pageshow', refresh)
  document.addEventListener('visibilitychange', refresh)
  const timer = window.setInterval(refresh, 60_000)
  return () => {
    window.removeEventListener('pageshow', refresh)
    document.removeEventListener('visibilitychange', refresh)
    window.clearInterval(timer)
  }
}

export default function DailyReading() {
  const index = useSyncExternalStore(subscribe, position, () => 0)
  const {slug, title, body, action} = features[index]
  return (
    <aside className="mx-auto max-w-3xl px-6 pb-12" aria-label="Le conseil du jour" data-daily-reading>
      <div className="border-y border-slate-200 py-7">
        <p className="text-xs font-bold uppercase tracking-widest text-brand-700">Le conseil du jour</p>
        <h2 className="mb-3 mt-2 text-2xl font-bold text-slate-900">{title}</h2>
        <p className="leading-relaxed text-slate-700">{body}</p>
        <Link prefetch={false} href={'/fr/blog/' + slug} className="mt-2 inline-block py-3 font-semibold text-brand-800 underline underline-offset-4">
          {action} <span aria-hidden="true">→</span>
        </Link>
        <p><Link prefetch={false} href="/fr/carnet" className="inline-block py-3 font-semibold text-brand-800 underline underline-offset-4">
          Lire les nouveaux guides et les relevés de prix
        </Link></p>
      </div>
    </aside>
  )
}
