import { amazonSearchUrl } from '@/lib/amazon'
import type { ArloFrModel } from '@/lib/merchant-offers/arlo-fr'
import AffiliateLink from './AffiliateLink'
import BrandOfferLink from './BrandOfferLink'

export default function ArloFrOffer({ model }: { model: ArloFrModel }) {
  return (
    <section aria-labelledby="arlo-fr-offer" className="mx-auto max-w-3xl px-4 pb-10 md:px-6">
      <div className="rounded-2xl border border-slate-200 bg-white p-5">
        <h2 id="arlo-fr-offer" className="text-xl font-bold text-slate-950">{model.name}</h2>
        <p className="mt-1 text-sm text-slate-700">{model.sku}</p>
        <p className="mt-2 text-sm text-slate-700">L’historique vidéo dans le cloud nécessite un abonnement Arlo Secure.</p>
        <BrandOfferLink model={model.name} lang="fr" position={1} slot="brand_offer">
          <AffiliateLink href={amazonSearchUrl(model.sku, 'fr')} asin="" productName={model.name} lang="fr"
            location="brand_offer" placement="brand_offer" preserveLabel
            className="mt-3 inline-flex min-h-11 items-center rounded-full bg-brand-600 px-4 text-sm font-bold text-white">
            Rechercher cette référence sur Amazon
          </AffiliateLink>
        </BrandOfferLink>
        <p className="mt-3 text-xs text-slate-600">Informations sur l’offre rédigées avec l’aide de l’IA.</p>
      </div>
    </section>
  )
}
