import { ukAmazonSearch } from '@/lib/amazon-uk-routing'
import { merossUkModelFor, type MEROSS_UK_PRODUCTS } from '@/lib/merchant-offers/meross-uk'
import { requestsBritishAmazon } from '@/lib/request-country'
import AffiliateLink from './AffiliateLink'
import AmazonDisclosure from './AmazonDisclosure'

const notes: Record<(typeof MEROSS_UK_PRODUCTS)[number]['model'], string> = {
  MSS315MA: 'This UK pack includes two plugs. To compare standby use, put one on a desk lamp and the other on a compatible monitor. Read the same seven days in the Meross app and compare the totals in kWh. Compare pack prices on a per-plug basis.',
  MSL430HK: 'Choose this table lamp if you want to dim a bedside light by touch without reaching for a phone. It replaces the whole lamp. If you want to keep your existing shade and base, check the fitting and compare a smart bulb instead.',
  MSH450MA: 'Check the sensor code before buying a hub. Meross lists the MS400 water sensor as compatible with this hub. If your starter kit already includes a hub, check its model before ordering another one. Choose the UK version at checkout.',
}

export default async function MerossUkOption({ path }: { path: string }) {
  const product = merossUkModelFor(path)
  if (!product || !await requestsBritishAmazon('en')) return null
  const name = product.names[0]
  return (
    <section aria-labelledby="meross-uk" className="mx-auto mb-8 max-w-3xl px-4 md:px-6">
      <div className="rounded-2xl border border-slate-200 bg-white p-5">
        <h2 id="meross-uk" className="text-lg font-bold text-slate-950">{name}</h2>
        <p className="my-3 text-sm leading-relaxed text-slate-700">{notes[product.model]}</p>
        <AffiliateLink
          href={ukAmazonSearch(name)} asin="" productName={name} lang="en" position={1}
          location="category_picks" placement="brand_offer" preserveLabel
          ariaLabel={'Search Amazon UK for ' + name}
          className="inline-flex min-h-11 items-center rounded-full bg-brand-600 px-4 py-1 text-sm font-bold text-white hover:bg-brand-700"
        >
          Search Amazon UK for this model
        </AffiliateLink>
        <AmazonDisclosure lang="en" className="mt-3 text-xs text-slate-600" />
      </div>
    </section>
  )
}
