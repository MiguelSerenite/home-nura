export const ARLO_FR_PROGRAMME = {
  locale: 'fr', advertiserId: '108890', store: 'arlo.com', host: 'www.arlo.com', brand: 'Arlo',
} as const

export const ARLO_FR_MODELS = [
  {
    category: 'cameras-exterieur',
    name: 'Caméra extérieure Arlo Essential 3 2K',
    sku: 'VMC3080-100EUS',
    path: '/fr_fr/cameras/arlo-essential-3-2k-security',
  },
  {
    category: 'cameras-interieur',
    name: 'Caméra intérieure Arlo Essential 3 2K',
    sku: 'VMC3070-100EUS',
    path: '/fr_fr/cameras/arlo-essential-3-2k-indoor-security?c=white&t=one.camera.kit',
  },
  {
    category: 'sonnettes-video',
    name: 'Sonnette vidéo Arlo Essential 2K (2e génération)',
    sku: 'AVD4001-100EUS',
    path: '/fr_fr/doorbells/arlo-2k-wireless-video-doorbell',
  },
] as const

export type ArloFrModel = (typeof ARLO_FR_MODELS)[number]
