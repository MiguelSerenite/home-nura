'use client'

import Link from 'next/link'
import Image from 'next/image'
import { useState, useEffect, useRef, useSyncExternalStore, type MouseEvent as ReactMouseEvent } from 'react'
import { usePathname } from 'next/navigation'
import SearchBar from './SearchBar'
import CountrySelector from './CountrySelector'
import { Shield, Sparkles, Trees, Wind, Zap } from 'lucide-react'
import { isLocaleHome, resolveLang } from '@/lib/i18n'
import { CHRISTMAS_NAV_START, JANUARY_GUIDE_START, JANUARY_NAV_END, seasonalNavPhase } from '@/lib/gift-guides/seasonal-dates'

/* ── i18n labels ─────────────────────────────────────────── */
const t: Record<string, Record<string, string>> = {
  guide:        { fr: 'Guide', de: 'Ratgeber', es: 'Guía', it: 'Guida', nl: 'Gids', pl: 'Poradnik', sv: 'Guide', us: 'Guide', ca: 'Guide', en: 'Guide' },
  comparatif:   { fr: 'Comparatif', de: 'Vergleich', es: 'Comparativa', it: 'Comparatore', nl: 'Vergelijker', pl: 'Porównanie', sv: 'Jämför', us: 'Compare', ca: 'Comparison', en: 'Comparison' },
  smartKitchen: { fr: 'Cuisine connectée', de: 'Smarte Küche', es: 'Cocina conectada', it: 'Cucina smart', nl: 'Slimme keuken', pl: 'Inteligentna kuchnia', sv: 'Smart kök', us: 'Smart kitchen', ca: 'Smart kitchen', en: 'Smart kitchen' },
  maison:       { fr: 'Maison connectée', de: 'Smart Home', es: 'Casa conectada', it: 'Casa smart', nl: 'Slim wonen', pl: 'Inteligentny dom', sv: 'Smarta hem', us: 'Smart home', ca: 'Smart home', en: 'Smart home' },
  blog:         { fr: 'Blog', de: 'Blog', es: 'Blog', it: 'Blog', nl: 'Blog', pl: 'Blog', sv: 'Blogg', us: 'Blog', ca: 'Blog', en: 'Blog' },
  quiz:         { fr: 'Quiz', de: 'Quiz', es: 'Asistente', it: 'Quiz', nl: 'Quiz', pl: 'Quiz', sv: 'Quiz', us: 'Quiz', ca: 'Quiz', en: 'Quiz' },
  methodologie: { fr: 'Méthodologie', de: 'Methodik', es: 'Metodología', it: 'Metodologia', nl: 'Methodologie', pl: 'Metodologia', sv: 'Metod', us: 'Methodology', ca: 'Methodology', en: 'Methodology' },
  about:        { fr: 'À propos', de: 'Über uns', es: 'Quiénes somos', it: 'Chi siamo', nl: 'Over ons', pl: 'O nas', sv: 'Om oss', us: 'About', ca: 'About', en: 'About' },
  openMenu:     { fr: 'Ouvrir le menu', de: 'Menü öffnen', es: 'Abrir el menú', it: 'Apri il menu', nl: 'Menu openen', pl: 'Otwórz menu', sv: 'Öppna menyn', us: 'Open menu', ca: 'Open menu', en: 'Open menu' },
  closeMenu:    { fr: 'Fermer le menu', de: 'Menü schließen', es: 'Cerrar el menú', it: 'Chiudi il menu', nl: 'Menu sluiten', pl: 'Zamknij menu', sv: 'Stäng menyn', us: 'Close menu', ca: 'Close menu', en: 'Close menu' },
  /* Silo labels */
  securite:   { fr: 'Sécurité maison', de: 'Haussicherheit', es: 'Seguridad del hogar', it: 'Sicurezza della casa', nl: 'Huisbeveiliging', pl: 'Bezpieczeństwo', sv: 'Hemsäkerhet', us: 'Home security', ca: 'Home security', en: 'Home security' },
  energie:    { fr: 'Énergie & domotique', de: 'Energie & Smart Home', es: 'Energía y domótica', it: 'Energia e domotica', nl: 'Energie & domotica', pl: 'Energia', sv: 'Energi & smarta hem', us: 'Energy & smart home', ca: 'Energy & smart home', en: 'Energy & smart home' },
  confort:    { fr: 'Confort & air', de: 'Raumklima', es: 'Confort y aire', it: 'Clima e aria', nl: 'Binnenklimaat', pl: 'Komfort i powietrze', sv: 'Inomhusklimat', us: 'Comfort & air', ca: 'Comfort & air', en: 'Comfort & air quality' },
  entretien:  { fr: 'Entretien maison', de: 'Reinigung & Haushalt', es: 'Limpieza del hogar', it: 'Pulizia della casa', nl: 'Schoonmaak & huishouden', pl: 'Sprzątanie', sv: 'Städning & hushåll', us: 'Cleaning', ca: 'Home care', en: 'Cleaning' },
  outdoor:    { fr: 'Jardin & outdoor', de: 'Garten & Außenbereich', es: 'Jardín y exterior', it: 'Giardino ed esterni', nl: 'Tuin & buiten', pl: 'Ogród', sv: 'Trädgård & utomhus', us: 'Yard & outdoor', ca: 'Yard & outdoor', en: 'Garden & outdoor' },
}

const l = (key: string, lang: string) => t[key]?.[lang] ?? t[key]?.en ?? key

/* ── Silos dropdown data ──────────────────────────────────── */
const silos = [
  // Same Lucide icons as META_SILOS (lib/catalog/meta-silos.ts):
  // consistent rendering across OS, unlike emoji.
  { key: 'securite',  path: 'securite-maison',    Icon: Shield },
  { key: 'energie',   path: 'energie-domotique',  Icon: Zap },
  { key: 'confort',   path: 'confort-air',         Icon: Wind },
  { key: 'entretien', path: 'entretien-maison',    Icon: Sparkles },
  { key: 'outdoor',   path: 'outdoor-connecte',   Icon: Trees },
]

type SeasonalLink = { href: string; label: string }

function subscribeToSeason(onChange: () => void) {
  let timer: number | undefined
  const refresh = () => {
    onChange()
    armTimer()
  }
  function armTimer() {
    const currentTime = Date.now()
    const boundary = [CHRISTMAS_NAV_START, JANUARY_GUIDE_START, JANUARY_NAV_END].find((date) => date > currentTime)
    if (boundary !== undefined) timer = window.setTimeout(refresh, Math.min(boundary - currentTime, 2147483647))
  }
  armTimer()
  window.addEventListener('focus', onChange)
  return () => {
    window.clearTimeout(timer)
    window.removeEventListener('focus', onChange)
  }
}

function currentSeason() {
  return seasonalNavPhase()
}

interface NavbarProps {
  currentLang: string
  /** Market pages: their main category hub, where the country selector sends the other versions. */
  marketHub?: string | null
  seasonal: {
    initialPhase: ReturnType<typeof seasonalNavPhase>
    christmas?: SeasonalLink
    january?: SeasonalLink
  }
}

export default function Navbar({ currentLang, marketHub, seasonal }: NavbarProps) {
  const lang = currentLang
  const phase = useSyncExternalStore(subscribeToSeason, currentSeason, () => seasonal.initialPhase)
  const seasonalLink = phase ? seasonal[phase] : undefined
  // The language switcher keeps the reader on the same page.
  const pathname = usePathname()
  const [isOpen, setIsOpen] = useState(false)
  const [maisonOpen, setMaisonOpen] = useState(false)
  const maisonRef = useRef<HTMLDivElement>(null)


  // Lock body scroll on mobile drawer
  useEffect(() => {
    if (typeof document === 'undefined') return
    document.body.style.overflow = isOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [isOpen])

  // Escape closes the mobile drawer (keyboard users, WCAG 2.1.2)
  useEffect(() => {
    if (!isOpen) return
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setIsOpen(false) }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [isOpen])

  // Close mobile drawer at desktop breakpoint
  useEffect(() => {
    if (typeof window === 'undefined') return
    const mq = window.matchMedia('(min-width: 1024px)')
    const handler = (e: MediaQueryListEvent) => { if (e.matches) setIsOpen(false) }
    mq.addEventListener('change', handler)
    return () => mq.removeEventListener('change', handler)
  }, [])

  // Close dropdowns on outside click
  useEffect(() => {
    function handler(e: MouseEvent) {
      if (maisonRef.current && !maisonRef.current.contains(e.target as Node)) setMaisonOpen(false)
    }
    document.addEventListener('mousedown', handler)
    return () => document.removeEventListener('mousedown', handler)
  }, [])

  const close = () => setIsOpen(false)

  // On the home page the logo links to the page already shown, which does
  // nothing visible: scroll back to the top instead (instantly when the OS
  // asks for reduced motion). Cmd/Ctrl-click still opens a new tab.
  const onLogoClick = (e: ReactMouseEvent<HTMLAnchorElement>) => {
    close()
    if (!isLocaleHome(pathname, lang) || e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return
    e.preventDefault()
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' })
  }

  const navLinkCls = 'whitespace-nowrap text-[13px] font-medium text-slate-600 hover:text-slate-900 transition-colors rounded px-2 py-1 hover:bg-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500'

  return (
    <nav className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-slate-200 shadow-sm">
      {/* The logo column shrinks on narrow phones so search, the country
          selector and the menu button always fit. */}
      <div className="max-w-7xl mx-auto px-3 sm:px-6 h-16 md:h-20 grid grid-cols-[minmax(0,auto)_1fr_auto] items-center gap-2 sm:gap-3">

        {/* ── Logo ── */}
        <Link
          href={`/${lang}`}
          className="flex min-w-0 items-center"
          aria-label="Home Nura"
          onClick={onLogoClick}
        >
          {/* Tightly cropped logo: /logo.png has ~75% transparent margin, which
              made the wordmark tiny in the header. */}
          <Image
            src="/logo-header.png"
            alt="Home Nura"
            width={735}
            height={112}
            sizes="(min-width: 768px) 263px, 210px"
            priority
            className="h-auto max-h-8 w-auto max-w-full md:max-h-10"
          />
        </Link>

        {/* ── Desktop nav ── */}
        <div className="hidden lg:flex items-center justify-center gap-0.5">
          <Link href={`/${lang}/guides/airfryers`} className={navLinkCls}>
            {l('guide', lang)}
          </Link>
          <Link href={`/${lang}/comparateur`} className={navLinkCls}>
            {l('comparatif', lang)}
          </Link>
          <Link href={`/${lang}/cuisine-connectee`} className={navLinkCls}>
            {l('smartKitchen', lang)}
          </Link>

          {/* Maison connectée dropdown */}
          <div ref={maisonRef} className="relative">
            <button
              type="button"
              onClick={() => setMaisonOpen(v => !v)}
              className={`${navLinkCls} flex items-center gap-1`}
              aria-expanded={maisonOpen}
            >
              {l('maison', lang)}
              <svg className={`w-3.5 h-3.5 text-slate-400 transition-transform ${maisonOpen ? 'rotate-180' : ''}`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="m6 9 6 6 6-6"/>
              </svg>
            </button>
            {maisonOpen && (
              <div className="absolute top-full left-0 mt-1.5 w-56 bg-white rounded-xl shadow-lg border border-slate-200 py-1.5 z-50">
                {silos.map(s => (
                  <Link
                    key={s.key}
                    href={`/${lang}/${s.path}`}
                    onClick={() => setMaisonOpen(false)}
                    className="flex items-center gap-2.5 px-4 py-2.5 text-[13px] text-slate-700 hover:bg-slate-50 hover:text-slate-900 transition-colors"
                  >
                    <s.Icon className="h-4 w-4 text-brand-600" aria-hidden="true" />
                    {l(s.key, lang)}
                  </Link>
                ))}
              </div>
            )}
          </div>

          <Link href={`/${lang}/quiz`} className={navLinkCls}>Quiz</Link>
          <Link href={`/${lang}/blog`} className={navLinkCls}>Blog</Link>
          {seasonalLink && <Link href={seasonalLink.href} prefetch={false} className={navLinkCls}>{seasonalLink.label}</Link>}
        </div>

        {/* ── Right: search, country selector (every width), mobile menu ── */}
        <div className="flex items-center gap-1.5 sm:gap-2 justify-self-end col-start-3">
          <div className="hidden lg:block">
            <SearchBar currentLang={lang} variant="desktop" />
          </div>
          <div className="lg:hidden">
            <SearchBar currentLang={lang} variant="desktop" onNavigate={close} />
          </div>
          <CountrySelector lang={resolveLang(lang)} marketHub={marketHub} onOpen={close} />
          <button
            type="button"
            onClick={() => setIsOpen(v => !v)}
            aria-label={isOpen ? l('closeMenu', lang) : l('openMenu', lang)}
            aria-expanded={isOpen}
            aria-controls="mobile-menu"
            className="lg:hidden flex shrink-0 items-center justify-center w-11 h-11 min-w-11 rounded-full border border-slate-200 text-slate-700 hover:bg-slate-100 transition-colors"
          >
            <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              {isOpen ? <path d="M18 6 6 18M6 6l12 12" /> : <><path d="M3 6h18"/><path d="M3 12h18"/><path d="M3 18h18"/></>}
            </svg>
          </button>
        </div>
      </div>

      {/* ── Mobile drawer ── */}
      {isOpen && (
        <>
          <button
            type="button"
            aria-label={l('closeMenu', lang)}
            onClick={close}
            className="lg:hidden fixed inset-0 top-20 bg-slate-900/30 backdrop-blur-sm z-40"
          />
          <div
            id="mobile-menu"
            className="lg:hidden absolute left-0 right-0 top-16 md:top-20 z-50 bg-white border-b border-slate-200 shadow-xl max-h-[calc(100dvh-4rem)] overflow-y-auto overscroll-contain"
          >
            <div className="max-w-7xl mx-auto px-4 py-4 flex flex-col gap-1">

              <Link href={`/${lang}/guides/airfryers`} onClick={close} className="flex items-center justify-between py-3.5 px-3 rounded-lg text-slate-800 font-medium hover:bg-slate-50 active:bg-slate-100 transition-colors text-base">
                <span>{l('guide', lang)}</span>
                <svg className="w-4 h-4 text-slate-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="m9 18 6-6-6-6"/></svg>
              </Link>
              <Link href={`/${lang}/comparateur`} onClick={close} className="flex items-center justify-between py-3.5 px-3 rounded-lg text-slate-800 font-medium hover:bg-slate-50 active:bg-slate-100 transition-colors text-base">
                <span>{l('comparatif', lang)}</span>
                <svg className="w-4 h-4 text-slate-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="m9 18 6-6-6-6"/></svg>
              </Link>
              <Link href={`/${lang}/cuisine-connectee`} onClick={close} className="flex items-center justify-between py-3.5 px-3 rounded-lg text-slate-800 font-medium hover:bg-slate-50 active:bg-slate-100 transition-colors text-base">
                <span>{l('smartKitchen', lang)}</span>
                <svg className="w-4 h-4 text-slate-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="m9 18 6-6-6-6"/></svg>
              </Link>

              {seasonalLink && (
                <Link href={seasonalLink.href} prefetch={false} onClick={close} className="flex items-center py-3.5 px-3 rounded-lg text-slate-800 font-medium hover:bg-slate-50 active:bg-slate-100 transition-colors text-base">
                  {seasonalLink.label}
                </Link>
              )}

              {/* Maison connectée – inline section */}
              <div className="py-1">
                <div className="text-xs font-bold tracking-widest uppercase text-slate-500 px-3 mb-1">{l('maison', lang)}</div>
                <div className="grid grid-cols-2 gap-1">
                  {silos.map(s => (
                    <Link
                      key={s.key}
                      href={`/${lang}/${s.path}`}
                      onClick={close}
                      className="flex items-center gap-2 py-2.5 px-3 rounded-lg text-slate-700 hover:bg-slate-50 transition-colors text-sm"
                    >
                      <s.Icon className="h-4 w-4 text-brand-600" aria-hidden="true" />
                      <span className="font-medium leading-tight">{l(s.key, lang)}</span>
                    </Link>
                  ))}
                </div>
              </div>

              <Link href={`/${lang}/quiz`} onClick={close} className="flex items-center justify-between py-3.5 px-3 rounded-lg text-slate-800 font-medium hover:bg-slate-50 active:bg-slate-100 transition-colors text-base">
                <span>Quiz</span>
                <svg className="w-4 h-4 text-slate-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="m9 18 6-6-6-6"/></svg>
              </Link>
              <Link href={`/${lang}/blog`} onClick={close} className="flex items-center justify-between py-3.5 px-3 rounded-lg text-slate-800 font-medium hover:bg-slate-50 active:bg-slate-100 transition-colors text-base">
                <span>Blog</span>
                <svg className="w-4 h-4 text-slate-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="m9 18 6-6-6-6"/></svg>
              </Link>
              <Link href={`/${lang}/methodologie`} onClick={close} className="flex items-center justify-between py-3.5 px-3 rounded-lg text-slate-800 font-medium hover:bg-slate-50 active:bg-slate-100 transition-colors text-base">
                <span>{l('methodologie', lang)}</span>
                <svg className="w-4 h-4 text-slate-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="m9 18 6-6-6-6"/></svg>
              </Link>
              <Link href={`/${lang}/a-propos`} onClick={close} className="flex items-center justify-between py-3.5 px-3 rounded-lg text-slate-800 font-medium hover:bg-slate-50 active:bg-slate-100 transition-colors text-base">
                <span>{l('about', lang)}</span>
                <svg className="w-4 h-4 text-slate-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="m9 18 6-6-6-6"/></svg>
              </Link>

            </div>
          </div>
        </>
      )}
    </nav>
  )
}
