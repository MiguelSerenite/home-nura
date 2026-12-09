import { Suspense } from 'react'
import { connection } from 'next/server'
import { amazonSearchUrl } from '@/lib/amazon'
import { coolblueOfferFor } from '@/lib/merchant-offers/coolblue'
import { freshMerchantDate } from '@/lib/merchant-offers/priority'
import { offerView } from '@/lib/merchant-offers/view'
import AffiliateLink from './AffiliateLink'
import AmazonDisclosure from './AmazonDisclosure'
import BrandOfferLink from './BrandOfferLink'

type Selection = { brand: string; model: string; ean: string; tip: string; amazon?: boolean }
const comparisons: Readonly<Record<string, Selection>> = {
  'aspirateurs-robots': {
    brand: 'Ecovacs', model: 'DEEBOT T80S OMNI', ean: '6970135039128',
    tip: 'Eine Alternative für die regelmäßige Hartbodenpflege. Prüfe, wie viel Platz du neben und über der Station zum Öffnen der Tanks brauchst.',
  },
  'purificateurs-air': {
    brand: 'Fuave', model: 'Pure Air Purifier Weiß FVPAPW25', ean: '8720627635233',
    tip: 'Vergleiche vor allem den Luftdurchsatz und die Folgekosten. Achte beim Filterkauf auf die genaue Modellreferenz FVPAPW25.',
  },
  airfryers: {
    brand: 'Philips', model: 'Airfryer NA352/00', ean: '8720389032998', amazon: true,
    tip: 'Zwei unterschiedlich große Körbe sind praktisch, wenn Beilage und Hauptgericht nicht gleich viel Platz benötigen.',
  },
  cafetieres: {
    brand: 'De’Longhi', model: 'Magnifica S ECAM 20.110.B', ean: '8004399328297', amazon: true,
    tip: 'Für Espresso aus Bohnen und Milch, die du mit der Dampfdüse selbst aufschäumst. Prüfe, wie leicht der Tank zugänglich ist.',
  },
  'aspirateurs-balais': {
    brand: 'Bosch', model: 'Unlimited 7 BBS712A', ean: '4242005306664', amazon: true,
    tip: 'Das abwinkelbare Rohr hilft unter Möbeln. Vergleiche das mitgelieferte Zubehör und die Laufzeit mit der Motorbürste.',
  },
}

async function VerifiedSelection({ selection, exclude }: { selection: Selection; exclude: readonly string[] }) {
  const fullName = selection.brand + ' ' + selection.model
  if (exclude.includes(fullName)) return null
  await connection()
  const merchant = await coolblueOfferFor(selection, 'coolblue-de')
  if (!merchant?.priorityPriceAt || !freshMerchantDate(merchant.priorityPriceAt)) return null
  const coolblue = [offerView(merchant)]
  return (
    <section aria-labelledby="coolblue-extra-selection" className="mx-auto max-w-6xl px-4 pb-10 md:px-6">
      <h2 id="coolblue-extra-selection" className="text-xl font-bold text-slate-950">Weitere Alternative im Vergleich</h2>
      <article className="mt-4 rounded-xl border border-slate-200 p-4">
        <h3 className="font-bold text-slate-950">{fullName}</h3>
        <p className="my-2 text-sm text-slate-700">{selection.tip}</p>
        {selection.amazon ? (
          <AffiliateLink lang="de" asin="" productName={fullName} href={amazonSearchUrl(fullName, 'de')}
            placement="card" location="product_card" coolblue={coolblue} className="inline-flex min-h-11 items-center rounded-full border border-slate-400 px-4 text-sm font-bold">
            Bei Amazon nach dieser Modellnummer suchen
          </AffiliateLink>
        ) : <BrandOfferLink lang="de" model={fullName} slot="card" coolblue={coolblue} />}
        {selection.amazon && <AmazonDisclosure lang="de" className="mt-2 text-xs text-slate-600" />}
      </article>
    </section>
  )
}

export default function GermanCoolblueSelection({ category, exclude = [] }: { category: string; exclude?: readonly string[] }) {
  const selection = comparisons[category]
  return selection ? <Suspense fallback={null}><VerifiedSelection {...{ selection, exclude }} /></Suspense> : null
}
