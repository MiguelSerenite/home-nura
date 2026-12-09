import BrandOfferLink from './BrandOfferLink'

const paths = ['/blog/comparatif-robot-aspirateur-laveur', '/entretien-maison/aspirateurs-robots', '/entretien-maison/aspirateurs-laveurs']

export default function NarwalNlOption({ path }: { path: string }) {
  if (!paths.includes(path)) return null
  return (
    <aside className="mx-auto my-6 max-w-3xl rounded-xl border border-slate-200 p-4">
      <h2 className="font-bold">Ook te bekijken: Narwal Flow 2</h2>
      <p className="mt-2 text-sm text-slate-700">
        De Flow 2 is een apart model voor huishoudens die vaak dweilen en de dweil tijdens het rijden willen spoelen.
        Meet de ruimte voor het station en controleer welke aansluitingen bij de gekozen uitvoering horen.
      </p>
      <BrandOfferLink model="Narwal Flow 2" lang="nl" slot="brand_offer" />
    </aside>
  )
}
