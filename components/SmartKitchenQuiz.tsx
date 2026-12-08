'use client'

import RegionalAmazonLink from '@/components/RegionalAmazonLink'
import { useState } from 'react'
import Link from 'next/link'
import type { SmartKitchenCategory, SmartKitchenProduct } from '@/lib/smart-kitchen-products'
import type { ClickPlacement } from '@/lib/affiliate-click'
import { trackAffiliateClick, trackEvent, EVENTS } from '@/lib/analytics'
import AmazonDisclosure from './AmazonDisclosure'
import ProductVisual from './ProductVisual'

/** The product the quiz recommends. */
const PLACEMENT: ClickPlacement = 'quiz'

type PainPoint = 'time' | 'precision' | 'monitoring' | 'automation' | 'safety'
type UseFrequency = 'daily' | 'often' | 'weekends' | 'rarely'

interface QuizOption<T extends string> {
  value: T
  label: string
  emoji: string
}

interface QuizDict {
  step: string
  of: string
  q1: string
  q2: string
  options1: QuizOption<PainPoint>[]
  options2: QuizOption<UseFrequency>[]
  resultKicker: string
  resultTitle: (cat: string) => string
  resultWhy: Record<PainPoint, string>
  ctaSeeAll: string
  ctaBuy: string
  restart: string
  skip: string
}

const dicts: Record<string, QuizDict> = {
  fr: {
    step: 'Étape',
    of: 'sur',
    q1: 'Quel est votre plus gros frein en cuisine aujourd\'hui ?',
    q2: 'À quelle fréquence cuisinez-vous maison ?',
    options1: [
      { value: 'time', label: 'Manque de temps', emoji: '⏱️' },
      { value: 'precision', label: 'Précision & pâtisserie', emoji: '⚖️' },
      { value: 'monitoring', label: 'Surveiller cuissons longues', emoji: '🌡️' },
      { value: 'automation', label: 'Routines & automatisation', emoji: '☕' },
      { value: 'safety', label: 'Sécurité & consommation', emoji: '🔌' },
    ],
    options2: [
      { value: 'daily', label: 'Tous les jours', emoji: '🍳' },
      { value: 'often', label: '3 à 5 fois par semaine', emoji: '🍽️' },
      { value: 'weekends', label: 'Week-ends surtout', emoji: '📅' },
      { value: 'rarely', label: 'Rarement', emoji: '🥡' },
    ],
    resultKicker: 'Notre recommandation',
    resultTitle: (cat) => `Commencez par : ${cat}`,
    resultWhy: {
      time: 'Un multicuiseur connecté vous rend une heure par jour sur les cuissons longues : vous lancez, il surveille, vous revenez quand c\'est prêt.',
      precision: 'Une balance connectée transforme la pâtisserie en science : 0,1 g de précision, guidage pas à pas par l\'app, conversions automatiques.',
      monitoring: 'Un thermomètre sans-fil vous évite d\'ouvrir le four ou le barbecue : la sonde reste plantée, vous recevez l\'alerte à cœur sur votre téléphone.',
      automation: 'Une cafetière connectée démarre avant votre réveil — 5 minutes gagnées chaque matin, 30 heures par an. Le confort devient mesurable.',
      safety: 'Une prise connectée surveille la consommation de vos gros appareils et coupe à distance un fer ou une cafetière oubliée. Sécurité + économies.',
    },
    ctaSeeAll: 'Voir tous les modèles',
    ctaBuy: 'Vérifier le prix sur Amazon',
    restart: 'Refaire le quiz',
    skip: 'Passer cette étape',
  },
  en: {
    step: 'Step',
    of: 'of',
    q1: 'What\'s your biggest kitchen pain point right now?',
    q2: 'How often do you cook from scratch?',
    options1: [
      { value: 'time', label: 'Not enough time', emoji: '⏱️' },
      { value: 'precision', label: 'Precision & baking', emoji: '⚖️' },
      { value: 'monitoring', label: 'Monitoring long cooks', emoji: '🌡️' },
      { value: 'automation', label: 'Routines & automation', emoji: '☕' },
      { value: 'safety', label: 'Safety & consumption', emoji: '🔌' },
    ],
    options2: [
      { value: 'daily', label: 'Every day', emoji: '🍳' },
      { value: 'often', label: '3 to 5 times a week', emoji: '🍽️' },
      { value: 'weekends', label: 'Weekends mostly', emoji: '📅' },
      { value: 'rarely', label: 'Rarely', emoji: '🥡' },
    ],
    resultKicker: 'Our recommendation',
    resultTitle: (cat) => `Start with: ${cat}`,
    resultWhy: {
      time: 'A smart multicooker gives you back an hour a day on long cooks: you start it, it watches, you come back when it\'s done.',
      precision: 'A smart scale turns baking into science: 0.1 g precision, step-by-step app guidance, automatic conversions.',
      monitoring: 'A wireless thermometer spares you from opening the oven or barbecue: the probe stays planted, you get the core alert on your phone.',
      automation: 'A smart coffee machine starts before you wake up — 5 minutes saved each morning, 30 hours per year. Comfort becomes measurable.',
      safety: 'A smart plug tracks the consumption of your big appliances and remotely cuts off a forgotten iron or coffee maker. Safety and savings.',
    },
    ctaSeeAll: 'See all models',
    ctaBuy: 'Check price on Amazon',
    restart: 'Restart quiz',
    skip: 'Skip this step',
  },
  de: {
    step: 'Schritt',
    of: 'von',
    q1: 'Was ist aktuell Ihr größtes Küchenproblem?',
    q2: 'Wie oft kochen Sie frisch?',
    options1: [
      { value: 'time', label: 'Zu wenig Zeit', emoji: '⏱️' },
      { value: 'precision', label: 'Präzision & Backen', emoji: '⚖️' },
      { value: 'monitoring', label: 'Lange Garvorgänge überwachen', emoji: '🌡️' },
      { value: 'automation', label: 'Routinen & Automatisierung', emoji: '☕' },
      { value: 'safety', label: 'Sicherheit & Verbrauch', emoji: '🔌' },
    ],
    options2: [
      { value: 'daily', label: 'Jeden Tag', emoji: '🍳' },
      { value: 'often', label: '3 bis 5 Mal pro Woche', emoji: '🍽️' },
      { value: 'weekends', label: 'Hauptsächlich Wochenenden', emoji: '📅' },
      { value: 'rarely', label: 'Selten', emoji: '🥡' },
    ],
    resultKicker: 'Unsere Empfehlung',
    resultTitle: (cat) => `Starten Sie mit: ${cat}`,
    resultWhy: {
      time: 'Ein smarter Multikocher schenkt Ihnen eine Stunde am Tag bei langen Garvorgängen: Sie starten ihn, er überwacht, Sie kommen zurück wenn es fertig ist.',
      precision: 'Eine smarte Waage macht Backen zur Wissenschaft: 0,1 g Präzision, Schritt-für-Schritt-App, automatische Umrechnungen.',
      monitoring: 'Ein kabelloses Thermometer erspart Ihnen das Öffnen der Ofen- oder Grilltür: die Sonde bleibt drin, Sie erhalten die Kernalarm-Benachrichtigung aufs Handy.',
      automation: 'Eine smarte Kaffeemaschine startet vor dem Aufwachen — 5 gewonnene Minuten pro Morgen, 30 Stunden pro Jahr. Komfort wird messbar.',
      safety: 'Eine smarte Steckdose überwacht den Verbrauch Ihrer Großgeräte und schaltet ein vergessenes Bügeleisen aus der Ferne ab. Sicherheit plus Ersparnis.',
    },
    ctaSeeAll: 'Alle Modelle ansehen',
    ctaBuy: 'Preis auf Amazon prüfen',
    restart: 'Quiz neu starten',
    skip: 'Diesen Schritt überspringen',
  },
  es: {
    step: 'Paso',
    of: 'de',
    q1: '¿Cuál es tu mayor obstáculo en la cocina hoy?',
    q2: '¿Con qué frecuencia cocinas caseramente?',
    options1: [
      { value: 'time', label: 'Falta de tiempo', emoji: '⏱️' },
      { value: 'precision', label: 'Precisión y repostería', emoji: '⚖️' },
      { value: 'monitoring', label: 'Vigilar cocciones largas', emoji: '🌡️' },
      { value: 'automation', label: 'Rutinas y automatización', emoji: '☕' },
      { value: 'safety', label: 'Seguridad y consumo', emoji: '🔌' },
    ],
    options2: [
      { value: 'daily', label: 'Todos los días', emoji: '🍳' },
      { value: 'often', label: '3 a 5 veces por semana', emoji: '🍽️' },
      { value: 'weekends', label: 'Sobre todo fines de semana', emoji: '📅' },
      { value: 'rarely', label: 'Raramente', emoji: '🥡' },
    ],
    resultKicker: 'Nuestra recomendación',
    resultTitle: (cat) => `Comienza con: ${cat}`,
    resultWhy: {
      time: 'Una olla multicocción conectada te devuelve una hora al día en cocciones largas: la inicias, supervisa ella, vuelves cuando está listo.',
      precision: 'Una báscula conectada convierte la repostería en ciencia: 0,1 g de precisión, guía paso a paso por la app, conversiones automáticas.',
      monitoring: 'Un termómetro inalámbrico te evita abrir el horno o la barbacoa: la sonda queda dentro, recibes la alerta interior en tu móvil.',
      automation: 'Una cafetera conectada arranca antes de que despiertes — 5 minutos ganados cada mañana, 30 horas al año. El confort se vuelve medible.',
      safety: 'Un enchufe conectado supervisa el consumo de tus grandes aparatos y corta a distancia una plancha o cafetera olvidada. Seguridad y ahorro.',
    },
    ctaSeeAll: 'Ver todos los modelos',
    ctaBuy: 'Comprobar precio en Amazon',
    restart: 'Rehacer el quiz',
    skip: 'Saltar este paso',
  },
  it: {
    step: 'Passo',
    of: 'di',
    q1: 'Qual è il tuo maggior ostacolo in cucina oggi?',
    q2: 'Con che frequenza cucini fatto in casa?',
    options1: [
      { value: 'time', label: 'Mancanza di tempo', emoji: '⏱️' },
      { value: 'precision', label: 'Precisione e pasticceria', emoji: '⚖️' },
      { value: 'monitoring', label: 'Monitorare cotture lunghe', emoji: '🌡️' },
      { value: 'automation', label: 'Routine e automazione', emoji: '☕' },
      { value: 'safety', label: 'Sicurezza e consumo', emoji: '🔌' },
    ],
    options2: [
      { value: 'daily', label: 'Tutti i giorni', emoji: '🍳' },
      { value: 'often', label: '3-5 volte a settimana', emoji: '🍽️' },
      { value: 'weekends', label: 'Soprattutto nei weekend', emoji: '📅' },
      { value: 'rarely', label: 'Raramente', emoji: '🥡' },
    ],
    resultKicker: 'Il nostro consiglio',
    resultTitle: (cat) => `Inizia con: ${cat}`,
    resultWhy: {
      time: 'Una multicottura connessa ti restituisce un\'ora al giorno sulle cotture lunghe: avvii, sorveglia lei, torni quando è pronto.',
      precision: 'Una bilancia connessa trasforma la pasticceria in scienza: 0,1 g di precisione, guida passo-passo dall\'app, conversioni automatiche.',
      monitoring: 'Un termometro wireless ti evita di aprire forno o barbecue: la sonda resta dentro, ricevi l\'allerta al cuore sul telefono.',
      automation: 'Una macchina da caffè connessa parte prima del risveglio — 5 minuti guadagnati ogni mattina, 30 ore l\'anno. Il comfort diventa misurabile.',
      safety: 'Una presa connessa monitora il consumo dei grandi apparecchi e spegne a distanza un ferro o caffettiera dimenticati. Sicurezza e risparmio.',
    },
    ctaSeeAll: 'Vedi tutti i modelli',
    ctaBuy: 'Verifica il prezzo su Amazon',
    restart: 'Rifai il quiz',
    skip: 'Salta questo passo',
  },
  nl: {
    step: 'Stap',
    of: 'van',
    q1: 'Wat is uw grootste knelpunt in de keuken vandaag?',
    q2: 'Hoe vaak kookt u zelf?',
    options1: [
      { value: 'time', label: 'Tijdgebrek', emoji: '⏱️' },
      { value: 'precision', label: 'Precisie en bakken', emoji: '⚖️' },
      { value: 'monitoring', label: 'Lange bereidingen volgen', emoji: '🌡️' },
      { value: 'automation', label: 'Routines en automatisering', emoji: '☕' },
      { value: 'safety', label: 'Veiligheid en verbruik', emoji: '🔌' },
    ],
    options2: [
      { value: 'daily', label: 'Elke dag', emoji: '🍳' },
      { value: 'often', label: '3 tot 5 keer per week', emoji: '🍽️' },
      { value: 'weekends', label: 'Vooral in het weekend', emoji: '📅' },
      { value: 'rarely', label: 'Zelden', emoji: '🥡' },
    ],
    resultKicker: 'Onze aanbeveling',
    resultTitle: (cat) => `Begin met: ${cat}`,
    resultWhy: {
      time: 'Een slimme multicooker geeft u een uur per dag terug bij lange bereidingen: u start, hij bewaakt, u komt terug wanneer het klaar is.',
      precision: 'Een slimme weegschaal maakt bakken tot wetenschap: 0,1 g precisie, stapsgewijze app-begeleiding, automatische conversies.',
      monitoring: 'Een draadloze thermometer bespaart u het openen van oven of barbecue: de sonde blijft erin, u krijgt de kernalert op uw telefoon.',
      automation: 'Een slimme koffiemachine start voor u wakker bent — 5 minuten gewonnen elke ochtend, 30 uur per jaar. Comfort wordt meetbaar.',
      safety: 'Een slimme stekker volgt het verbruik van uw grote apparaten en schakelt op afstand een vergeten strijkijzer of koffiemachine uit. Veiligheid plus besparing.',
    },
    ctaSeeAll: 'Alle modellen bekijken',
    ctaBuy: 'Prijs op Amazon controleren',
    restart: 'Quiz herstarten',
    skip: 'Deze stap overslaan',
  },
  pl: {
    step: 'Krok',
    of: 'z',
    q1: 'Co najbardziej utrudnia Ci dziś pracę w kuchni?',
    q2: 'Jak często gotujesz w domu?',
    options1: [
      { value: 'time', label: 'Brak czasu', emoji: '⏱️' },
      { value: 'precision', label: 'Precyzja i wypieki', emoji: '⚖️' },
      { value: 'monitoring', label: 'Kontrola długiego gotowania', emoji: '🌡️' },
      { value: 'automation', label: 'Rutyny i automatyzacja', emoji: '☕' },
      { value: 'safety', label: 'Bezpieczeństwo i zużycie prądu', emoji: '🔌' },
    ],
    options2: [
      { value: 'daily', label: 'Codziennie', emoji: '🍳' },
      { value: 'often', label: '3–5 razy w tygodniu', emoji: '🍽️' },
      { value: 'weekends', label: 'Głównie w weekendy', emoji: '📅' },
      { value: 'rarely', label: 'Rzadko', emoji: '🥡' },
    ],
    resultKicker: 'Nasza rekomendacja',
    resultTitle: (cat) => `Zacznij od: ${cat}`,
    resultWhy: {
      time: 'Inteligentny multicooker oddaje Ci godzinę dziennie przy długim gotowaniu: uruchamiasz go, on pilnuje potrawy, a Ty wracasz, gdy jest gotowa.',
      precision: 'Inteligentna waga kuchenna zamienia pieczenie w precyzyjną naukę: dokładność do 0,1 g, prowadzenie krok po kroku w aplikacji, automatyczne przeliczanie jednostek.',
      monitoring: 'Bezprzewodowy termometr oszczędza Ci otwierania piekarnika lub grilla: sonda zostaje w mięsie, a powiadomienie o osiągnięciu temperatury wewnątrz dostajesz na telefon.',
      automation: 'Inteligentny ekspres do kawy rusza, zanim się obudzisz — 5 minut zysku każdego ranka, 30 godzin w roku. Komfort staje się policzalny.',
      safety: 'Inteligentna wtyczka mierzy zużycie energii przez duże urządzenia i zdalnie odcina zapomniane żelazko lub ekspres do kawy. Bezpieczeństwo i oszczędność.',
    },
    ctaSeeAll: 'Zobacz wszystkie modele',
    ctaBuy: 'Sprawdź cenę na Amazon',
    restart: 'Zrób quiz ponownie',
    skip: 'Pomiń ten krok',
  },
  sv: {
    step: 'Steg',
    of: 'av',
    q1: 'Vad är din största utmaning i köket just nu?',
    q2: 'Hur ofta lagar du mat från grunden?',
    options1: [
      { value: 'time', label: 'Ont om tid', emoji: '⏱️' },
      { value: 'precision', label: 'Precision och bakning', emoji: '⚖️' },
      { value: 'monitoring', label: 'Hålla koll på maten vid lång tillagning', emoji: '🌡️' },
      { value: 'automation', label: 'Rutiner och automation', emoji: '☕' },
      { value: 'safety', label: 'Säkerhet och elförbrukning', emoji: '🔌' },
    ],
    options2: [
      { value: 'daily', label: 'Varje dag', emoji: '🍳' },
      { value: 'often', label: '3–5 gånger i veckan', emoji: '🍽️' },
      { value: 'weekends', label: 'Mest på helgerna', emoji: '📅' },
      { value: 'rarely', label: 'Sällan', emoji: '🥡' },
    ],
    resultKicker: 'Vår rekommendation',
    resultTitle: (cat) => `Börja med: ${cat}`,
    resultWhy: {
      time: 'En smart multikokare ger dig en timme extra om dagen vid långkok: du startar den, den håller koll och du kommer tillbaka när maten är klar.',
      precision: 'En smart köksvåg gör bakningen till en exakt vetenskap: den väger på 0,1 g när, appen guidar dig steg för steg och räknar om måtten automatiskt.',
      monitoring: 'Med en trådlös stektermometer slipper du öppna ugnen eller grillen: givaren sitter kvar i köttet och du får en notis i mobilen när innertemperaturen är nådd.',
      automation: 'En smart kaffemaskin sätter igång innan du har vaknat – du sparar 5 minuter varje morgon, 30 timmar om året. Bekvämlighet som går att mäta.',
      safety: 'En smart plugg mäter hur mycket el dina större apparater drar och stänger av ett bortglömt strykjärn eller en bortglömd kaffebryggare på distans. Både säkrare och mer ekonomiskt.',
    },
    ctaSeeAll: 'Se alla modeller',
    ctaBuy: 'Se priset på Amazon',
    restart: 'Gör om quizet',
    skip: 'Hoppa över det här steget',
  },
  us: {
    step: 'Step',
    of: 'of',
    q1: 'What\'s your biggest challenge in the kitchen right now?',
    q2: 'How often do you cook from scratch?',
    options1: [
      { value: 'time', label: 'Not enough time', emoji: '⏱️' },
      { value: 'precision', label: 'Baking & precision', emoji: '⚖️' },
      { value: 'monitoring', label: 'Keeping an eye on long cooks', emoji: '🌡️' },
      { value: 'automation', label: 'Routines & automation', emoji: '☕' },
      { value: 'safety', label: 'Safety & energy use', emoji: '🔌' },
    ],
    options2: [
      { value: 'daily', label: 'Every day', emoji: '🍳' },
      { value: 'often', label: '3–5 times a week', emoji: '🍽️' },
      { value: 'weekends', label: 'Mostly on weekends', emoji: '📅' },
      { value: 'rarely', label: 'Rarely', emoji: '🥡' },
    ],
    resultKicker: 'Our pick for you',
    resultTitle: (cat) => `Start here: ${cat}`,
    resultWhy: {
      time: 'A smart multicooker saves you an hour a day on slow-cooked meals: you start it, it keeps watch, and you come back when it\'s done.',
      precision: 'A smart kitchen scale turns baking into a science: readings precise to 0.1 g (0.004 oz), step-by-step guidance in the app and automatic unit conversions.',
      monitoring: 'A wireless meat thermometer means no more opening the oven or the grill to check: the probe stays in the meat, and your phone alerts you when the meat hits your target internal temperature.',
      automation: 'A smart coffee maker starts brewing before you\'re up — 5 minutes saved every morning adds up to 30 hours a year. That\'s convenience you can measure.',
      safety: 'A smart plug with energy monitoring tracks how much energy your most power-hungry appliances use and lets you switch off a forgotten iron or coffee maker from your phone. Safety and savings in one plug.',
    },
    ctaSeeAll: 'See all models',
    ctaBuy: 'Check price on Amazon',
    restart: 'Retake the quiz',
    skip: 'Skip this step',
  },
  ca: {
    step: 'Step',
    of: 'of',
    q1: 'What\'s your biggest challenge in the kitchen right now?',
    q2: 'How often do you cook from scratch?',
    options1: [
      { value: 'time', label: 'Not enough time', emoji: '⏱️' },
      { value: 'precision', label: 'Baking & precision', emoji: '⚖️' },
      { value: 'monitoring', label: 'Keeping an eye on long cooks', emoji: '🌡️' },
      { value: 'automation', label: 'Routines & automation', emoji: '☕' },
      { value: 'safety', label: 'Safety & energy use', emoji: '🔌' },
    ],
    options2: [
      { value: 'daily', label: 'Every day', emoji: '🍳' },
      { value: 'often', label: '3–5 times a week', emoji: '🍽️' },
      { value: 'weekends', label: 'Mostly on the weekend', emoji: '📅' },
      { value: 'rarely', label: 'Rarely', emoji: '🥡' },
    ],
    resultKicker: 'Our pick for you',
    resultTitle: (cat) => `Where to start: ${cat}`,
    resultWhy: {
      time: 'A smart multicooker gives you back an hour a day on slow-cooked dishes: you start it, it keeps watch, and you come back when the meal is ready.',
      precision: 'A smart kitchen scale turns baking into a science: 0.1 g precision, step-by-step guidance in the app and automatic unit conversions.',
      monitoring: 'A wireless meat thermometer saves you from opening the oven or the barbecue to check: the probe stays in place and your phone alerts you when the meat reaches its target internal temperature.',
      automation: 'A smart coffee maker starts brewing before you\'re up — 5 minutes saved every morning adds up to 30 hours a year. Convenience you can actually measure.',
      safety: 'A smart plug with energy monitoring shows how much power your big plug-in appliances use and lets you switch off a forgotten iron or coffee maker from your phone. Safer, and easier on your electricity bill.',
    },
    ctaSeeAll: 'See all models',
    ctaBuy: 'Check price on Amazon',
    restart: 'Take the quiz again',
    skip: 'Skip this step',
  },
}

const painToCategory: Record<PainPoint, SmartKitchenCategory> = {
  time: 'multicuiseurs',
  precision: 'balances',
  monitoring: 'thermometres-viande',
  automation: 'cafetieres',
  safety: 'prises-connectees',
}

const categoryLabels: Record<SmartKitchenCategory, Record<string, string>> = {
  multicuiseurs: {
    fr: 'Multicuiseurs connectés', en: 'Multicookers', de: 'Smarte Multikocher',
    es: 'Ollas programables conectadas', it: 'Multicooker smart', nl: 'Slimme multicookers', pl: 'Inteligentne multicookery', sv: 'Smarta multikokare', us: 'Smart multicookers', ca: 'Smart multicookers',
  },
  cafetieres: {
    fr: 'Cafetières connectées', en: 'Coffee machines', de: 'Kaffeevollautomaten',
    es: 'Cafeteras conectadas', it: 'Macchine da caffè automatiche', nl: 'Koffiemachines met bonen', pl: 'Inteligentne ekspresy do kawy', sv: 'Smarta kaffemaskiner', us: 'Smart coffee makers', ca: 'Smart coffee makers',
  },
  balances: {
    fr: 'Balances connectées', en: 'Smart kitchen scales', de: 'Küchenwaagen mit App',
    es: 'Básculas de cocina conectadas', it: 'Bilance da cucina smart', nl: 'Slimme keukenweegschalen', pl: 'Inteligentne wagi kuchenne', sv: 'Smarta köksvågar', us: 'Smart kitchen scales', ca: 'Smart scales',
  },
  'thermometres-viande': {
    fr: 'Thermomètres à viande', en: 'Meat thermometers', de: 'Fleischthermometer',
    es: 'Termómetros para carne', it: 'Termometri per carne', nl: 'Vleesthermometers', pl: 'Termometry do mięsa', sv: 'Stektermometrar', us: 'Meat thermometers', ca: 'Meat thermometers',
  },
  'prises-connectees': {
    fr: 'Prises connectées', en: 'Smart plugs', de: 'Smarte Steckdosen',
    es: 'Enchufes inteligentes', it: 'Prese smart', nl: 'Slimme stekkers', pl: 'Inteligentne gniazdka', sv: 'Smarta pluggar', us: 'Smart plugs', ca: 'Smart plugs',
  },
}

interface SmartKitchenQuizProps {
  productsByCategory: Record<SmartKitchenCategory, SmartKitchenProduct[]>
  currentLang: string
}

export default function SmartKitchenQuiz({ productsByCategory, currentLang }: SmartKitchenQuizProps) {
  const dict = dicts[currentLang] || dicts.fr
  const [step, setStep] = useState<1 | 2 | 3>(1)
  const [painPoint, setPainPoint] = useState<PainPoint | null>(null)
  const [frequency, setFrequency] = useState<UseFrequency | null>(null)
  // Fire quiz_start/quiz_complete at most once per visit so the analytics
  // funnel isn't polluted by users bouncing between steps.
  const [started, setStarted] = useState(false)
  const [completed, setCompleted] = useState(false)

  const pickPain = (v: PainPoint) => {
    if (!started) {
      trackEvent(EVENTS.QUIZ_START, { lang: currentLang, quiz: 'smart_kitchen' })
      setStarted(true)
    }
    setPainPoint(v)
    setStep(2)
  }

  const pickFrequency = (v: UseFrequency) => {
    setFrequency(v)
    setStep(3)
    if (!completed && painPoint) {
      trackEvent(EVENTS.QUIZ_COMPLETE, {
        lang: currentLang,
        quiz: 'smart_kitchen',
        pain_point: painPoint,
        frequency: v,
        recommended_category: painToCategory[painPoint],
      })
      setCompleted(true)
    }
  }

  const restart = () => {
    setPainPoint(null)
    setFrequency(null)
    setStep(1)
    setStarted(false)
    setCompleted(false)
  }

  // STEP 3: results
  if (step === 3 && painPoint) {
    const category = painToCategory[painPoint]
    const categoryLabel = categoryLabels[category][currentLang] || categoryLabels[category].fr
    const products = (productsByCategory[category] || []).slice(0, 3)
    const why = dict.resultWhy[painPoint]

    return (
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-10">
          <div className="text-[11px] font-bold tracking-[0.35em] uppercase text-brand-600 mb-5">
            {dict.resultKicker}
          </div>
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-slate-900 mb-5">
            {dict.resultTitle(categoryLabel)}
          </h2>
          <div className="h-[2px] w-16 bg-brand-600 mx-auto mb-6"></div>
          <p className="text-base text-slate-600 leading-relaxed max-w-2xl mx-auto">{why}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-10">
          {products.map((p, i) => (
            <div
              key={p.asin}
              className="flex flex-col rounded-2xl border border-slate-200 bg-white p-5 hover:shadow-md transition-shadow"
            >
              <div className="aspect-square relative rounded-xl mb-4 overflow-hidden">
                <ProductVisual {...p.visual} label={`${p.title} — ${p.capacity} — ${p.bestFor}`} />
              </div>
              <h3 className="text-base font-bold text-slate-900 leading-tight line-clamp-2 mb-2">
                {p.title}
              </h3>
              {p.url && (<RegionalAmazonLink model={p.title}
                href={p.url}
                target="_blank"
                rel="sponsored nofollow noopener noreferrer"
                data-aff-placement={PLACEMENT}
                onClick={() =>
                  trackAffiliateClick({
                    asin: p.asin,
                    productName: p.title,
                    priceNumeric: p.priceNumeric,
                    position: i + 1,
                    location: 'smart_kitchen',
                    lang: currentLang,
                    placement: PLACEMENT,
                    url: p.url,
                  })
                }
                className="mt-auto block w-full rounded-full bg-brand-600 px-3 py-2.5 text-center text-xs font-bold text-white hover:bg-brand-700 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2"
              >
                {dict.ctaBuy}
              </RegionalAmazonLink>)}
            </div>
          ))}
        </div>
        <AmazonDisclosure lang={currentLang} className="-mt-6 mb-10 text-center text-xs text-slate-500" />

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            href={`/${currentLang}/cuisine-connectee/${category}`}
            className="inline-flex items-center gap-2 px-6 py-3 bg-slate-900 text-white text-sm font-bold rounded-full hover:bg-brand-700 transition-colors"
          >
            <span className="uppercase tracking-[0.15em] text-[11px]">{dict.ctaSeeAll}</span>
            <span>&rarr;</span>
          </Link>
          <button
            type="button"
            onClick={restart}
            className="inline-flex items-center gap-2 px-6 py-3 bg-white text-slate-900 text-sm font-bold rounded-full border-2 border-slate-900 hover:bg-slate-50 transition-colors"
          >
            <span className="uppercase tracking-[0.15em] text-[11px]">{dict.restart}</span>
          </button>
        </div>

        {frequency && (
          <div className="mt-8 text-center text-[11px] font-bold tracking-[0.25em] uppercase text-slate-600">
            {dict.options2.find((o) => o.value === frequency)?.label}
          </div>
        )}
      </div>
    )
  }

  // STEPS 1 & 2: questions
  const options = step === 1 ? dict.options1 : dict.options2
  const questionText = step === 1 ? dict.q1 : dict.q2

  return (
    <div className="max-w-3xl mx-auto">
      <div className="text-center mb-8">
        <div className="text-[11px] font-bold tracking-[0.25em] uppercase text-slate-600 mb-4">
          {dict.step} {step} {dict.of} 2
        </div>
        <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-slate-900 mb-5 max-w-2xl mx-auto leading-tight">
          {questionText}
        </h2>
        <div className="h-[2px] w-12 bg-brand-600 mx-auto"></div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6">
        {options.map((opt) => {
          const isSelected =
            (step === 1 && painPoint === opt.value) ||
            (step === 2 && frequency === opt.value)
          return (
            <button
              key={opt.value}
              type="button"
              onClick={() =>
                step === 1
                  ? pickPain(opt.value as PainPoint)
                  : pickFrequency(opt.value as UseFrequency)
              }
              className={`flex items-center gap-4 p-5 rounded-2xl border-2 text-left transition duration-200 ${
                isSelected
                  ? 'border-brand-600 bg-brand-50'
                  : 'border-slate-200 bg-white hover:border-brand-300 hover:bg-slate-50'
              }`}
            >
              <span className="text-2xl shrink-0" aria-hidden="true">
                {opt.emoji}
              </span>
              <span className="text-base font-semibold text-slate-900 leading-snug">
                {opt.label}
              </span>
            </button>
          )
        })}
      </div>

      {step === 2 && (
        <div className="text-center">
          <button
            type="button"
            onClick={() => setStep(3)}
            className="inline-flex min-h-11 items-center px-3 text-xs font-bold tracking-[0.2em] uppercase text-slate-600 hover:text-brand-700 transition-colors"
          >
            {dict.skip} &rarr;
          </button>
        </div>
      )}
    </div>
  )
}
