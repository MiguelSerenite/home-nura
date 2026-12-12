import { AMAZON_UK_DIRECT } from '@/lib/amazon'
import { seasonalNavPhase } from '../seasonal-dates'
import type { GiftGuide, GiftGuideCard } from '../types'
import { additionalChristmasGuides } from './christmas-locales'

export const CHRISTMAS_PATH = '/christmas-gifts'
export const CHRISTMAS_LOCALES = ['us', 'en', 'fr', 'it', 'de', 'es', 'nl', 'pl', 'sv', 'ca'] as const
export const CHRISTMAS_REVIEW_DATE = '2026-12-07'
export type ChristmasLocale = (typeof CHRISTMAS_LOCALES)[number]

export interface ChristmasGiftGuide extends GiftGuide {
  readonly budgetHeading: string
  readonly budgets: readonly { label: string; idea: string }[]
  readonly deliveryHeading: string
  readonly delivery: string
  readonly source?: { label: string; url: string }
  readonly blanketGuide?: { label: string; path: string }
}

const englishCards: readonly GiftGuideCard[] = [
  { category: 'prises-connectees', name: 'For the person who likes simple routines', line: 'Look for a smart plug with a physical switch and a load rating suited to the appliance. For a schedule on a table lamp, one plug is enough.' },
  { category: 'eclairage-connecte', name: 'For the reader or the home-office worker', line: 'Match the bulb base and check whether it needs a hub. For reading, compare useful brightness before paying for colour scenes.' },
  { category: 'stations-meteo', name: 'For the gardener', line: 'Choose a weather station with a replaceable outdoor sensor. Check the range through the wall where the sensor will actually go.' },
  { category: 'airfryers', name: 'For someone who cooks for one or two', line: 'A single basket takes less worktop space. Check the basket floor area for the foods they cook most often, and whether it is easy to wash.' },
  { category: 'multicuiseurs', name: 'For the batch cook', line: 'Compare pot capacity, how the lid cleans and the availability of spare sealing rings. Check how much space it needs when the lid is open.' },
  { category: 'aspirateurs-balais', name: 'For a home with pets', line: 'A removable brush roll and widely available filters matter more than a headline runtime measured in the lowest setting.' },
  { category: 'cameras-exterieur', name: 'For someone who wants to see the front door', line: 'Ask about mounting permission and Wi-Fi reach first. Compare local recording with the cost of a subscription.' },
]

const englishFaq = [
  { question: 'Does the budget band give the current price of these gifts?', answer: 'The bands are spending limits to plan around. Check the final price of the exact item, including delivery and any accessories or subscription, before choosing it.' },
  { question: 'What should I check before giving a connected device?', answer: 'Ask which phone and smart-home system the recipient uses. Check whether setup needs a bridge, an account, a paid plan or a different Wi-Fi band.' },
  { question: 'What should I check before buying a heated throw?', answer: 'Choose the intended use first. Check the manufacturer’s safety instructions, shut-off function and electrical approval for the recipient’s market.' },
]

const CORE_GUIDES: Readonly<Record<'us' | 'en' | 'fr', ChristmasGiftGuide>> = {
  us: {
    slug: 'christmas-gifts', lang: 'us', eventDateISO: '2026-12-25',
    label: 'Christmas gifts 2026',
    metaTitle: 'Christmas gifts 2026 by budget and recipient',
    metaDescription: 'US Christmas gift ideas for cooking, cleaning and the smart home. Set a budget and check compatibility, total cost and delivery before ordering.',
    h1: 'Christmas gift ideas for US homes in 2026',
    intro: 'Start with something the recipient already does every week, then check whether the device fits their home. Choose US-market appliances and allow for sales tax, delivery and anything needed on day one.',
    categoriesTitle: 'Choose a gift by recipient',
    cards: englishCards,
    budgetHeading: 'Christmas gifts by spending limit',
    budgets: [
      { label: 'Under $30', idea: 'Start with a single smart plug or a compatible bulb. Leave room for tax and delivery.' },
      { label: 'Under $50', idea: 'Compare an indoor weather display or a basic lighting kit. Check batteries and the cost of a separate bridge.' },
      { label: 'Under $100', idea: 'Compare a compact air fryer with a basic multicooker. Pick the appliance that fits their counter and their usual meal size.' },
      { label: 'Under $200', idea: 'Compare a cordless vacuum or an outdoor camera kit. Add the cost of spare filters or storage before buying.' },
    ],
    deliveryHeading: 'Will it arrive before Christmas?',
    delivery: 'Set the recipient’s ZIP code and check the date for the selected offer at checkout. Same-day delivery is limited to eligible products and addresses, and Amazon publishes a local order cutoff for it.',
    source: { label: 'How Amazon US Same-Day Delivery works', url: 'https://www.aboutamazon.com/news/amazon-prime/amazon-same-day-delivery' },
    faq: englishFaq,
  },
  en: {
    slug: 'christmas-gifts', lang: 'en', eventDateISO: '2026-12-25',
    label: 'Christmas gifts 2026',
    metaTitle: 'UK Christmas gifts 2026 by budget and recipient',
    metaDescription: 'Christmas gifts for UK homes, from connected lighting to compact air fryers and cordless vacuums. Compare by budget, use and delivery.',
    h1: 'Christmas gift ideas for UK homes in 2026',
    intro: 'Look at what they have room to unpack and use. For anything that plugs in, check the UK plug and the applicable safety markings. Connected gifts should work with the Wi-Fi and apps they already use.',
    categoriesTitle: 'Choose a gift by recipient',
    cards: englishCards,
    budgetHeading: 'Christmas gifts by spending limit',
    budgets: [
      { label: 'Under £30', idea: 'Choose a single smart plug or an LED bulb. Check the fitting and whether their current setup needs a bridge.' },
      { label: 'Under £50', idea: 'Look for a basic weather station or a pair of bulbs that use their existing hub.' },
      { label: 'Under £100', idea: 'Compare compact air fryers and simple multicookers. Check the worktop clearance, plug and return terms before ordering.' },
      { label: 'Under £200', idea: 'Compare cordless vacuums for pet hair or a small outdoor camera kit. Include batteries, consumables and storage in the budget.' },
    ],
    deliveryHeading: 'Will it arrive before Christmas?',
    delivery: 'Enter the delivery postcode and check the estimated date for the offer you select before you pay. If you add an item to an existing eligible Prime delivery, check the arrival date on the confirmation sheet.',
    source: { label: 'Amazon UK help on delivery options and times', url: AMAZON_UK_DIRECT.baseUrl + '/gp/help/customer/display.html?nodeId=GR4836Q7YLZ8M5QK' },
    blanketGuide: { label: 'Compare heated throws and electric blankets', path: '/guides/best-electric-blanket' },
    faq: englishFaq,
  },
  fr: {
    slug: 'christmas-gifts', lang: 'fr', eventDateISO: '2026-12-25',
    label: 'Cadeaux de Noël 2026',
    metaTitle: 'Cadeaux de Noël 2026 par budget et destinataire',
    metaDescription: 'Idées cadeaux de Noël pour la cuisine, la maison connectée et l’entretien. Choisissez selon le budget, l’usage et les délais de livraison.',
    h1: 'Cadeaux de Noël 2026 pour la maison',
    intro: 'Partez d’un geste que la personne fait déjà chaque semaine. Pour un cadeau connecté, vérifiez son installation et les accessoires nécessaires dès le premier jour. Pour un appareil de cuisine, mesurez la place qu’il laissera sur le plan de travail.',
    categoriesTitle: 'Choisir selon le destinataire',
    cards: [
      { category: 'prises-connectees', name: 'Pour automatiser une lampe', line: 'Une prise connectée avec bouton physique suffit. Vérifiez la charge admise et le système domotique installé.' },
      { category: 'eclairage-connecte', name: 'Pour une personne qui lit le soir', line: 'Vérifiez le culot, la luminosité utile et la compatibilité avec un variateur ou une passerelle déjà en place.' },
      { category: 'stations-meteo', name: 'Pour les jardiniers', line: 'Comparez la portée réelle entre jardin et pièce de vie, la lisibilité de l’écran et les possibilités de remplacement de la sonde.' },
      { category: 'airfryers', name: 'Pour cuisiner à une ou deux personnes', line: 'Un panier simple est plus compact. Comparez surtout la surface du panier, les dégagements de la notice et le nettoyage.' },
      { category: 'multicuiseurs', name: 'Pour préparer plusieurs repas à la fois', line: 'Regardez la capacité utile de la cuve, l’espace nécessaire pour ouvrir le couvercle et le coût des joints de rechange.' },
      { category: 'aspirateurs-balais', name: 'Pour une maison avec des animaux', line: 'Cherchez une brosse démontable et des filtres faciles à trouver. Comparez l’autonomie avec la brosse motorisée.' },
      { category: 'laveurs-vitres', name: 'Pour les grandes surfaces vitrées', line: 'Vérifiez les dimensions minimales de la vitre, la longueur du câble et la possibilité de fixer la sécurité selon la notice.' },
      { category: 'cameras-exterieur', name: 'Pour surveiller une entrée', line: 'Confirmez l’autorisation d’installer la caméra et la portée du Wi-Fi. Comptez le stockage ou l’abonnement dans le budget.' },
    ],
    budgetHeading: 'Choisir un plafond de dépense',
    budgets: [
      { label: 'Moins de 20 €', idea: 'Une prise à l’unité ou une ampoule compatible peut suffire. Comptez les accessoires et la livraison.' },
      { label: 'Moins de 30 €', idea: 'Pour une station météo simple, vérifiez que les piles nécessaires sont fournies.' },
      { label: 'Moins de 50 €', idea: 'Pour un kit d’éclairage, vérifiez le coût de la passerelle si elle est indispensable.' },
      { label: 'Moins de 100 €', idea: 'Pour une friteuse compacte ou une caméra, anticipez les pièces et les frais récurrents.' },
    ],
    deliveryHeading: 'La commande arrivera-t-elle avant Noël ?',
    delivery: 'Renseignez le code postal du destinataire puis vérifiez l’estimation de livraison de l’offre choisie. Contrôlez à nouveau la date à la validation de la commande, surtout si le vendeur ou le mode de livraison change.',
    source: { label: 'Amazon France, calcul et affichage du délai estimé', url: 'https://sellercentral.amazon.fr/help/hub/reference/external/G202167920' },
    blanketGuide: { label: 'Comparer les plaids et couvertures chauffantes', path: '/guides/couverture-chauffante' },
    faq: [
      { question: 'Un cadeau du guide rentre-t-il forcément dans le budget indiqué ?', answer: 'Les montants sont des plafonds pour préparer l’achat. Vérifiez le total de l’offre exacte, livraison et accessoires inclus, avant de la retenir.' },
      { question: 'Que vérifier avant d’offrir une couverture chauffante ?', answer: 'Vérifiez l’usage prévu dans la notice, l’arrêt automatique et les consignes d’entretien. Un plaid à poser sur soi et un chauffe-matelas servent à des usages différents.' },
      { question: 'Puis-je offrir un appareil connecté sans connaître son installation ?', answer: 'Demandez quel téléphone, routeur ou écosystème le destinataire utilise. Un produit avec commandes physiques est plus facile à offrir si la compatibilité reste à confirmer.' },
    ],
  },
}

export const CHRISTMAS_GUIDES: Readonly<Record<ChristmasLocale, ChristmasGiftGuide>> = {
  ...CORE_GUIDES,
  ...additionalChristmasGuides,
}

/** Shared static promotion window for the 2026 editorial selections. */
export function getChristmasGuideInSeason(lang: string, now = new Date()) {
  const holiday = CHRISTMAS_GUIDES[lang as ChristmasLocale]
  return holiday && seasonalNavPhase(now.getTime()) === 'christmas'
    ? holiday
    : undefined
}
