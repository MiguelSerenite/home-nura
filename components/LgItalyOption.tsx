import { amazonSearchUrl } from '@/lib/amazon'
import { lgItalyModelFor, type LG_IT_PRODUCTS } from '@/lib/merchant-offers/lg-it'
import AffiliateLink from './AffiliateLink'
import AmazonDisclosure from './AmazonDisclosure'

const suggestions: Record<(typeof LG_IT_PRODUCTS)[number]['mpn'], string> = {
  GMV860EPDE: 'Per una cucina con un frigorifero a quattro porte, controlla lo spazio di apertura accanto alla parete. Verifica che i cassetti si possano estrarre anche con le ante aperte. Questa versione InstaView dispone di Wi-Fi.',
  F4R7009TSWB: 'Per questa lavatrice da 9 kg con Wi-Fi e app ThinQ, LG indica una profondità di 62 cm con l’oblò chiuso e di 110 cm con l’oblò aperto a 90°. Se la installi di fronte a un mobile, misura lo spazio per caricare il bucato e lascia spazio dietro per i tubi.',
  'A9K-CORE3S': 'LG indica due batterie per questa versione CordZero. Se pulisci su più piani, valuta dove tenere la seconda batteria in carica e controlla la sigla completa della confezione.',
  PA11WS: 'Prima di scegliere questo climatizzatore portatile con Wi-Fi, individua la finestra adatta per il tubo di scarico e verifica che il kit sia compatibile con il tipo di apertura.',
}

export default function LgItalyOption({ path }: { path: string }) {
  const product = lgItalyModelFor(path)
  if (!product) return null
  const name = product.names[0]
  return (
    <section aria-labelledby="lg-italia" className="mx-auto mb-8 max-w-3xl px-4 md:px-6">
      <div className="rounded-2xl border border-slate-200 bg-white p-5">
        <h2 id="lg-italia" className="text-lg font-bold text-slate-950">{name} · Cosa controllare prima di scegliere</h2>
        <p className="my-3 text-sm leading-relaxed text-slate-700">{suggestions[product.mpn]}</p>
        <AffiliateLink
          href={amazonSearchUrl(name, 'it')} asin="" productName={name} lang="it" position={1}
          location="category_picks" placement="brand_offer" preserveLabel
          ariaLabel={'Cerca ' + name + ' su Amazon'}
          className="inline-flex min-h-11 items-center rounded-full bg-brand-600 px-4 py-1 text-sm font-bold text-white hover:bg-brand-700"
        >
          Cerca il modello su Amazon
        </AffiliateLink>
        <AmazonDisclosure lang="it" className="mt-3 text-xs text-slate-600" />
      </div>
    </section>
  )
}
