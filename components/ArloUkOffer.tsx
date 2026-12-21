import { ARLO_UK_PROGRAMME, type ArloUkModel } from '@/lib/merchant-offers/arlo-uk'
import { getArloUkFeed } from '@/lib/merchant-offers/arlo-uk-feed'
import { awinDeepLinkFor } from '@/lib/merchant-offers/awin-deep-link'
import UkMerchantOfferLink from './UkMerchantOfferLink'

export default async function ArloUkOffer({ model }: { model: ArloUkModel }) {
  const path = '/en/securite-maison/' + model.category
  const href = awinDeepLinkFor(ARLO_UK_PROGRAMME.advertiserId, 'en', path, 'brand_offer', new URL(model.destination))
  if (!href) return null
  const item = (await getArloUkFeed()).get(model.sku)
  const name = item?.name ?? model.name
  return (
    <section aria-labelledby="arlo-uk-offer" className="mx-auto max-w-3xl px-4 pb-10 md:px-6">
      <div className="rounded-2xl border border-slate-200 bg-white p-5">
        <h2 id="arlo-uk-offer" className="text-xl font-bold text-slate-950">{name}</h2>
        <p className="mt-1 text-sm text-slate-700">{model.sku}</p>
        {item?.image && (
          // eslint-disable-next-line @next/next/no-img-element -- Display the retailer's unmodified feed image.
          <img src={item.image} alt={name} loading="lazy" decoding="async" className="mt-3 h-40 w-40 object-contain" />
        )}
        <p className="mt-2 text-sm text-slate-700">Cloud video history requires a paid Arlo Secure subscription.</p>
        <UkMerchantOfferLink href={href} model={name} label="View at Arlo UK"
          programme={ARLO_UK_PROGRAMME.advertiserId} search={model.sku} item={item} />
        <p className="mt-3 text-xs text-slate-600">AI-assisted offer information.</p>
      </div>
    </section>
  )
}
