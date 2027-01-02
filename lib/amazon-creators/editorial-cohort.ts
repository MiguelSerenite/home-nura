/** The Vercel/Search Console cohort of 7 December, plus the 14 December click review. */
export const EDITORIAL_PRICE_PATHS = [
  '/it/blog/station-meteo-connectee-comparatif',
  '/it/blog/ninja-vs-philips-quel-choisir',
  '/fr/blog/station-meteo-connectee-comparatif',
  '/fr/guides/couverture-chauffante',
  '/fr/guides/narwal-flow-freo-z10-ultra-flow-2',
  '/fr/guides/eufy-solocam-s340-e340-s3-pro',
  '/fr/blog/balance-cuisine-connectee-comparatif',
  '/fr/blog/sonnette-video-sans-abonnement',
  '/fr/guides/aspirateur-laveur',
  '/fr/blog/detecteur-fumee-connecte-comparatif',
  '/fr/blog/eclairage-connecte-comparatif',
  '/it/blog/comparatif-robot-aspirateur-laveur',
  '/it/blog/meilleur-aspirateur-laveur-2026',
  '/fr/blog/traceur-objets-connecte-comparatif',
  '/it/blog/robot-cuiseur-connecte-comparatif',
  '/fr/blog/box-domotique-hub-comparatif',
  '/fr/blog/comparatif-robot-aspirateur-laveur',
  '/fr/blog/meilleur-aspirateur-laveur-2026',
  '/it/blog/aspirateur-sans-fil-comparatif-2026',
  '/fr/blog/capteur-sol-humidite-jardin',
  '/it/blog/test-ninja-foodi-flexdrawer',
  '/fr/blog/interrupteur-connecte-comparatif',
  '/it/blog/comparatif-camera-surveillance-exterieure',
] as const

const paths: ReadonlySet<string> = new Set(EDITORIAL_PRICE_PATHS)

export function hasEditorialAmazonPrices(path: string) {
  return paths.has(path)
}
