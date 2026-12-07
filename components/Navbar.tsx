import NavbarClient from './NavbarClient'
import { CHRISTMAS_PATH, getChristmasGuideInSeason } from '@/lib/gift-guides/copy/christmas-gifts'

export default function Navbar({ currentLang, marketHub }: { currentLang: string; marketHub?: string | null }) {
  const holiday = getChristmasGuideInSeason(currentLang)
  return (
    <NavbarClient
      currentLang={currentLang}
      marketHub={marketHub}
      christmas={holiday && { href: '/' + currentLang + CHRISTMAS_PATH, label: holiday.label.replace(/ 2026$/, '') }}
    />
  )
}
