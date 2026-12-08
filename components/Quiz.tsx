'use client'

import RegionalAmazonLink from '@/components/RegionalAmazonLink'
import { useMemo, useState } from 'react'
import type { ClickPlacement } from '@/lib/affiliate-click'
import { trackAffiliateClick, trackEvent, EVENTS } from '@/lib/analytics'
import type { ProductVisualData } from '@/lib/product-visual'
import AmazonDisclosure from './AmazonDisclosure'
import ProductVisual from './ProductVisual'

/** The product the quiz recommends. */
const PLACEMENT: ClickPlacement = 'quiz'

interface QuizProduct {
  asin: string
  title: string
  /** Budget matching and click analytics only, never rendered. */
  priceNumeric: number
  visual: ProductVisualData
  url: string
  nuraScore: number
  capacity: string
  bestFor: string
}

interface QuizProps {
  products: QuizProduct[]
  currentLang: string
}

type HouseholdSize = 'solo' | 'couple' | 'family' | 'large'
type Budget = 'low' | 'mid' | 'high'
type Priority = 'capacity' | 'value' | 'premium' | 'compact'

interface Answers {
  household: HouseholdSize | null
  budget: Budget | null
  priority: Priority | null
}

interface CompleteAnswers {
  household: HouseholdSize
  budget: Budget
  priority: Priority
}

interface QuestionOption<T> {
  value: T
  label: string
  desc?: string
  icon: string
}

interface QuizLabels {
  kicker: string
  title: string
  subtitle: string
  progress: string
  back: string
  restart: string
  recommend: string
  ourPick: string
  whyTitle: string
  seePrice: string
  questions: {
    household: { title: string; options: QuestionOption<HouseholdSize>[] }
    budget: { title: string; options: QuestionOption<Budget>[] }
    priority: { title: string; options: QuestionOption<Priority>[] }
  }
}

const L: Record<string, QuizLabels> = {
  fr: {
    kicker: 'Quiz personnalisé',
    title: 'Quel airfryer est fait pour vous ?',
    subtitle: '3 questions — recommandation en 30 secondes',
    progress: 'Question',
    back: 'Retour',
    restart: 'Recommencer',
    recommend: 'Notre recommandation',
    ourPick: 'Le choix Nura',
    whyTitle: 'Pourquoi ce modèle',
    seePrice: 'Voir le prix sur Amazon',
    questions: {
      household: {
        title: 'Vous cuisinez pour combien de personnes ?',
        options: [
          { value: 'solo', label: 'Solo', desc: '1 personne', icon: '👤' },
          { value: 'couple', label: 'Couple', desc: '2 personnes', icon: '👥' },
          { value: 'family', label: 'Famille', desc: '3 à 4 personnes', icon: '👨‍👩‍👧' },
          { value: 'large', label: 'Grande famille', desc: '5 personnes et +', icon: '👨‍👩‍👧‍👦' },
        ],
      },
      budget: {
        title: 'Quel est votre budget ?',
        options: [
          { value: 'low', label: 'Économique', desc: 'Moins de 120€', icon: '💶' },
          { value: 'mid', label: 'Milieu de gamme', desc: '120 à 200€', icon: '💰' },
          { value: 'high', label: 'Premium', desc: 'Plus de 200€', icon: '💎' },
        ],
      },
      priority: {
        title: 'Qu\'est-ce qui compte le plus pour vous ?',
        options: [
          { value: 'capacity', label: 'Capacité', desc: 'Cuire beaucoup à la fois', icon: '🍟' },
          { value: 'value', label: 'Rapport qualité-prix', desc: 'Le meilleur pour le budget', icon: '⚖️' },
          { value: 'premium', label: 'Haut de gamme', desc: 'Le meilleur sans compromis', icon: '⭐' },
          { value: 'compact', label: 'Compact', desc: 'Pour petite cuisine', icon: '📏' },
        ],
      },
    },
  },
  en: {
    kicker: 'Personalised quiz',
    title: 'Which air fryer is right for you?',
    subtitle: '3 questions, a recommendation in 30 seconds',
    progress: 'Question',
    back: 'Back',
    restart: 'Start again',
    recommend: 'Our recommendation',
    ourPick: 'The Nura pick',
    whyTitle: 'Why this model',
    seePrice: 'Check price on Amazon',
    questions: {
      household: {
        title: 'How many people do you cook for?',
        options: [
          { value: 'solo', label: 'Solo', desc: '1 person', icon: '👤' },
          { value: 'couple', label: 'Couple', desc: '2 people', icon: '👥' },
          { value: 'family', label: 'Family', desc: '3 to 4 people', icon: '👨‍👩‍👧' },
          { value: 'large', label: 'Large family', desc: '5+ people', icon: '👨‍👩‍👧‍👦' },
        ],
      },
      budget: {
        title: "What's your budget?",
        options: [
          { value: 'low', label: 'Budget', desc: 'Entry-level models', icon: '💶' },
          { value: 'mid', label: 'Mid-range', desc: 'The best balance of price and features', icon: '💰' },
          { value: 'high', label: 'Premium', desc: 'Top-end models', icon: '💎' },
        ],
      },
      priority: {
        title: 'What matters most to you?',
        options: [
          { value: 'capacity', label: 'Capacity', desc: 'Cook a lot at once', icon: '🍟' },
          { value: 'value', label: 'Value for money', desc: 'The most for your money', icon: '⚖️' },
          { value: 'premium', label: 'Top of the range', desc: 'The best, with no compromises', icon: '⭐' },
          { value: 'compact', label: 'Compact', desc: 'For a small kitchen', icon: '📏' },
        ],
      },
    },
  },
  de: {
    kicker: 'Persönliches Quiz',
    title: 'Welcher Airfryer passt zu Ihnen?',
    subtitle: '3 Fragen – Empfehlung in 30 Sekunden',
    progress: 'Frage',
    back: 'Zurück',
    restart: 'Neu starten',
    recommend: 'Unsere Empfehlung',
    ourPick: 'Nura-Tipp',
    whyTitle: 'Warum dieses Modell',
    seePrice: 'Preis bei Amazon prüfen',
    questions: {
      household: {
        title: 'Für wie viele Personen kochen Sie?',
        options: [
          { value: 'solo', label: 'Allein', desc: '1 Person', icon: '👤' },
          { value: 'couple', label: 'Zu zweit', desc: '2 Personen', icon: '👥' },
          { value: 'family', label: 'Familie', desc: '3 bis 4 Personen', icon: '👨‍👩‍👧' },
          { value: 'large', label: 'Große Familie', desc: 'Ab 5 Personen', icon: '👨‍👩‍👧‍👦' },
        ],
      },
      budget: {
        title: 'Wie hoch ist Ihr Budget?',
        options: [
          { value: 'low', label: 'Günstig', desc: 'Unter 120 €', icon: '💶' },
          { value: 'mid', label: 'Mittelklasse', desc: '120 bis 200 €', icon: '💰' },
          { value: 'high', label: 'Premium', desc: 'Über 200 €', icon: '💎' },
        ],
      },
      priority: {
        title: 'Was ist Ihnen am wichtigsten?',
        options: [
          { value: 'capacity', label: 'Fassungsvermögen', desc: 'Viel auf einmal zubereiten', icon: '🍟' },
          { value: 'value', label: 'Preis-Leistung', desc: 'Viel Leistung fürs Budget', icon: '⚖️' },
          { value: 'premium', label: 'Oberklasse', desc: 'Das Beste, ohne Kompromisse', icon: '⭐' },
          { value: 'compact', label: 'Kompakt', desc: 'Für kleine Küchen', icon: '📏' },
        ],
      },
    },
  },
  es: {
    kicker: 'Asistente personalizado',
    title: '¿Qué freidora de aire es para ti?',
    subtitle: '3 preguntas y tu recomendación en 30 segundos',
    progress: 'Pregunta',
    back: 'Atrás',
    restart: 'Empezar de nuevo',
    recommend: 'Nuestra recomendación',
    ourPick: 'La elección de Nura',
    whyTitle: 'Por qué este modelo',
    seePrice: 'Ver precio en Amazon',
    questions: {
      household: {
        title: '¿Para cuántas personas cocinas?',
        options: [
          { value: 'solo', label: 'Solo', desc: '1 persona', icon: '👤' },
          { value: 'couple', label: 'Pareja', desc: '2 personas', icon: '👥' },
          { value: 'family', label: 'Familia', desc: 'De 3 a 4 personas', icon: '👨‍👩‍👧' },
          { value: 'large', label: 'Familia numerosa', desc: '5 personas o más', icon: '👨‍👩‍👧‍👦' },
        ],
      },
      budget: {
        title: '¿Cuál es tu presupuesto?',
        options: [
          { value: 'low', label: 'Económico', desc: 'Menos de 120 €', icon: '💶' },
          { value: 'mid', label: 'Gama media', desc: 'De 120 a 200 €', icon: '💰' },
          { value: 'high', label: 'Gama alta', desc: 'Más de 200 €', icon: '💎' },
        ],
      },
      priority: {
        title: '¿Qué es lo que más te importa?',
        options: [
          { value: 'capacity', label: 'Capacidad', desc: 'Cocinar mucho de una vez', icon: '🍟' },
          { value: 'value', label: 'Relación calidad-precio', desc: 'Lo mejor para tu presupuesto', icon: '⚖️' },
          { value: 'premium', label: 'Gama alta', desc: 'Lo mejor, sin concesiones', icon: '⭐' },
          { value: 'compact', label: 'Compacta', desc: 'Para cocinas pequeñas', icon: '📏' },
        ],
      },
    },
  },
  it: {
    kicker: 'Quiz personalizzato',
    title: 'Quale friggitrice ad aria fa per te?',
    subtitle: '3 domande — il consiglio in 30 secondi',
    progress: 'Domanda',
    back: 'Indietro',
    restart: 'Ricomincia',
    recommend: 'Il nostro consiglio',
    ourPick: 'La nostra scelta',
    whyTitle: 'Perché questo modello',
    seePrice: 'Vedi il prezzo su Amazon',
    questions: {
      household: {
        title: 'Per quante persone cucini?',
        options: [
          { value: 'solo', label: 'Single', desc: '1 persona', icon: '👤' },
          { value: 'couple', label: 'Coppia', desc: '2 persone', icon: '👥' },
          { value: 'family', label: 'Famiglia', desc: 'Da 3 a 4 persone', icon: '👨‍👩‍👧' },
          { value: 'large', label: 'Famiglia numerosa', desc: '5 o più persone', icon: '👨‍👩‍👧‍👦' },
        ],
      },
      budget: {
        title: 'Qual è il tuo budget?',
        options: [
          { value: 'low', label: 'Economico', desc: 'Meno di 120 €', icon: '💶' },
          { value: 'mid', label: 'Fascia media', desc: 'Da 120 a 200 €', icon: '💰' },
          { value: 'high', label: 'Premium', desc: 'Oltre 200 €', icon: '💎' },
        ],
      },
      priority: {
        title: 'Cosa conta di più per te?',
        options: [
          { value: 'capacity', label: 'Capacità', desc: 'Cuocere tanto in una volta sola', icon: '🍟' },
          { value: 'value', label: 'Rapporto qualità-prezzo', desc: 'Il massimo per quello che spendi', icon: '⚖️' },
          { value: 'premium', label: 'Top di gamma', desc: 'Il meglio senza compromessi', icon: '⭐' },
          { value: 'compact', label: 'Compatta', desc: 'Per cucine piccole', icon: '📏' },
        ],
      },
    },
  },
  nl: {
    kicker: 'Quiz op maat',
    title: 'Welke airfryer past bij jou?',
    subtitle: '3 vragen, advies binnen 30 seconden',
    progress: 'Vraag',
    back: 'Terug',
    restart: 'Opnieuw',
    recommend: 'Onze aanbeveling',
    ourPick: 'De Nura-keuze',
    whyTitle: 'Waarom dit model',
    seePrice: 'Bekijk de prijs op Amazon',
    questions: {
      household: {
        title: 'Voor hoeveel personen kook je?',
        options: [
          { value: 'solo', label: 'Alleen', desc: '1 persoon', icon: '👤' },
          { value: 'couple', label: 'Met z’n tweeën', desc: '2 personen', icon: '👥' },
          { value: 'family', label: 'Gezin', desc: '3 tot 4 personen', icon: '👨‍👩‍👧' },
          { value: 'large', label: 'Groot gezin', desc: '5 personen of meer', icon: '👨‍👩‍👧‍👦' },
        ],
      },
      budget: {
        title: 'Wat is je budget?',
        options: [
          { value: 'low', label: 'Voordelig', desc: 'Onder € 120', icon: '💶' },
          { value: 'mid', label: 'Middensegment', desc: '€ 120 tot € 200', icon: '💰' },
          { value: 'high', label: 'Premium', desc: 'Meer dan € 200', icon: '💎' },
        ],
      },
      priority: {
        title: 'Wat vind je het belangrijkst?',
        options: [
          { value: 'capacity', label: 'Inhoud', desc: 'Veel tegelijk bereiden', icon: '🍟' },
          { value: 'value', label: 'Prijs-kwaliteitverhouding', desc: 'Het meeste voor je geld', icon: '⚖️' },
          { value: 'premium', label: 'Topklasse', desc: 'Het beste, zonder compromissen', icon: '⭐' },
          { value: 'compact', label: 'Compact', desc: 'Voor een kleine keuken', icon: '📏' },
        ],
      },
    },
  },
  pl: {
    kicker: 'Quiz dopasowany do Ciebie',
    title: 'Która frytkownica beztłuszczowa jest dla Ciebie?',
    subtitle: '3 pytania — rekomendacja w 30 sekund',
    progress: 'Pytanie',
    back: 'Wstecz',
    restart: 'Zacznij od nowa',
    recommend: 'Nasza rekomendacja',
    ourPick: 'Wybór Nura',
    whyTitle: 'Dlaczego ten model',
    seePrice: 'Sprawdź cenę na Amazon',
    questions: {
      household: {
        title: 'Dla ilu osób gotujesz?',
        options: [
          {
            value: 'solo',
            label: 'Solo',
            desc: '1 osoba',
            icon: '👤',
          },
          {
            value: 'couple',
            label: 'Para',
            desc: '2 osoby',
            icon: '👥',
          },
          {
            value: 'family',
            label: 'Rodzina',
            desc: '3–4 osoby',
            icon: '👨‍👩‍👧',
          },
          {
            value: 'large',
            label: 'Duża rodzina',
            desc: '5+ osób',
            icon: '👨‍👩‍👧‍👦',
          },
        ],
      },
      budget: {
        title: 'Jaki masz budżet?',
        options: [
          {
            value: 'low',
            label: 'Budżetowy',
            desc: 'Poniżej 500 zł',
            icon: '💶',
          },
          {
            value: 'mid',
            label: 'Ze średniej półki',
            desc: '500–850 zł',
            icon: '💰',
          },
          {
            value: 'high',
            label: 'Premium',
            desc: 'Ponad 850 zł',
            icon: '💎',
          },
        ],
      },
      priority: {
        title: 'Co jest dla Ciebie najważniejsze?',
        options: [
          {
            value: 'capacity',
            label: 'Pojemność',
            desc: 'Duże porcje naraz',
            icon: '🍟',
          },
          {
            value: 'value',
            label: 'Stosunek jakości do ceny',
            desc: 'Najwięcej za rozsądną cenę',
            icon: '⚖️',
          },
          {
            value: 'premium',
            label: 'Najwyższa półka',
            desc: 'Najlepszy sprzęt bez kompromisów',
            icon: '⭐',
          },
          {
            value: 'compact',
            label: 'Małe wymiary',
            desc: 'Do małej kuchni',
            icon: '📏',
          },
        ],
      },
    },
  },
  sv: {
    kicker: 'Personligt quiz',
    title: 'Vilken airfryer passar dig?',
    subtitle: '3 frågor – en rekommendation på 30 sekunder',
    progress: 'Fråga',
    back: 'Tillbaka',
    restart: 'Börja om',
    recommend: 'Vår rekommendation',
    ourPick: 'Nuras val',
    whyTitle: 'Därför den här modellen',
    seePrice: 'Se priset på Amazon',
    questions: {
      household: {
        title: 'Hur många personer lagar du mat till?',
        options: [
          {
            value: 'solo',
            label: 'Bara jag',
            desc: '1 person',
            icon: '👤',
          },
          {
            value: 'couple',
            label: 'Par',
            desc: '2 personer',
            icon: '👥',
          },
          {
            value: 'family',
            label: 'Familj',
            desc: '3–4 personer',
            icon: '👨‍👩‍👧',
          },
          {
            value: 'large',
            label: 'Storfamilj',
            desc: '5+ personer',
            icon: '👨‍👩‍👧‍👦',
          },
        ],
      },
      budget: {
        title: 'Vilken budget har du?',
        options: [
          {
            value: 'low',
            label: 'Budget',
            desc: 'Under 1 200 kr',
            icon: '🪙',
          },
          {
            value: 'mid',
            label: 'Mellanklass',
            desc: '1 200–2 000 kr',
            icon: '💰',
          },
          {
            value: 'high',
            label: 'Premium',
            desc: 'Över 2 000 kr',
            icon: '💎',
          },
        ],
      },
      priority: {
        title: 'Vad är viktigast för dig?',
        options: [
          {
            value: 'capacity',
            label: 'Volym',
            desc: 'Laga mycket på en gång',
            icon: '🍟',
          },
          {
            value: 'value',
            label: 'Prisvärdhet',
            desc: 'Mest för pengarna',
            icon: '⚖️',
          },
          {
            value: 'premium',
            label: 'Toppmodell',
            desc: 'Det bästa, utan kompromisser',
            icon: '⭐',
          },
          {
            value: 'compact',
            label: 'Kompakt',
            desc: 'För ett litet kök',
            icon: '📏',
          },
        ],
      },
    },
  },
  us: {
    kicker: 'Personalized quiz',
    title: 'Which air fryer is right for you?',
    subtitle: '3 questions — your recommendation in 30 seconds',
    progress: 'Question',
    back: 'Back',
    restart: 'Restart',
    recommend: 'Our recommendation',
    ourPick: 'Our pick',
    whyTitle: 'Why this model',
    seePrice: 'Check price on Amazon',
    questions: {
      household: {
        title: 'How many people do you cook for?',
        options: [
          {
            value: 'solo',
            label: 'Solo',
            desc: '1 person',
            icon: '👤',
          },
          {
            value: 'couple',
            label: 'Couple',
            desc: '2 people',
            icon: '👥',
          },
          {
            value: 'family',
            label: 'Family',
            desc: '3 to 4 people',
            icon: '👨‍👩‍👧',
          },
          {
            value: 'large',
            label: 'Large family',
            desc: '5+ people',
            icon: '👨‍👩‍👧‍👦',
          },
        ],
      },
      budget: {
        title: 'What\'s your budget?',
        options: [
          {
            value: 'low',
            label: 'Budget',
            desc: 'Under $150',
            icon: '💵',
          },
          {
            value: 'mid',
            label: 'Midrange',
            desc: '$150 to $250',
            icon: '💰',
          },
          {
            value: 'high',
            label: 'Premium',
            desc: 'Over $250',
            icon: '💎',
          },
        ],
      },
      priority: {
        title: 'What matters most to you?',
        options: [
          {
            value: 'capacity',
            label: 'Capacity',
            desc: 'Cook a lot at once',
            icon: '🍟',
          },
          {
            value: 'value',
            label: 'Best value',
            desc: 'The most bang for your buck',
            icon: '⚖️',
          },
          {
            value: 'premium',
            label: 'Top of the line',
            desc: 'The best, no compromises',
            icon: '⭐',
          },
          {
            value: 'compact',
            label: 'Compact',
            desc: 'For a small kitchen',
            icon: '📏',
          },
        ],
      },
    },
  },
  ca: {
    kicker: 'Personalized quiz',
    title: 'Which air fryer is right for you?',
    subtitle: '3 questions — recommendation in 30 seconds',
    progress: 'Question',
    back: 'Back',
    restart: 'Restart',
    recommend: 'Our recommendation',
    ourPick: 'The Nura pick',
    whyTitle: 'Why this model',
    seePrice: 'See price on Amazon',
    questions: {
      household: {
        title: 'How many people do you cook for?',
        options: [
          {
            value: 'solo',
            label: 'Solo',
            desc: '1 person',
            icon: '👤',
          },
          {
            value: 'couple',
            label: 'Couple',
            desc: '2 people',
            icon: '👥',
          },
          {
            value: 'family',
            label: 'Family',
            desc: '3 to 4 people',
            icon: '👨‍👩‍👧',
          },
          {
            value: 'large',
            label: 'Large family',
            desc: '5+ people',
            icon: '👨‍👩‍👧‍👦',
          },
        ],
      },
      budget: {
        title: 'What\'s your budget?',
        options: [
          {
            value: 'low',
            label: 'Budget',
            desc: 'Under $200',
            icon: '💵',
          },
          {
            value: 'mid',
            label: 'Mid-range',
            desc: '$200 to $300',
            icon: '💰',
          },
          {
            value: 'high',
            label: 'Premium',
            desc: 'Over $300',
            icon: '💎',
          },
        ],
      },
      priority: {
        title: 'What matters most to you?',
        options: [
          {
            value: 'capacity',
            label: 'Capacity',
            desc: 'Cook a lot at once',
            icon: '🍟',
          },
          {
            value: 'value',
            label: 'Value for money',
            desc: 'Best bang for the buck',
            icon: '⚖️',
          },
          {
            value: 'premium',
            label: 'Top of the line',
            desc: 'The best, no compromise',
            icon: '⭐',
          },
          {
            value: 'compact',
            label: 'Compact',
            desc: 'For a small kitchen',
            icon: '📏',
          },
        ],
      },
    },
  },
}

function parseCapacityLitres(cap: string): number {
  const m = cap.match(/([\d.]+)/)
  return m ? parseFloat(m[1]) : 0
}

function scoreProduct(p: QuizProduct, answers: CompleteAnswers): number {
  const capacity = parseCapacityLitres(p.capacity)
  let score = p.nuraScore * 10 // baseline

  // Household fit
  const householdTarget: Record<HouseholdSize, number> = {
    solo: 3.5,
    couple: 5,
    family: 7,
    large: 9,
  }
  const target = householdTarget[answers.household]
  const capGap = Math.abs(capacity - target)
  score -= capGap * 6 // the further from target, the worse

  // Budget fit (based on priceNumeric in local currency)
  const budgetRange: Record<Budget, [number, number]> = {
    low: [0, 120],
    mid: [120, 200],
    high: [200, 1000],
  }
  const [min, max] = budgetRange[answers.budget]
  if (p.priceNumeric < min) score -= (min - p.priceNumeric) * 0.3
  if (p.priceNumeric > max) score -= (p.priceNumeric - max) * 0.6

  // Priority bonus
  if (answers.priority === 'capacity') score += capacity * 3
  if (answers.priority === 'compact') score += Math.max(0, (5 - capacity) * 6)
  if (answers.priority === 'premium') score += p.nuraScore * 5
  if (answers.priority === 'value') {
    const valueRatio = p.nuraScore / Math.max(1, p.priceNumeric / 100)
    score += valueRatio * 10
  }

  return score
}

export default function Quiz({ products, currentLang }: QuizProps) {
  const t = L[currentLang] ?? L.en
  const [step, setStep] = useState(0)
  const [answers, setAnswers] = useState<Answers>({
    household: null,
    budget: null,
    priority: null,
  })
  // Track whether we've fired the quiz_start event yet so users flipping back
  // and forth between questions don't spam analytics with duplicate starts.
  const [started, setStarted] = useState(false)
  const [completed, setCompleted] = useState(false)

  const totalSteps = 3

  const recommendation = useMemo(() => {
    if (!answers.household || !answers.budget || !answers.priority) return null
    const complete: CompleteAnswers = {
      household: answers.household,
      budget: answers.budget,
      priority: answers.priority,
    }
    const ranked = [...products]
      .map((p) => ({ p, score: scoreProduct(p, complete) }))
      .sort((a, b) => b.score - a.score)
    return ranked[0]?.p ?? null
  }, [answers, products])

  const handlePick = <K extends keyof Answers>(key: K, value: NonNullable<Answers[K]>) => {
    if (!started) {
      trackEvent(EVENTS.QUIZ_START, { lang: currentLang })
      setStarted(true)
    }
    setAnswers((a) => {
      const next = { ...a, [key]: value }
      // Fire QUIZ_COMPLETE exactly once when all three answers are in — do it
      // here rather than in a useEffect so the event fires in the same tick
      // as the click, keeping it inside the user-gesture for analytics beacons.
      if (!completed && next.household && next.budget && next.priority) {
        const complete: CompleteAnswers = {
          household: next.household,
          budget: next.budget,
          priority: next.priority,
        }
        const ranked = [...products]
          .map((p) => ({ p, score: scoreProduct(p, complete) }))
          .sort((a, b) => b.score - a.score)
        const winner = ranked[0]?.p
        trackEvent(EVENTS.QUIZ_COMPLETE, {
          lang: currentLang,
          household: next.household,
          budget: next.budget,
          priority: next.priority,
          recommended_asin: winner?.asin,
        })
        setCompleted(true)
      }
      return next
    })
    setStep((s) => Math.min(s + 1, totalSteps))
  }

  const restart = () => {
    setStep(0)
    setAnswers({ household: null, budget: null, priority: null })
    setStarted(false)
    setCompleted(false)
  }

  const goBack = () => setStep((s) => Math.max(0, s - 1))

  const progressPct = step === totalSteps ? 100 : (step / totalSteps) * 100

  return (
    <div className="max-w-3xl mx-auto">
      <div className="rounded-3xl border border-slate-200 bg-white shadow-sm overflow-hidden">
        {/* Progress bar */}
        <div className="h-1.5 bg-slate-100">
          <div
            className="h-full bg-brand-600 transition-all duration-500"
            style={{ width: `${progressPct}%` }}
          />
        </div>

        <div className="p-6 md:p-10">
          {step < totalSteps ? (
            <div>
              <div className="text-[11px] font-bold tracking-[0.35em] uppercase text-brand-600 mb-5">
                {t.progress} {step + 1} / {totalSteps}
              </div>
              {step === 0 && (
                <QuestionBlock
                  title={t.questions.household.title}
                  options={t.questions.household.options}
                  onPick={(v) => handlePick('household', v)}
                />
              )}
              {step === 1 && (
                <QuestionBlock
                  title={t.questions.budget.title}
                  options={t.questions.budget.options}
                  onPick={(v) => handlePick('budget', v)}
                />
              )}
              {step === 2 && (
                <QuestionBlock
                  title={t.questions.priority.title}
                  options={t.questions.priority.options}
                  onPick={(v) => handlePick('priority', v)}
                />
              )}

              {step > 0 && (
                <div className="mt-8 flex justify-center">
                  <button
                    type="button"
                    onClick={goBack}
                    className="inline-flex min-h-11 items-center px-3 -mx-3 text-sm font-semibold text-slate-600 hover:text-brand-700 transition-colors"
                  >
                    ← {t.back}
                  </button>
                </div>
              )}
            </div>
          ) : (
            recommendation && (
              <div className="text-center">
                <div className="text-[11px] font-bold tracking-[0.35em] uppercase text-brand-600 mb-3">
                  {t.ourPick}
                </div>
                <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-slate-900 mb-2">
                  {t.recommend}
                </h2>
                <div className="h-[2px] w-16 bg-brand-600 mx-auto mb-8"></div>

                <div className="max-w-md mx-auto rounded-2xl border border-slate-200 overflow-hidden bg-white">
                  <div className="relative aspect-square overflow-hidden">
                    <ProductVisual {...recommendation.visual} size="hero" label={recommendation.title} />
                  </div>
                  <div className="p-6">
                    <div className="text-xs font-bold tracking-wide uppercase text-brand-600 mb-2">
                      {recommendation.nuraScore}/10 · {recommendation.capacity}
                    </div>
                    <h3 className="text-lg font-bold text-slate-900 leading-tight mb-2">
                      {recommendation.title}
                    </h3>
                    <p className="text-sm text-slate-500 mb-5">{recommendation.bestFor}</p>
                    {recommendation.url && (<RegionalAmazonLink model={recommendation.title}
                      href={recommendation.url}
                      target="_blank"
                      rel="sponsored nofollow noopener noreferrer"
                      data-aff-placement={PLACEMENT}
                      onClick={() =>
                        trackAffiliateClick({
                          asin: recommendation.asin,
                          productName: recommendation.title,
                          priceNumeric: recommendation.priceNumeric,
                          position: 1,
                          location: 'article_inline',
                          lang: currentLang,
                          placement: PLACEMENT,
                          url: recommendation.url,
                        })
                      }
                      className="block w-full rounded-full bg-brand-600 px-5 py-3 text-sm font-bold text-white hover:bg-brand-700 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2"
                    >
                      {t.seePrice}
                    </RegionalAmazonLink>)}
                    <AmazonDisclosure lang={currentLang} className="mt-4 text-xs text-slate-500" />
                  </div>
                </div>

                <button
                  type="button"
                  onClick={restart}
                  className="mt-8 inline-flex min-h-11 items-center px-3 text-sm font-semibold text-slate-600 hover:text-brand-700 transition-colors"
                >
                  ↻ {t.restart}
                </button>
              </div>
            )
          )}
        </div>
      </div>
    </div>
  )
}

function QuestionBlock<T extends string>({
  title,
  options,
  onPick,
}: {
  title: string
  options: QuestionOption<T>[]
  onPick: (value: T) => void
}) {
  return (
    <div>
      <h2 className="text-2xl md:text-[1.75rem] font-bold tracking-tight leading-tight text-slate-900 mb-8 text-center">
        {title}
      </h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {options.map((opt) => (
          <button
            key={opt.value}
            type="button"
            onClick={() => onPick(opt.value)}
            className="group flex items-center gap-4 p-4 md:p-5 rounded-2xl border border-slate-200 bg-white hover:border-brand-600 hover:bg-brand-50/40 transition duration-200 text-left"
          >
            <div className="w-12 h-12 shrink-0 flex items-center justify-center rounded-full bg-slate-100 text-2xl group-hover:bg-brand-100 transition-colors">
              {opt.icon}
            </div>
            <div className="flex-1 min-w-0">
              <div className="text-sm md:text-base font-bold text-slate-900 group-hover:text-brand-700">
                {opt.label}
              </div>
              {opt.desc && (
                <div className="text-xs text-slate-500 mt-0.5">{opt.desc}</div>
              )}
            </div>
            <svg
              className="w-4 h-4 text-slate-300 group-hover:text-brand-600 shrink-0 transition-colors"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              aria-hidden="true"
            >
              <path d="m9 18 6-6-6-6" />
            </svg>
          </button>
        ))}
      </div>
    </div>
  )
}
