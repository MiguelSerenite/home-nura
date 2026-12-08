import Link from 'next/link'
import BrandOfferLink from '@/components/BrandOfferLink'
import { EMMA_GUIDE_PATH, EMMA_MATTRESSES } from '@/lib/merchant-offers/emma-it'

export default function EmmaMattresses({ dedicated = false }: { dedicated?: boolean }) {
  return (
    <section className="mx-auto max-w-4xl px-4 py-8 sm:px-6" aria-labelledby="emma-mattresses">
      <h2 id="emma-mattresses" className="text-2xl font-bold text-slate-950">
        {dedicated ? 'Emma One ed Emma Original a confronto' : 'Se devi sostituire anche il materasso'}
      </h2>
      {!dedicated && (
        <p className="mt-3 text-slate-700">
          Misura l’interno del telaio prima di ordinare. Se usi uno scaldasonno, controlla sul suo manuale che sia
          compatibile con il materasso e che gli elastici arrivino sotto gli angoli.
          {' '}<Link href={'/it' + EMMA_GUIDE_PATH} className="font-semibold underline">Come scegliere tra Emma One ed Emma Original</Link>
        </p>
      )}
      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        {(dedicated ? EMMA_MATTRESSES : EMMA_MATTRESSES.slice(0, 1)).map((model, index) => (
          <article key={model.path} className="rounded-xl border border-slate-200 p-4">
            <h3 className="font-bold text-slate-950">{model.name}</h3>
            <p className="mt-2 text-sm text-slate-700">{model.height} · {model.construction}</p>
            <p className="mt-2 text-slate-700">{model.use}</p>
            <BrandOfferLink model={model.name} lang="it" slot={dedicated ? 'mattress_card' : 'sleep_guide'} position={index + 1} />
          </article>
        ))}
      </div>
    </section>
  )
}
