import NavbarClient from './NavbarClient'
import { isValidLang } from '@/lib/i18n'
import { CHRISTMAS_GUIDES, CHRISTMAS_PATH } from '@/lib/gift-guides/copy/christmas-gifts'
import { BOXING_DAY } from '@/lib/gift-guides/copy/boxing-day'
import { JANUARY_GUIDES } from '@/lib/gift-guides/copy/january-2027'
import { seasonalNavPhase } from '@/lib/gift-guides/seasonal-dates'

export default function Navbar({ currentLang, marketHub }: { currentLang: string; marketHub?: string | null }) {
  const holiday = isValidLang(currentLang) ? CHRISTMAS_GUIDES[currentLang] : undefined
  const january = currentLang === 'ca' ? BOXING_DAY : JANUARY_GUIDES[currentLang as keyof typeof JANUARY_GUIDES]
  return (
    <NavbarClient
      currentLang={currentLang}
      marketHub={marketHub}
      seasonal={{
        initialPhase: seasonalNavPhase(),
        christmas: holiday && { href: '/' + currentLang + CHRISTMAS_PATH, label: holiday.label.replace(/ 2026$/, '') },
        january: january && { href: '/' + currentLang + '/' + january.slug, label: january.label },
      }}
    />
  )
}
