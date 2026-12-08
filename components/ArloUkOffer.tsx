import { ARLO_UK_PROGRAMME, type ArloUkModel } from '@/lib/merchant-offers/arlo-uk'
import { getArloUkFeed } from '@/lib/merchant-offers/arlo-uk-feed'
import { awinDeepLinkFor } from '@/lib/merchant-offers/awin-deep-link'
import UkMerchantOfferLink from './UkMerchantOfferLink'

const feedDate = new Intl.DateTimeFormat('en-GB', {
  dateStyle: 'medium', timeStyle: 'short', timeZone: 'Europe/London',
})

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
        {item?.price && <p className="mt-3 font-semibold" data-arlo-feed-price>{item.price}</p>}
        {item?.availability && <p className="mt-1 text-sm" data-arlo-feed-availability>{item.availability}</p>}
        {(item?.price || item?.availability) && (
          <p className="mt-1 text-xs text-slate-600">
            Arlo data checked <time dateTime={item.checkedAt}>{feedDate.format(new Date(item.checkedAt))}</time> (UK time).
          </p>
        )}
        <p className="mt-2 text-sm text-slate-700">Cloud video history requires a paid Arlo Secure subscription.</p>
        <div className="mt-3 flex flex-wrap items-center gap-3">
          <UkMerchantOfferLink href={href} model={name} label="View at Arlo UK" />
          <span className="text-sm text-slate-700">Paid link</span>
        </div>
        <p className="mt-3 text-xs text-slate-600">AI-assisted offer information.</p>
      </div>
    </section>
  )
}
