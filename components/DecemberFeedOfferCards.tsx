import { Suspense } from 'react'
import { connection } from 'next/server'
import AffiliateLink from './AffiliateLink'
import { awinDeepLinkFor } from '@/lib/merchant-offers/awin-deep-link'
import { decemberFeedProducts } from '@/lib/merchant-offers/december-feed'
import { DECEMBER_PROGRAMMES, DECEMBER_PRODUCTS, decemberProductPath } from '@/lib/merchant-offers/december-programmes'
import { freshMerchantDate } from '@/lib/merchant-offers/priority'
import { parsePrice } from '@/lib/merchant-offers/feed'

const COPY = {
  narwalFr: {
    title: 'Autres robots Narwal disponibles',
    tips: [
      'Vérifiez la hauteur du robot avant de le choisir pour passer sous un meuble.',
      'Pour un nettoyage régulier des tapis et sols durs, contrôlez la hauteur des seuils et la place de la station.',
      'Pour laver souvent, mesurez l’espace près de la station et vérifiez les raccordements de la version choisie.',
    ],
  },
  cosoriDe: {
    title: 'Weitere COSORI-Heißluftfritteusen im Vergleich',
    tips: [
      'Für kleine Portionen und wenig Stellfläche. Bei mehreren Portionen musst du nacheinander garen.',
      '',
      'Der einzelne große Korb passt zu einer größeren Portion, die eine gemeinsame Garzeit braucht.',
      'Der teilbare Garraum ist für zwei Gerichte gedacht. Miss vorher die verfügbare Breite.',
    ],
  },
  mibroFr: {
    title: 'Une montre pour les activités du quotidien',
    tips: [
      'Pour suivre ses activités au quotidien. Vérifiez la compatibilité avec le téléphone du destinataire.',
      'Pour un cadeau connecté au format montre. Vérifiez les fonctions disponibles dans l’application du fabricant.',
    ],
  },
  iciFr: {
    title: 'Un cadeau gourmand à personnaliser',
    tips: [
      'Un coffret numérique avec un cadeau au choix. Vérifiez le format que préfère le destinataire.',
      'Pour prolonger les fêtes après Noël avec des thés à découvrir chez soi.',
    ],
  },
} as const

type CardProgramme = keyof typeof COPY

async function VerifiedOfferCards({ programme, page, exclude }: {
  programme: CardProgramme
  page: string
  exclude: readonly string[]
}) {
  await connection()
  const merchant = DECEMBER_PROGRAMMES[programme]
  const feed = await decemberFeedProducts(merchant.advertiserId)
  const { title, tips } = COPY[programme]
  const location = programme === 'mibroFr' || programme === 'iciFr' ? 'gift_guide' : 'brand_offer'
  const cards = DECEMBER_PRODUCTS[programme].flatMap((product, index) => {
    const path = decemberProductPath(product)
    const productData = feed[path]
    if (exclude.some((name) => product.names.some((alias) => alias === name)) || !tips[index] ||
        !productData?.price || productData.stock !== 'in' || !freshMerchantDate(productData.checkedAt, Date.now()) ||
        !parsePrice(productData.price)) return []
    const href = awinDeepLinkFor(merchant.advertiserId, merchant.locale, page,
      location === 'gift_guide' ? 'gift_secondary' : 'brand_offer_' + (index + 1), new URL('https://' + merchant.host + path))
    return href ? [{ ...productData, tip: tips[index], href }] : []
  })
  if (!cards.length) return null
  const de = merchant.locale === 'de'
  const date = new Intl.DateTimeFormat(de ? 'de-DE' : 'fr-FR', { timeZone: de ? 'Europe/Berlin' : 'Europe/Paris', dateStyle: 'short', timeStyle: 'short' })
  return (
    <section aria-labelledby={`extra-offers-${merchant.advertiserId}`} className="mx-auto max-w-6xl px-4 pb-10 md:px-6">
      <h2 id={`extra-offers-${merchant.advertiserId}`} className="mb-4 text-xl font-bold text-slate-950">{title}</h2>
      <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {cards.map(({ name, tip, href, image, price, checkedAt }) => (
          <li key={href} data-brand-offer={merchant.store} data-merchant-primary className="rounded-2xl border border-slate-200 p-4">
            <h3 className="font-bold text-slate-950">{name}</h3>
            {image && (
              // eslint-disable-next-line @next/next/no-img-element -- Awin feed image, directly from the merchant CDN.
              <img src={image} alt={name} loading="lazy" decoding="async" className="h-24 w-24 object-contain" />
            )}
            <p className="my-2 text-sm text-slate-700">{tip}</p>
            <p data-merchant-feed-price className="mb-3 text-xs text-slate-700">
              <strong>{price}</strong> · {de ? 'Auf Lager, geprüft' : 'En stock, relevé le'}{' '}
              <time dateTime={checkedAt}>{date.format(new Date(checkedAt))}</time>
            </p>
            <AffiliateLink href={href} asin="" productName={name} lang={merchant.locale} placement={location} location={location}
              className="inline-flex min-h-11 items-center rounded-full bg-brand-600 px-4 text-sm font-bold text-white hover:bg-brand-700">
              {de ? `Bei ${merchant.brand} ansehen` : `Voir chez ${merchant.brand}`}
            </AffiliateLink>
            <p className="mt-1 text-xs text-slate-700">{de ? 'Vergüteter Link' : 'Lien rémunéré'}</p>
          </li>
        ))}
      </ul>
    </section>
  )
}

export default function DecemberFeedOfferCards({ programme, page, exclude = [] }: {
  programme: CardProgramme
  page: string
  exclude?: readonly string[]
}) {
  return <Suspense fallback={null}><VerifiedOfferCards {...{ programme, page, exclude }} /></Suspense>
}
