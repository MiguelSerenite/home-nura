import { giftGuidePath, homeGiftGuidesFor, type GiftGuide } from '@/lib/gift-guides'
import { getChristmasParentsGuide } from '@/lib/gift-guides/copy/christmas-parents'
import { CHRISTMAS_GUIDES } from '@/lib/gift-guides/copy/christmas-gifts'
import { BOXING_DAY } from '@/lib/gift-guides/copy/boxing-day'
import { JANUARY_GUIDES } from '@/lib/gift-guides/copy/january-2027'
import { seasonalNavPhase } from '@/lib/gift-guides/seasonal-dates'
import { resolveLang } from '@/lib/i18n'
import GiftGuideHomeBannerView from './GiftGuideHomeBannerView'

export function GiftGuideHomeBanner({ lang }: { lang: string }) {
  const safeLang = resolveLang(lang)
  const banner = (guide: GiftGuide | undefined) => guide && ({
    href: `/${safeLang}${giftGuidePath(guide)}`, label: guide.label, title: guide.h1,
  })
  const christmas = CHRISTMAS_GUIDES[safeLang]
  const january = safeLang === 'ca' ? BOXING_DAY : JANUARY_GUIDES[safeLang]
  return (
    <GiftGuideHomeBannerView christmas={banner(christmas)} parents={banner(getChristmasParentsGuide(safeLang))}
      january={banner(january)} occasions={homeGiftGuidesFor(safeLang).map((guide) => banner(guide)!)}
      initialPhase={seasonalNavPhase()} />
  )
}
