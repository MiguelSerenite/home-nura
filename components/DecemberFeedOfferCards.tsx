import { Suspense } from 'react'
import { connection } from 'next/server'
import AffiliateLink from './AffiliateLink'
import BrandOfferLink from './BrandOfferLink'
import { amazonProductUrl, amazonSearchUrl } from '@/lib/amazon'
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
      'Deux serpillières rotatives pour les sols durs. Vérifiez la place disponible pour la station.',
      'Lavage au rouleau à l’eau chaude sur la version à station standard. Vérifiez la hauteur des seuils si plusieurs pièces sont séparées.',
      'Un rouleau lavant et un mode pour les tapis. Vérifiez le dégagement devant la station standard.',
      'Pour privilégier le lavage des sols durs à l’eau chaude tout en conservant une station d’entretien.',
      'Pour soigner le nettoyage le long des plinthes avec la serpillière extensible. Mesurez les passages étroits.',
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

// Narwal France links this ASIN for the original Flow with its standard station.
const NARWAL_FLOW_ASIN = 'B0FMKJ7GPN'

async function VerifiedOfferCards({ programme, page, exclude }: {
  programme: CardProgramme
  page: string
  exclude: readonly string[]
}) {
  await connection()
  const merchant = DECEMBER_PROGRAMMES[programme]
  const feed = await decemberFeedProducts(merchant.advertiserId)
  const { title, tips } = COPY[programme]
  if (programme === 'narwalFr') {
    const products = DECEMBER_PRODUCTS.narwalFr.filter((product) => !exclude.includes(product.names[0]))
    return (
      <section aria-labelledby="narwal-alternatives" className="mx-auto max-w-6xl px-4 pb-10 md:px-6">
        <h2 id="narwal-alternatives" className="mb-4 text-xl font-bold text-slate-950">Robots Narwal à comparer</h2>
        <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((product) => {
            const index = DECEMBER_PRODUCTS.narwalFr.indexOf(product)
            const item = feed[decemberProductPath(product)]
            const name = product.names[0]
            const asin = name === 'Narwal Flow' ? NARWAL_FLOW_ASIN : ''
            const href = asin ? amazonProductUrl(asin, 'fr') : amazonSearchUrl(name + (index === 1 || index === 2 ? ' blanc' : ''), 'fr')
            return (
              <li key={name} className="rounded-2xl border border-slate-200 p-4">
                <h3 className="font-bold text-slate-950">{name}</h3>
                <p className="my-2 text-sm text-slate-700">{tips[index]}</p>
                <BrandOfferLink model={name} lang="fr" position={index + 1} slot="brand_offer"
                  initialStock={{ observedAt: item ? Date.parse(item.checkedAt) : 0, product: item }}>
                  <AffiliateLink href={href} asin={asin} productName={name} lang="fr" preserveLabel={!asin}
                    placement="brand_offer" location="brand_offer"
                    className="mt-2 inline-flex min-h-11 items-center text-sm font-semibold text-slate-700 underline underline-offset-2">
                    {asin ? 'Voir chez Amazon' : 'Rechercher cette référence sur Amazon'}
                  </AffiliateLink>
                </BrandOfferLink>
              </li>
            )
          })}
        </ul>
      </section>
    )
  }
  if (programme === 'cosoriDe') {
    // Match by the catalog variant, even when the feed uses a longer display name.
    const cards = DECEMBER_PRODUCTS.cosoriDe.flatMap((product, index) => {
      const item = feed[decemberProductPath(product)]
      if (!tips[index] || exclude.some(name => product.names.some(alias => alias === name)) ||
          !item?.price || item.stock !== 'in' || !freshMerchantDate(item.checkedAt) || !parsePrice(item.price)) return []
      const model = product.names[0]
      return [
        <li key={model} className="rounded-2xl border border-slate-200 p-4">
          <h3 className="font-bold text-slate-950">{item.name}</h3>
          <p className="my-2 text-sm text-slate-700">{tips[index]}</p>
          <BrandOfferLink model={model} lang="de" position={index + 1} slot="brand_offer"
            initialStock={{ observedAt: Date.parse(item.checkedAt), product: item }}>
            <AffiliateLink href={amazonSearchUrl(model, 'de')} asin="" productName={model} lang="de" preserveLabel
              placement="brand_offer" location="brand_offer" ariaLabel={model + ' bei Amazon suchen'}
              className="mt-2 inline-flex min-h-11 items-center text-sm font-semibold text-slate-700 underline underline-offset-2">
              Modell bei Amazon suchen
            </AffiliateLink>
          </BrandOfferLink>
        </li>,
      ]
    })
    if (!cards.length) return null
    return (
      <section aria-labelledby="extra-offers-112896" className="mx-auto max-w-6xl px-4 pb-10 md:px-6">
        <h2 id="extra-offers-112896" className="mb-4 text-xl font-bold text-slate-950">{title}</h2>
        <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">{cards}</ul>
      </section>
    )
  }
  const location = 'gift_guide'
  const cards = DECEMBER_PRODUCTS[programme].flatMap((product, index) => {
    const path = decemberProductPath(product)
    const productData = feed[path]
    if (exclude.some((name) => product.names.some((alias) => alias === name)) || !tips[index] ||
        !productData?.price || productData.stock !== 'in' || !freshMerchantDate(productData.checkedAt) ||
        !parsePrice(productData.price)) return []
    const href = awinDeepLinkFor(merchant.advertiserId, merchant.locale, page,
      'gift_secondary', new URL('https://' + merchant.host + path))
    return href ? [{ ...productData, name: productData.name, tip: tips[index], href }] : []
  })
  if (!cards.length) return null
  const date = new Intl.DateTimeFormat('fr-FR', { timeZone: 'Europe/Paris', dateStyle: 'short', timeStyle: 'short' })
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
              <strong>{price}</strong> · En stock, relevé le{' '}
              <time dateTime={checkedAt}>{date.format(new Date(checkedAt))}</time>
            </p>
            <AffiliateLink href={href} asin="" productName={name} lang={merchant.locale} placement={location} location={location}
              className="inline-flex min-h-11 items-center rounded-full bg-brand-600 px-4 text-sm font-bold text-white hover:bg-brand-700">
              Voir chez {merchant.brand}
            </AffiliateLink>
            <p className="mt-1 text-xs text-slate-700">Lien rémunéré</p>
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
