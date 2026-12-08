import type { ChristmasPriceMarket } from '@/lib/amazon-creators/price'
import { CHRISTMAS_PARENTS_PATH } from '@/lib/i18n'
import type { GiftGuide } from '../types'

export { CHRISTMAS_PARENTS_LOCALES, CHRISTMAS_PARENTS_PATH } from '@/lib/i18n'
export const CHRISTMAS_PARENTS_REVIEW_DATE = '2026-12-07'

interface ParentGift {
  asin: string
  model: string
  use: string
  check: string
}

interface ParentsGuide extends GiftGuide {
  lang: ChristmasPriceMarket | 'en'
  selectionTitle: string
  tableTitle: string
  tableHeaders: readonly [string, string, string]
  unavailable: string
  picks: readonly ParentGift[]
}

const shared = { slug: CHRISTMAS_PARENTS_PATH.slice(1), eventDateISO: '2026-12-25' } as const

const GUIDES: Record<ChristmasPriceMarket | 'en', ParentsGuide> = {
  en: {
    ...shared,
    lang: 'en',
    label: 'Christmas gifts for parents',
    metaTitle: 'Christmas gifts for parents in the UK',
    metaDescription: 'Practical Christmas gifts for parents in the UK, with checks for lamp fittings, worktop clearance and ease of use.',
    h1: 'What to give parents for Christmas',
    intro: 'Start with something they already do. A readable thermometer or a better reading light is easier to use than a device they have to set up together.',
    selectionTitle: 'Three gifts by everyday use',
    tableTitle: 'What to check before ordering',
    tableHeaders: ['Gift', 'Who it suits', 'What to check'],
    unavailable: 'Check the exact product, availability and delivery postcode before ordering.',
    categoriesTitle: 'Match the gift to their routine',
    cards: [
      { category: 'stations-meteo', name: 'Keeping a room comfortable', line: 'Choose a screen they can read at a glance and position it away from sunlight and heaters.' },
      { category: 'eclairage-connecte', name: 'Reading in the evening', line: 'Check the existing bulb fitting and the shade before buying a replacement.' },
      { category: 'airfryers', name: 'Cooking side dishes for two', line: 'Check the clearance around the appliance and that they can lift the basket comfortably.' },
    ],
    faq: [
      { question: 'What is a useful gift that works without a smartphone?', answer: 'A thermometer with its own screen or an air fryer with physical controls is a practical choice. Check they have a place to use it.' },
    ],
    picks: [
      { asin: 'B07TV364MZ', model: 'TempPro TP49', use: 'To check temperature and humidity at a glance.', check: 'Check the display size and whether a battery is included.' },
      { asin: 'B08GDC99PX', model: 'TP-Link Tapo L530E (E27)', use: 'For a parent who already uses smart lighting.', check: 'Check for an E27 screw fitting. A bayonet fitting needs another bulb.' },
      { asin: 'B0D9S9Y16Y', model: 'Philips Airfryer NA330/00', use: 'For someone who often cooks small meals and side dishes.', check: 'Check appliance clearance, basket weight and which parts can go in the dishwasher.' },
    ],
  },
  fr: {
    ...shared,
    lang: 'fr',
    label: 'Cadeaux de Noël pour les parents',
    metaTitle: 'Cadeaux de Noël pour les parents',
    metaDescription: 'Quel cadeau de Noël pour vos parents ? Des idées pour cuisiner, lire ou surveiller la température, avec les prix Amazon relevés et les vérifications utiles.',
    h1: 'Quel cadeau de Noël offrir à ses parents ?',
    intro: 'Offrez un objet qui améliorera un moment qu’ils aiment déjà. Pour des parents qui ont tout, une lumière plus confortable pour lire ou un thermomètre lisible est souvent plus facile à adopter qu’un appareil à programmer. Si le cadeau sert aux deux, vérifiez qu’ils pourront tous les deux l’utiliser.',
    selectionTitle: 'Notre sélection avec prix vérifiés',
    tableTitle: 'Que choisir selon leurs habitudes ?',
    tableHeaders: ['Cadeau', 'À qui l’offrir', 'À vérifier'],
    unavailable: 'Les offres vérifiées peuvent se raréfier. Servez-vous du tableau pour choisir le modèle adapté et vérifier sa disponibilité chez le marchand.',
    categoriesTitle: 'Trois vérifications avant de commander',
    cards: [
      { category: 'eclairage-connecte', name: 'Mesurez le besoin de lumière', line: 'Regardez le culot, puis demandez si la lampe se règle par interrupteur classique ou par variateur mural.' },
      { category: 'stations-meteo', name: 'Repérez l’endroit où poser l’écran', line: 'Un écran près de la sortie est pratique pour la météo du matin. En chambre, la température seule peut suffire.' },
      { category: 'multicuiseurs', name: 'Mesurez le plan de travail', line: 'Vérifiez aussi l’espace pour ouvrir le couvercle et le poids du bol plein avant d’offrir un appareil.' },
    ],
    faq: [
      { question: 'Quel cadeau offrir à des parents qui ont déjà tout ?', answer: 'Partez d’un geste précis. Pour la lecture du soir, vérifiez l’ampoule actuelle et son culot. Pour une maison difficile à chauffer, un écran qui affiche la température aide à décider sans ajouter d’abonnement.' },
      { question: 'Quel cadeau peut s’utiliser sans smartphone ?', answer: 'Un thermomètre à écran ou une station météo autonome conviennent. Un Cookeo permet également une préparation à partir de ses commandes. Une application apporte surtout des fonctions de suivi pour les objets connectés.' },
    ],
    picks: [
      { asin: 'B07BRP6K7H', model: 'Bresser Meteo Temp 7004200', use: 'Pour préparer une sortie en regardant un écran intérieur.', check: 'Prévoyez un emplacement abrité pour le capteur extérieur et vérifiez les piles.' },
      { asin: 'B08GDC99PX', model: 'Tapo L530E (E27)', use: 'Pour rendre le coin lecture plus doux le soir.', check: 'Vérifiez le culot E27 et l’absence de variateur mural incompatible.' },
      { asin: 'B09ZBGWYH9', model: 'Tapo P115', use: 'Pour ceux qui veulent connaître la consommation d’un appareil.', check: 'Consultez la charge admise et placez la prise à portée du Wi-Fi 2,4 GHz.' },
      { asin: 'B0859ZJVDH', model: 'Moulinex Cookeo Touch WiFi 6 L', use: 'Pour deux personnes qui cuisinent d’avance et congèlent des portions.', check: 'Vérifiez que le couvercle s’ouvre sous le meuble et que le bol plein se manipule facilement.' },
      { asin: 'B07TV364MZ', model: 'TempPro TP49', use: 'Pour suivre la température et l’humidité d’une chambre.', check: 'Placez-le loin d’un radiateur, d’une fenêtre ouverte ou du soleil direct.' },
      { asin: 'B0098MGWA8', model: 'Netatmo Smart Weather Station', use: 'Pour les parents qui aiment suivre leur météo sur téléphone.', check: 'Prévoyez le Wi-Fi et un endroit extérieur à l’ombre pour le module.' },
      { asin: 'B0CKXSYYH2', model: 'Tapo L535E (E27)', use: 'Pour une lampe qui doit éclairer davantage quand on lit ou bricole.', check: 'Comparez le flux lumineux à l’ampoule actuelle et notez le diamètre du globe.' },
      { asin: 'B0CCW8GHT8', model: 'Tapo C520WS', use: 'Pour des parents qui souhaitent déjà surveiller leur propre entrée.', check: 'Convenez ensemble de l’emplacement, de la prise électrique et du champ filmé.' },
      { asin: 'B08HR29CPQ', model: 'Bresser ClearView 7-en-1 (7002586)', use: 'Pour les amateurs de météo qui comparent vent et pluie au jardin.', check: 'Vérifiez que le lieu de montage expose correctement les capteurs au vent et à la pluie.' },
    ],
  },
  it: {
    ...shared,
    lang: 'it',
    label: 'Regali di Natale per i genitori',
    metaTitle: 'Regali di Natale per i genitori',
    metaDescription: 'Regali di Natale per i tuoi genitori, dalla cucina al balcone. Scopri cosa verificare prima di scegliere e confronta i prezzi Amazon rilevati.',
    h1: 'Regalo di Natale per i genitori: cosa scegliere?',
    intro: 'Se fai un regalo a entrambi, parti da una situazione che condividono. Una preparazione da dividere in porzioni o una lampada che si accende all’ora giusta ha un vantaggio facile da spiegare. Se vuoi regalare domotica, individua prima chi dovrà configurarla e a chi resterà l’accesso.',
    selectionTitle: 'Prodotti con prezzo verificato',
    tableTitle: 'Scegli in base alla casa e alla routine',
    tableHeaders: ['Idea', 'Quando è utile', 'Controllo prima dell’acquisto'],
    unavailable: 'La disponibilità delle offerte cambia. Usa la tabella per capire quale prodotto può servire e controlla la scheda del venditore.',
    categoriesTitle: 'Guide da usare per scegliere il regalo',
    cards: [
      { category: 'prises-connectees', name: 'Prese compatibili con impianto e dispositivi', line: 'Prima di scegliere una confezione multipla, conta le prese effettivamente utilizzabili e guarda se serve un adattatore.' },
      { category: 'eclairage-connecte', name: 'Una lampadina adatta alla stanza', line: 'Controlla attacco e spazio nel paralume, poi decidi se serve una luce colorata oppure basta il bianco.' },
      { category: 'stations-meteo', name: 'Meteo per balcone e terrazzo', line: 'Per avere misure utili, cerca un punto esterno protetto dal sole diretto e leggibile dalla posizione della base.' },
    ],
    faq: [
      { question: 'Quale regalo di Natale può servire a entrambi i genitori?', answer: 'Scegli una funzione semplice che già condividono. Un display di temperatura in casa si consulta senza telefonino. Per una presa o una lampadina programmabile, lascia anche un modo semplice per accenderla a mano.' },
      { question: 'Conviene comprare una confezione da quattro prese?', answer: 'Solo se avete già individuato quattro usi compatibili. Per capire quanto consuma un singolo apparecchio scegli una presa con misurazione, verificando potenza ammessa e tipo di spina.' },
    ],
    picks: [
      { asin: 'B01H1R0K68', model: 'TempPro TP50', use: 'Per leggere al mattino umidità e temperatura della stanza.', check: 'Scegli una posizione all’altezza degli occhi, lontano da fornelli e vapore.' },
      { asin: 'B09ZBGWYH9', model: 'Tapo P115', use: 'Per capire quanto pesa sui consumi un apparecchio già in uso.', check: 'Verifica tipo di spina e carico massimo prima di collegarlo.' },
      { asin: 'B07BRP6K7H', model: 'Bresser Meteo Temp 7004200', use: 'Per chi vuole vedere da casa la temperatura del balcone.', check: 'Individua un punto esterno riparato e prova la ricezione dalla stanza del display.' },
      { asin: 'B0859ZJVDH', model: 'Moulinex Cookeo Touch WiFi 6 L', use: 'Per preparare nello stesso giorno più porzioni da consumare durante la settimana.', check: 'Controlla altezza a coperchio aperto e misura lo spazio vicino alla presa.' },
      { asin: 'B0CKXSYYH2', model: 'Tapo L535E (E27)', use: 'Per una lampada da tavolo usata sia a cena sia per leggere.', check: 'Verifica attacco E27 e spazio nel paralume prima di scegliere la lampadina.' },
      { asin: 'B083FF167K', model: 'Tapo P100 (confezione da 4)', use: 'Per accendere più lampade a orari diversi quando la casa resta vuota.', check: 'Questo modello è indicato per programmi di accensione. Per misurare il consumo scegli un modello che lo dichiara.' },
      { asin: 'B0098MGWA8', model: 'Netatmo Smart Weather Station', use: 'Per consultare le misure di casa e del terrazzo dall’app.', check: 'Concorda chi configura il Wi-Fi e gestisce l’account dopo il regalo.' },
      { asin: 'B0FJ8TQFGP', model: 'Philips Hue White and Color Ambiance E27', use: 'Per ampliare un impianto Hue che è già in casa.', check: 'Confronta attacco e dimensioni; controlla se funziona con il Bridge già installato.' },
      { asin: 'B09KRVN7XG', model: 'Tapo L520E (E27)', use: 'Per chi vuole regolare la luce bianca senza usare scene colorate.', check: 'Evita una lampada con dimmer incompatibile e verifica il tipo di luce desiderato.' },
    ],
  },
}

export function getChristmasParentsGuide(lang: string) {
  return lang === 'fr' || lang === 'it' || lang === 'en' ? GUIDES[lang] : undefined
}
