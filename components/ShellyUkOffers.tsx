import { awinDeepLinkFor } from '@/lib/merchant-offers/awin-deep-link'
import { SHELLY_UK_PROGRAMME, shellyUkProductsFor } from '@/lib/merchant-offers/shelly-uk'
import { getShellyUkFeed } from '@/lib/merchant-offers/shelly-uk-feed'
import UkMerchantOfferLink from './UkMerchantOfferLink'

const feedDate = new Intl.DateTimeFormat('en-GB', {
  dateStyle: 'medium', timeStyle: 'short', timeZone: 'Europe/London',
})

const notes: Readonly<Record<string, string>> = {
  '3800235265581': 'This is the UK Type G model, a different plug from the European Plug S Gen3. Use it for monitoring compatible loads or controlling a lamp. Keep cooking and heating appliances off smart plugs.',
  '3800235261934': 'A Wi-Fi bridge for compatible Shelly Bluetooth devices. It does not replace a hub for Zigbee, Thread or Z-Wave devices.',
  '3800238070526': 'For compatible dimmable lighting circuits with conventional bulbs.',
  '3800238073862': 'The version with 120 A clamps, for monitoring circuits at the consumer unit.',
  '3800235261873': 'The version with a 50 A clamp, for monitoring a single-phase supply.',
}

export default async function ShellyUkOffers({ path }: { path: string }) {
  const models = shellyUkProductsFor(path)
  if (!models.length) return null
  const feed = await getShellyUkFeed()
  return (
    <section aria-labelledby="shelly-uk-offers" className="mx-auto my-8 max-w-3xl px-4 md:px-6">
      <h2 id="shelly-uk-offers" className="mb-4 text-xl font-bold text-slate-950">Shelly UK options</h2>
      <div className="grid gap-4 sm:grid-cols-2">
        {models.map((model, index) => {
          const href = awinDeepLinkFor(SHELLY_UK_PROGRAMME.advertiserId, 'en', '/en' + path,
            'brand_offer_' + (index + 1), new URL(model.destination))
          if (!href) return null
          const item = feed.get(model.ean)
          const name = item?.name ?? model.name
          return (
            <article key={model.ean} className="rounded-2xl border border-slate-200 bg-white p-4">
              <h3 className="font-bold text-slate-950">{name}</h3>
              {item?.image && (
                // eslint-disable-next-line @next/next/no-img-element -- Show the original manufacturer feed photo.
                <img src={item.image} alt={name} loading="lazy" decoding="async" className="mt-3 h-40 w-40 object-contain" />
              )}
              {notes[model.ean] && <p className="mt-2 text-sm text-slate-700">{notes[model.ean]}</p>}
              {model.fixedWiring && (
                <p className="mt-2 text-sm text-slate-700">This module sits in an electrical box or consumer unit. Have a qualified electrician check compatibility and install it.</p>
              )}
              {item?.price && <p className="mt-3 font-semibold" data-shelly-feed-price>{item.price}</p>}
              {item?.availability && <p className="mt-1 text-sm" data-shelly-feed-availability>{item.availability}</p>}
              {(item?.price || item?.availability) && (
                <p className="mt-1 text-xs text-slate-600">
                  Shelly data checked <time dateTime={item.checkedAt}>{feedDate.format(new Date(item.checkedAt))}</time> (UK time).
                </p>
              )}
              <div className="mt-3 flex flex-wrap items-center gap-3">
                <UkMerchantOfferLink href={href} model={name} label="View at Shelly UK" />
                <span className="text-sm text-slate-700">Paid link</span>
              </div>
            </article>
          )
        })}
      </div>
      <p className="mt-3 text-xs text-slate-600">These offer notes were prepared with AI assistance.</p>
    </section>
  )
}
