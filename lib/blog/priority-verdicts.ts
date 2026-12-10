import type { Lang } from '@/lib/i18n'

/** Purchase-intent articles appearing in the November 7–December 6 traffic cohort. */
export const PRIORITY_VERDICTS: Partial<Record<Lang, readonly string[]>> = {
  it: ['ninja-vs-philips-quel-choisir', 'station-meteo-connectee-comparatif', 'test-ninja-foodi-flexdrawer', 'alarme-maison-sans-abonnement'],
  en: [
    'ninja-vs-philips-quel-choisir', 'eclairage-connecte-comparatif', 'robot-cuiseur-connecte-comparatif',
    'station-meteo-connectee-comparatif', 'comparatif-smart-plugs-mesure-energie', 'test-moulinex-easy-fry-max',
    'test-ninja-foodi-flexdrawer', 'serrure-connectee-guide', 'robot-lave-vitre-comparatif',
    'waermepumpentrockner-vergleich', 'detecteur-fumee-connecte-comparatif',
  ],
  fr: ['station-meteo-connectee-comparatif', 'eclairage-connecte-comparatif', 'box-domotique-hub-comparatif', 'interrupteur-connecte-comparatif', 'capteur-sol-humidite-jardin'],
  de: ['station-meteo-connectee-comparatif'],
  us: ['comparatif-robot-aspirateur-laveur', 'robot-cuiseur-connecte-comparatif', 'rideau-motorise-connecte-guide'],
  ca: ['comparatif-camera-surveillance-exterieure'],
}

export function promotesVerdict(lang: Lang, slug: string): boolean {
  return PRIORITY_VERDICTS[lang]?.includes(slug) ?? false
}
