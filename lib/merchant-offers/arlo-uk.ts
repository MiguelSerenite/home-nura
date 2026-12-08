export const ARLO_UK_PROGRAMME = { advertiserId: '122884', store: 'arlo.com' } as const
export const ARLO_UK_IMAGE_SOURCE = 'https://www.arlo.com/content/dam/arlo/'

export const ARLO_UK_MODELS = [
  {
    category: 'cameras-exterieur',
    name: 'Arlo Essential 3 2K Security Camera',
    sku: 'VMC3080-100EUS',
    destination: 'https://www.arlo.com/en_gb/cameras/arlo-essential-3-2k-security',
  },
  {
    category: 'cameras-interieur',
    name: 'Arlo Essential 3 2K Indoor Security Camera',
    sku: 'VMC3070-100EUS',
    destination: 'https://www.arlo.com/en_gb/cameras/arlo-essential-3-2k-indoor-security?c=white&t=one.camera.kit',
  },
  {
    category: 'sonnettes-video',
    name: 'Arlo Essential 2K Wireless Video Doorbell',
    sku: 'AVD4001-100EUS',
    destination: 'https://www.arlo.com/en_gb/doorbells/arlo-2k-wireless-video-doorbell',
  },
] as const

export type ArloUkModel = (typeof ARLO_UK_MODELS)[number]
