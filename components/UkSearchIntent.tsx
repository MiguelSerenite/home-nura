import Link from 'next/link'
import CoolingCost from './CoolingCost'
import { getUkSearchIntent, getUkSearchRelated } from '@/lib/editorial/uk-search-intents'

export default function UkSearchIntent({ path, lang, leadInHeader = false }: { path: string; lang: string; leadInHeader?: boolean }) {
  const section = getUkSearchIntent(path, lang)
  const related = getUkSearchRelated(path, lang)
  if (!section && !related.length) return null

  return (
    <div className="mx-auto max-w-5xl space-y-8 px-4 pb-10 md:px-6">
      {section && (
        <section aria-labelledby="buying-checks" data-uk-search-guide>
          <h2 id="buying-checks" className="scroll-mt-24 text-2xl font-bold tracking-tight text-slate-900">{section.heading}</h2>
          {!leadInHeader && <p className="mt-3 leading-relaxed text-slate-700">{section.lead}</p>}
          {path === '/confort-air/climatiseurs-mobiles' && <CoolingCost />}
          <div className="mt-5 overflow-x-auto">
            <table aria-labelledby="buying-checks" className="w-full min-w-[32rem] border-collapse text-left text-sm">
              <thead className="bg-slate-100">
                <tr>
                  <th scope="col" className="p-3">Situation</th>
                  <th scope="col" className="p-3">What to look for</th>
                  <th scope="col" className="p-3">Check before buying</th>
                </tr>
              </thead>
              <tbody>
                {section.rows.map(([scenario, choice, check]) => (
                  <tr key={scenario} className="border-b border-slate-200">
                    <th scope="row" className="p-3 font-semibold">{scenario}</th>
                    <td className="p-3">{choice}</td>
                    <td className="p-3">{check}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <h2 className="mt-6 text-xl font-bold text-slate-900">{section.detail.heading}</h2>
          <p className="mt-2 leading-relaxed text-slate-700">{section.detail.text}</p>
          {section.sources && (
            <ul className="mt-4 flex flex-wrap gap-x-4 gap-y-2 text-sm text-brand-700">
              {section.sources.map(({ label, href }) => <li key={href}><a className="underline underline-offset-2" href={href}>{label}</a></li>)}
            </ul>
          )}
        </section>
      )}
      {related.length > 0 && (
        <nav aria-label="Related buying guides" className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
          <ul className="space-y-2 text-sm text-brand-700">
            {related.map(({ path, label }) => <li key={path}><Link href={path} className="font-semibold underline underline-offset-2">{label}</Link></li>)}
          </ul>
        </nav>
      )}
    </div>
  )
}
