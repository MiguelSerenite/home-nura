import type { Lang } from '@/lib/i18n'

/** Purchase-intent articles prioritized from the November traffic cohort and December click data. */
export const PRIORITY_VERDICTS: Partial<Record<Lang, readonly string[]>> = {
  it: ['comparatif-robot-aspirateur-laveur', 'serrure-connectee-guide', 'ninja-vs-philips-quel-choisir', 'station-meteo-connectee-comparatif', 'test-ninja-foodi-flexdrawer', 'alarme-maison-sans-abonnement'],
  en: [
    'sonnette-video-sans-abonnement',
    'comparatif-robot-aspirateur-laveur', 'rideau-motorise-connecte-guide', 'ventilador-silencioso-dormitorio',
    'nettoyeur-vapeur-connecte', 'capteur-sol-humidite-jardin', 'guide-jardin-connecte-2026',
    'interrupteur-connecte-comparatif', 'arrosage-connecte-intelligent', 'batterie-domestique-stockage-solaire',
    'borne-recharge-voiture-electrique-maison', 'cafetiere-connectee-guide', 'centrale-vapeur-comparatif',
    'ninja-vs-philips-quel-choisir', 'eclairage-connecte-comparatif', 'robot-cuiseur-connecte-comparatif',
    'station-meteo-connectee-comparatif', 'comparatif-smart-plugs-mesure-energie', 'test-moulinex-easy-fry-max',
    'test-ninja-foodi-flexdrawer', 'serrure-connectee-guide', 'robot-lave-vitre-comparatif',
    'waermepumpentrockner-vergleich', 'sonnette-video-sans-abonnement', 'detecteur-fumee-connecte-comparatif', 'alarme-exterieure-detecteur-jardin',
    'histoire-evolution-airfryer', 'airfryer-economies-energie', 'heissluftfritteuse-stromverbrauch-kosten',
  ],
  fr: ['comparatif-robot-aspirateur-laveur', 'robot-cuiseur-connecte-comparatif', 'ninja-vs-philips-quel-choisir', 'robot-lave-vitre-comparatif', 'balance-cuisine-connectee-comparatif', 'station-meteo-connectee-comparatif', 'eclairage-connecte-comparatif', 'box-domotique-hub-comparatif', 'interrupteur-connecte-comparatif', 'capteur-sol-humidite-jardin', 'histoire-evolution-airfryer'],
  de: ['interrupteur-connecte-comparatif', 'station-meteo-connectee-comparatif', 'histoire-evolution-airfryer'],
  es: ['histoire-evolution-airfryer', 'mejor-aire-acondicionado-bajo-consumo'],
  nl: ['ninja-vs-philips-quel-choisir', 'histoire-evolution-airfryer', 'robot-cuiseur-connecte-comparatif'],
  sv: ['ninja-vs-philips-quel-choisir', 'histoire-evolution-airfryer'],
  us: ['robot-lave-vitre-comparatif', 'comparatif-robot-aspirateur-laveur', 'robot-cuiseur-connecte-comparatif', 'rideau-motorise-connecte-guide'],
  ca: ['waermepumpentrockner-vergleich', 'comparatif-camera-surveillance-exterieure'],
}

export function promotesVerdict(lang: Lang, slug: string): boolean {
  return PRIORITY_VERDICTS[lang]?.includes(slug) ?? false
}
