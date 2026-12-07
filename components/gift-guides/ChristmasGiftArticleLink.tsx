import Link from 'next/link'
import { CHRISTMAS_PATH, getChristmasGuideInSeason } from '@/lib/gift-guides/copy/christmas-gifts'

// Relevant articles in the December conversion cohort, keyed by market.
const GIFT_ARTICLES: Readonly<Record<string, readonly string[]>> = {
  en: [
    'ninja-vs-philips-quel-choisir', 'histoire-evolution-airfryer', 'eclairage-connecte-comparatif',
    'robot-cuiseur-connecte-comparatif', 'station-meteo-connectee-comparatif', 'comparatif-smart-plugs-mesure-energie',
    'test-moulinex-easy-fry-max', 'test-ninja-foodi-flexdrawer',
  ],
  fr: ['histoire-evolution-airfryer', 'station-meteo-connectee-comparatif', 'eclairage-connecte-comparatif', 'capteur-sol-humidite-jardin'],
  it: ['ninja-vs-philips-quel-choisir', 'station-meteo-connectee-comparatif', 'test-ninja-foodi-flexdrawer', 'alarme-maison-sans-abonnement'],
  de: ['histoire-evolution-airfryer', 'station-meteo-connectee-comparatif'],
  es: ['histoire-evolution-airfryer'],
  nl: ['histoire-evolution-airfryer'],
  sv: ['histoire-evolution-airfryer'],
  ca: ['comparatif-camera-surveillance-exterieure'],
  us: ['comparatif-robot-aspirateur-laveur', 'robot-cuiseur-connecte-comparatif', 'comparatif-camera-surveillance-exterieure'],
}

export default function ChristmasGiftArticleLink({ lang, slug }: { lang: string; slug: string }) {
  const guide = GIFT_ARTICLES[lang]?.includes(slug) ? getChristmasGuideInSeason(lang) : undefined
  if (!guide) return null
  return (
    <aside className="my-8 rounded-xl border border-brand-100 bg-brand-50 p-4">
      <Link href={'/' + lang + CHRISTMAS_PATH} className="inline-flex min-h-11 items-center font-semibold text-brand-700 underline">
        {guide.h1} →
      </Link>
    </aside>
  )
}
