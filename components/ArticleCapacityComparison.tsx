import type { Lang } from '@/lib/i18n'

const COPY = {
  fr: ['Capacité des modèles recommandés', 'Modèle', 'Capacité'],
  en: ['Capacity of the recommended models', 'Model', 'Capacity'],
  it: ['Capacità dei modelli consigliati', 'Modello', 'Capacità'],
  de: ['Fassungsvermögen der empfohlenen Modelle', 'Modell', 'Fassungsvermögen'],
  us: ['Capacity of the recommended models', 'Model', 'Capacity'],
  ca: ['Capacity of the recommended models', 'Model', 'Capacity'],
} satisfies Partial<Record<Lang, readonly string[]>>

export default function ArticleCapacityComparison({ lang, products }: {
  lang: Lang
  products: readonly { title: string; capacity: string }[]
}) {
  const labels = COPY[lang as keyof typeof COPY]
  if (!labels || products.length < 2) return null
  const [caption, model, capacity] = labels
  return (
    <table className="my-6 w-full border-collapse text-sm text-slate-900">
      <caption className="mb-2 text-left text-base font-semibold">{caption}</caption>
      <thead>
        <tr className="bg-brand-50">
          <th scope="col" className="p-3 text-left">{model}</th>
          <th scope="col" className="p-3 text-left">{capacity}</th>
        </tr>
      </thead>
      <tbody>
        {products.map((product) => (
          <tr key={product.title} className="border-b border-slate-200">
            <th scope="row" className="p-3 text-left font-semibold">{product.title}</th>
            <td className="p-3">{product.capacity}</td>
          </tr>
        ))}
      </tbody>
    </table>
  )
}
