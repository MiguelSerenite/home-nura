const checks: Readonly<Record<string, readonly [string, string][]>> = {
  'aspirateurs-robots': [
    ['Teppiche und Schwellen', 'Miss die höchste Türschwelle und prüfe, ob die Wischpads auf einem dicken Teppich genügend Abstand halten.'],
    ['Platz für die Station', 'Miss die Stellfläche bei geöffneten Wassertanks. Prüfe, wie Filter, Beutel und Bürsten entnommen werden.'],
  ],
  'purificateurs-air': [
    ['Luftdurchsatz zur Raumgröße', 'Vergleiche den CADR bei derselben Einheit. Für ein Schlafzimmer zählt auch die Lautstärke auf der Stufe, die du nachts nutzt.'],
    ['Ersatzfilter', 'Prüfe die genaue Filterreferenz und die Verfügbarkeit. Varianten mit ähnlichem Namen können unterschiedliche Filter benötigen.'],
  ],
  airfryers: [
    ['Eine oder zwei Kammern', 'Ein großer Korb ist praktisch für gleichartige Portionen. Zwei getrennte Körbe helfen, wenn Beilage und Hauptgericht unterschiedliche Temperaturen benötigen.'],
    ['Tiefe mit ausgezogenem Korb', 'Miss die freie Fläche vor dem Gerät. Halte die Abstände aus der Anleitung über und seitlich neben dem Gerät ein.'],
  ],
  cafetieres: [
    ['Milchsystem', 'Eine Dampfdüse lässt sich direkt abwischen. Bei einem automatischen Milchsystem prüfe, welche Teile du täglich spülen musst.'],
    ['Gehäuse und Wartung', 'Prüfe die Zugänglichkeit von Wassertank und Tresterbehälter sowie die genaue Referenz für Wasserfilter und Entkalker.'],
  ],
  'aspirateurs-balais': [
    ['Laufzeit mit Motorbürste', 'Vergleiche die Laufzeit mit der tatsächlich verwendeten Bürste. Angaben im Eco-Modus ohne laufende Bürste helfen bei Teppichen wenig.'],
    ['Akku und Bodendüse', 'Prüfe, welche Düse zur Variante gehört und ob Akku und Filter einzeln erhältlich sind.'],
  ],
  'aspirateurs-laveurs': [
    ['Roboter oder handgeführtes Gerät', 'Ein Roboter übernimmt regelmäßige Fahrten. Ein handgeführter Nassreiniger ist sinnvoll, wenn du kleine Stellen gezielt reinigen willst.'],
    ['Reinigung nach dem Wischen', 'Vergleiche, wie Schmutzwasserbehälter, Walze und Filter gereinigt und getrocknet werden.'],
  ],
}

export default function GermanPurchaseChecks({ category }: { category: string }) {
  const criteria = checks[category]
  if (!criteria) return null
  return (
    <section aria-labelledby="german-purchase-checks" className="mx-auto max-w-6xl px-4 pb-10 md:px-6">
      <h2 id="german-purchase-checks" className="mb-4 text-xl font-bold text-slate-950">Vor dem Kauf vergleichen</h2>
      <dl className="grid gap-3 sm:grid-cols-2">
        {criteria.map(([criterion, advice]) => (
          <div key={criterion} className="rounded-xl border border-slate-200 p-4">
            <dt className="font-semibold text-slate-950">{criterion}</dt>
            <dd className="mt-1 text-sm text-slate-700">{advice}</dd>
          </div>
        ))}
      </dl>
    </section>
  )
}
