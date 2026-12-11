import type { Lang } from '@/lib/i18n'

const COPY = {
  fr: ['Capacité des modèles recommandés', 'Modèle', 'Capacité'],
  en: ['Capacity of the recommended models', 'Model', 'Capacity'],
  it: ['Capacità dei modelli consigliati', 'Modello', 'Capacità'],
  de: ['Fassungsvermögen der empfohlenen Modelle', 'Modell', 'Fassungsvermögen'],
  es: ['Capacidad de los modelos recomendados', 'Modelo', 'Capacidad'],
  nl: ['Inhoud van de aanbevolen modellen', 'Model', 'Inhoud'],
  sv: ['De rekommenderade modellernas volym', 'Modell', 'Volym'],
  us: ['Capacity of the recommended models', 'Model', 'Capacity'],
  ca: ['Capacity of the recommended models', 'Model', 'Capacity'],
} satisfies Partial<Record<Lang, readonly string[]>>

const COMPARISON_COPY = {
  fr: ['Comparer les choix', 'Modèle', 'Pour quel besoin'],
  en: ['Compare the picks', 'Model', 'Best for'],
  it: ['Confronto rapido', 'Modello', 'Per quale esigenza'],
  de: ['Empfehlungen im Vergleich', 'Modell', 'Geeignet für'],
  es: ['Comparación rápida', 'Modelo', 'Para qué uso'],
  nl: ['Vergelijk de keuzes', 'Model', 'Geschikt voor'],
  sv: ['Jämför alternativen', 'Modell', 'Passar för'],
  us: ['Compare the picks', 'Model', 'Best for'],
  ca: ['Compare the picks', 'Model', 'Best for'],
} satisfies Partial<Record<Lang, readonly string[]>>

export default function ArticleCapacityComparison({ lang, products, picks }: {
  lang: Lang
  products: readonly { title: string; capacity: string }[]
  picks: readonly { model: string; role?: string; why?: string }[]
}) {
  const showCapacities = products.length >= 2
  const copy = showCapacities ? COPY : COMPARISON_COPY
  const labels = copy[lang as keyof typeof copy]
  const rows = showCapacities ? products.map(({ title, capacity }) => ({ title, detail: capacity }))
    : picks.flatMap(({ model, role, why }) => role || why ? [{ title: model, detail: role || why }] : [])
  if (!labels || !rows.length) return null
  const [caption, model, detail] = labels
  return (
    <table data-priority-comparison className="my-6 w-full table-fixed border-collapse break-words text-sm text-slate-900">
      <caption className="mb-2 text-left text-base font-semibold">{caption}</caption>
      <thead>
        <tr className="bg-brand-50">
          <th scope="col" className="p-3 text-left">{model}</th>
          <th scope="col" className="p-3 text-left">{detail}</th>
        </tr>
      </thead>
      <tbody>
        {rows.map((product) => (
          <tr key={product.title} className="border-b border-slate-200">
            <th scope="row" className="p-3 text-left font-semibold">{product.title}</th>
            <td className="p-3">{product.detail}</td>
          </tr>
        ))}
      </tbody>
    </table>
  )
}
