import Link from 'next/link'
import { notFound } from 'next/navigation'
import Navbar from '@/components/Navbar'
import EmmaMattresses from '@/components/market-pages/EmmaMattresses'
import { SiteFooter } from '@/components/ui'
import { EMMA_GUIDE_PATH, EMMA_REVIEW_DATE, IT_HEATED_BEDDING_PATH } from '@/lib/merchant-offers/emma-it'
import { buildPageMetadata } from '@/lib/seo'

type Props = { params: Promise<{ lang: string }> }

export const dynamicParams = false

export function generateStaticParams() {
  return [{ lang: 'it' }]
}

export async function generateMetadata({ params }: Props) {
  if ((await params).lang !== 'it') return {}
  return buildPageMetadata({
    lang: 'it',
    path: EMMA_GUIDE_PATH,
    locales: ['it'],
    title: 'Materassi Emma One e Original a confronto | Home Nura',
    description: 'Scegli tra Emma One ed Emma Original da 160 × 190 cm. Confronta altezza, struttura, rete e misure prima dell’acquisto.',
  })
}

export default async function EmmaMattressGuide({ params }: Props) {
  if ((await params).lang !== 'it') notFound()
  return (
    <div className="min-h-screen bg-white">
      <Navbar currentLang="it" />
      <main id="main">
        <header className="mx-auto max-w-4xl px-4 pt-12 sm:px-6">
          <h1 className="text-3xl font-bold text-slate-950 sm:text-4xl">Materassi Emma One e Original a confronto</h1>
          <p className="mt-3 text-sm text-slate-600">Aggiornato il <time dateTime={EMMA_REVIEW_DATE}>8 dicembre 2026</time></p>
          <p className="mt-4 text-slate-700">
            Entrambi sono disponibili nella misura matrimoniale da 160 × 190 cm. Parti dalla rete che hai già e
            dall’altezza a cui vuoi sederti sul letto. Emma One è in schiuma e misura 18 cm. Emma Original è un
            ibrido alto 25 cm con molle e bordi rinforzati.
          </p>
        </header>
        <EmmaMattresses dedicated />
        <section className="mx-auto max-w-4xl space-y-3 px-4 pb-12 text-slate-700 sm:px-6">
          <h2 className="text-2xl font-bold text-slate-950">Cosa controllare prima di ordinare</h2>
          <ul className="list-disc space-y-2 pl-5">
            <li>Misura la rete da bordo a bordo. La dicitura «matrimoniale» può indicare sia 160 × 190 sia 160 × 200 cm.</li>
            <li>Verifica la portata, la compatibilità della rete e la distanza tra le doghe nelle istruzioni del venditore.</li>
            <li>Con un materasso più alto, misura la profondità delle lenzuola con angoli e l’altezza residua della testiera.</li>
            <li>Leggi le condizioni di prova e di ritiro per la variante che ordini. Conserva la conferma d’ordine.</li>
          </ul>
          <p>Il confronto si basa sulle schede del produttore. La sensazione di rigidità dipende anche dalla rete e da chi usa il letto.</p>
          <p>Usi una coperta termica? Consulta la <Link href={IT_HEATED_BEDDING_PATH} className="underline">guida italiana allo scaldasonno</Link> e verifica le istruzioni del tuo modello.</p>
        </section>
      </main>
      <SiteFooter currentLang="it" />
    </div>
  )
}
