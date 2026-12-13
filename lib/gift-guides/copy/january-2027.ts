import type { GiftGuide, GiftGuideCard } from '../types'
import { JANUARY_DEALS_LOCALES, type Lang } from '@/lib/i18n'

export const JANUARY_FIRST_PUBLICATION = '2026-12-26'
const COMMON_ENGLISH_CARDS: readonly GiftGuideCard[] = [
  { category: 'airfryers', name: 'Air fryers', line: 'Compare the space under the basket and the clearance required on the worktop.' },
  { category: 'eclairage-connecte', name: 'Smart lighting', line: 'Check the bulb fitting, useful brightness and whether your existing hub is compatible.' },
  { category: 'cameras-exterieur', name: 'Outdoor cameras', line: 'Compare recording costs and Wi-Fi reach at the planned installation point.' },
]

export const JANUARY_GUIDES = {
  fr: {
    slug: 'soldes-hiver', lang: 'fr', eventDateISO: '2027-01-06', label: 'Soldes d’hiver 2027',
    metaTitle: 'Soldes d’hiver 2027 : cuisine et maison',
    metaDescription: 'Préparez vos achats pour les soldes d’hiver 2027. Comparez les modèles, le prix de référence et le coût complet de chaque appareil.',
    h1: 'Préparer ses achats pour les soldes d’hiver 2027',
    intro: 'Les soldes nationales commencent le 6 janvier. Relevez la référence précise, le prix de référence et le coût complet. Un pack avec des accessoires différents ou une livraison payante se compare séparément.',
    categoriesTitle: 'Les comparatifs à consulter avant de choisir',
    cards: [
      { category: 'airfryers', name: 'Friteuses à air', line: 'Comparez la surface des paniers, les dégagements de la notice et le prix des paniers de rechange.' },
      { category: 'multicuiseurs', name: 'Multicuiseurs', line: 'Vérifiez la capacité utile, les accessoires inclus et la disponibilité des joints.' },
      { category: 'aspirateurs-balais', name: 'Aspirateurs balais', line: 'Comparez le poids à l’usage, l’autonomie avec brosse et le coût d’une batterie de rechange.' },
      { category: 'eclairage-connecte', name: 'Éclairage connecté', line: 'Incluez le prix de la passerelle ou du variateur si le système existant ne suffit pas.' },
      { category: 'cameras-exterieur', name: 'Caméras extérieures', line: 'Incluez le coût du stockage ou de l’abonnement et vérifiez la portée du Wi-Fi.' },
      { category: 'sonnettes-video', name: 'Sonnettes vidéo', line: 'Vérifiez la compatibilité avec le carillon, le mode d’alimentation et le coût de conservation des vidéos.' },
    ],
    faq: [
      { question: 'Quand commencent les soldes d’hiver 2027 ?', answer: 'Selon le calendrier de droit commun, les soldes commencent le mercredi 6 janvier 2027 à 8 h. Certains départements et collectivités ont un calendrier distinct.' },
      { question: 'Quel prix de référence vérifier ?', answer: 'Pour une réduction, comparez le montant au prix le plus bas pratiqué par ce commerçant dans les 30 jours précédant l’offre, puis ajoutez les frais de livraison.' },
    ],
  },
  en: {
    slug: 'january-deals', lang: 'en', eventDateISO: '2027-01-01', label: 'January 2027 deals',
    metaTitle: 'January 2027 deals: kitchen and home',
    metaDescription: 'Prepare for UK January deals on air fryers, vacuum cleaners and smart home devices. Check the exact model, total price and returns.',
    h1: 'What to check in the UK January deals',
    intro: 'Set a maximum delivered price for an exact model. Check the UK plug, the seller and return conditions before comparing offers.',
    categoriesTitle: 'Compare products before choosing a deal',
    cards: [...COMMON_ENGLISH_CARDS, { category: 'aspirateurs-balais', name: 'Cordless vacuums', line: 'Compare runtime with the motorised head and whether the battery can be replaced.' }],
    faq: [
      { question: 'How do I compare two January deals?', answer: 'Match the model number and in-box accessories. Compare the total delivered price and the seller’s terms for returning the item.' },
    ],
  },
  us: {
    slug: 'january-deals', lang: 'us', eventDateISO: '2027-01-01', label: 'January 2027 buying guide',
    metaTitle: 'January 2027 deals for US homes',
    metaDescription: 'Plan January purchases for a US home. Compare air fryers, floor cleaners and smart devices by total cost and compatibility.',
    h1: 'What to check in the US January deals',
    intro: 'Compare US-market model numbers and allow for sales tax and shipping. A different bundle, voltage or seller needs a separate comparison.',
    categoriesTitle: 'Compare products before choosing a deal',
    cards: COMMON_ENGLISH_CARDS,
    faq: [
      { question: 'What should I check before ordering?', answer: 'Verify the exact US model and warranty, then confirm the current price, seller and delivery cost on the order page.' },
    ],
  },
  it: {
    slug: 'january-deals', lang: 'it', eventDateISO: '2027-01-01', label: 'Offerte di gennaio',
    metaTitle: 'Offerte di gennaio 2027 per la casa',
    metaDescription: 'Confronta modelli e costi effettivi prima di acquistare per la cucina e la casa nelle offerte di gennaio.',
    h1: 'Come valutare le offerte di gennaio per la casa',
    intro: 'Controlla il codice esatto e confronta il totale con la consegna. Per un apparecchio da cucina, verifica anche il costo degli accessori di ricambio.',
    categoriesTitle: 'Confronti prima di acquistare',
    cards: [
      { category: 'airfryers', name: 'Friggitrici ad aria', line: 'Misura il piano e controlla lo spazio richiesto dalla scheda di installazione durante l’uso.' },
      { category: 'multicuiseurs', name: 'Multicooker', line: 'Verifica la capacità utile, il coperchio incluso e la disponibilità delle guarnizioni di ricambio.' },
      { category: 'aspirateurs-balais', name: 'Aspirapolvere senza filo', line: 'Confronta l’autonomia con la spazzola motorizzata e il costo della batteria.' },
    ],
    faq: [{ question: 'Quando iniziano i saldi?', answer: 'Il calendario varia per regione. Consulta quello della tua Regione prima di fare affidamento su una data.' }],
  },
  de: {
    slug: 'january-deals', lang: 'de', eventDateISO: '2027-01-01', label: 'Januar-Angebote',
    metaTitle: 'Januar-Angebote 2027 für Küche und Haushalt',
    metaDescription: 'Januar-Angebote prüfen: Modellnummer, Lieferkosten, Folgekosten und passende Ausstattung für deinen Haushalt.',
    h1: 'Januar-Angebote für Küche und Haushalt vergleichen',
    intro: 'Vergleiche nur dieselbe Modellnummer und denselben Lieferumfang. Eine Akkuvariante ohne Ladegerät kann trotz Rabatt teurer werden.',
    categoriesTitle: 'Worauf es bei der Auswahl ankommt',
    cards: [
      { category: 'airfryers', name: 'Heißluftfritteusen', line: 'Vergleiche die nutzbare Korbfläche, den Platz auf der Arbeitsplatte und die Kosten für Ersatzteile.' },
      { category: 'eclairage-connecte', name: 'Smarte Beleuchtung', line: 'Prüfe Fassung, Helligkeit und ob für die gewünschten Funktionen eine Bridge nötig ist.' },
      { category: 'aspirateurs-balais', name: 'Akku-Staubsauger', line: 'Vergleiche die Laufzeit mit Bodendüse und prüfe, ob es Ersatzakkus gibt.' },
    ],
    faq: [{ question: 'Woran erkenne ich vergleichbare Angebote?', answer: 'Prüfe Modellnummer, Zubehör, Versand und Rückgabebedingungen beim jeweiligen Händler.' }],
  },
  es: {
    slug: 'january-deals', lang: 'es', eventDateISO: '2027-01-01', label: 'Ofertas de enero',
    metaTitle: 'Ofertas de enero de 2027 para el hogar',
    metaDescription: 'Compara el modelo, la entrega y los gastos de uso de los aparatos para casa antes de comprar en enero.',
    h1: 'Cómo elegir entre las ofertas de enero para casa',
    intro: 'Compara la referencia y el contenido de la caja. Si necesitas un repuesto o una suscripción, incorpora su coste antes de decidir.',
    categoriesTitle: 'Guías para comparar antes de comprar',
    cards: [
      { category: 'airfryers', name: 'Freidoras de aire', line: 'Comprueba la superficie útil de la cesta y el espacio necesario alrededor del aparato.' },
      { category: 'cameras-exterieur', name: 'Cámaras de exterior', line: 'Comprueba el alcance del wifi y el coste de guardar las grabaciones.' },
    ],
    faq: [{ question: '¿Qué precio debo comparar?', answer: 'Compara el precio final con envío para la misma referencia, el mismo vendedor y los mismos accesorios.' }],
  },
  nl: {
    slug: 'january-deals', lang: 'nl', eventDateISO: '2027-01-01', label: 'Januari-aanbiedingen',
    metaTitle: 'Januari-aanbiedingen 2027 voor thuis',
    metaDescription: 'Vergelijk model, accessoires en bezorgkosten voordat je een aanbod voor je keuken of huishouden kiest.',
    h1: 'Januari-aanbiedingen voor thuis vergelijken',
    intro: 'Een actieprijs zegt weinig als een accessoire ontbreekt. Controleer het modelnummer, de inhoud van de doos en de kosten van levering.',
    categoriesTitle: 'Keuzehulpen per productgroep',
    cards: [
      { category: 'airfryers', name: 'Airfryers', line: 'Vergelijk de ruimte in de mand en meet eerst het werkblad.' },
      { category: 'eclairage-connecte', name: 'Slimme verlichting', line: 'Controleer de fitting en of je een losse bridge nodig hebt.' },
    ],
    faq: [{ question: 'Hoe vergelijk ik twee verschillende winkels?', answer: 'Reken met dezelfde uitvoering en tel bezorging en eventuele retourkosten mee.' }],
  },
  pl: {
    slug: 'january-deals', lang: 'pl', eventDateISO: '2027-01-01', label: 'Styczniowe okazje',
    metaTitle: 'Styczniowe okazje 2027 do domu',
    metaDescription: 'Porównaj numer modelu, wyposażenie i koszt dostawy sprzętu do kuchni i domu przed zakupem w styczniu.',
    h1: 'Jak porównywać styczniowe okazje do domu',
    intro: 'Sprawdź numer modelu i wyposażenie w pudełku. Do ceny dolicz dostawę i materiały eksploatacyjne, których zabraknie w zestawie.',
    categoriesTitle: 'Poradniki przed zakupem',
    cards: [
      { category: 'airfryers', name: 'Frytkownice beztłuszczowe', line: 'Sprawdź powierzchnię kosza i wymagane odstępy na blacie.' },
      { category: 'aspirateurs-balais', name: 'Odkurzacze bezprzewodowe', line: 'Porównaj czas pracy z elektroszczotką oraz dostępność akumulatora.' },
    ],
    faq: [{ question: 'Co sprawdzić przed złożeniem zamówienia?', answer: 'Porównaj całkowitą cenę tej samej wersji i warunki zwrotu u sprzedawcy.' }],
  },
  sv: {
    slug: 'january-deals', lang: 'sv', eventDateISO: '2027-01-01', label: 'Mellandagsrea',
    metaTitle: 'Mellandagsrea och januariköp för hemmet',
    metaDescription: 'Jämför modell, tillbehör och frakt innan du väljer köks- och hemprodukter på mellandagsrean eller i januari.',
    h1: 'Så jämför du mellandagsrean och januarierbjudanden',
    intro: 'Kontrollera hela modellnumret och vad som följer med. Lägg till frakt och nödvändiga reservdelar innan du bedömer priset.',
    categoriesTitle: 'Guider inför köpet',
    cards: [
      { category: 'eclairage-connecte', name: 'Smart belysning', line: 'Kontrollera sockeln och om lampan kräver en separat brygga.' },
      { category: 'aspirateurs-balais', name: 'Sladdlösa dammsugare', line: 'Jämför drifttid med motoriserat munstycke och priset på ett extra batteri.' },
    ],
    faq: [{ question: 'Vilket pris ska jag jämföra?', answer: 'Jämför slutpriset med frakt för samma modell, paket och försäljningsvillkor.' }],
  },
} as const satisfies Partial<Record<Lang, GiftGuide>>

export function getJanuaryDealsGuide(lang: string): GiftGuide | undefined {
  return JANUARY_DEALS_LOCALES.find((locale) => locale === lang)
    ? JANUARY_GUIDES[lang as (typeof JANUARY_DEALS_LOCALES)[number]]
    : undefined
}
