import { SECRET_SANTA_PATH } from '@/lib/i18n'
import type { GiftGuide } from '../types'

export { SECRET_SANTA_PATH } from '@/lib/i18n'

const shared = { slug: SECRET_SANTA_PATH.slice(1), eventDateISO: '2026-12-25' }

export const SECRET_SANTA_GUIDES = [
  {
    ...shared, lang: 'us', label: 'Secret Santa under $20', metaTitle: 'Secret Santa gifts under $20 in the US',
    metaDescription: 'Small Secret Santa gift ideas for a $20 US exchange. Check sales tax, delivery, batteries and compatibility before buying.',
    h1: 'Secret Santa gifts under $20 for a US exchange',
    intro: 'For an office exchange or a family draw, a $20 cap works best if the gift can be used without opening an account. If the group counts tax or shipping, leave room for both and confirm the all-in total before checking out.',
    categoriesTitle: 'Ideas for a practical gift',
    cards: [
      { category: 'stations-meteo', name: 'A desk thermometer for a shared office', line: 'Look for a display readable without an app. If a button cell is needed, check whether it comes in the box.' },
      { category: 'eclairage-connecte', name: 'One bulb for a lamp you know', line: 'Confirm the fitting and voltage on the existing lamp. Pick a plain bulb when you cannot check the recipient’s setup.' },
    ],
    faq: [{ question: 'Does the $20 cap imply a live price?', answer: 'No. The cap helps you shortlist ideas. Check the exact offer and the full cost at checkout.' }],
  },
  {
    ...shared, lang: 'en', label: 'Secret Santa under £20', metaTitle: 'Secret Santa gifts under £20 in the UK',
    metaDescription: 'UK Secret Santa ideas on a £20 cap, with checks for plug type, bulb fittings and hidden accessories.',
    h1: 'Secret Santa gifts under £20 for a UK exchange',
    intro: 'For a £20 workplace draw, choose something the recipient can use without rearranging their desk or installing a hub. For a mains-powered item, check the UK plug and the final total, including any delivery charge.',
    categoriesTitle: 'Two small gifts with a clear use',
    cards: [
      { category: 'eclairage-connecte', name: 'A single bulb for a reading lamp', line: 'Check the base first. A bayonet and a screw fitting are different even when the bulbs look the same.' },
      { category: 'prises-connectees', name: 'A timer for a table lamp', line: 'Check the UK socket, physical override and lamp suitability. Choose a simple timer if you are unsure about Wi-Fi or the recipient’s app.' },
    ],
    faq: [{ question: 'What if I do not know their smart-home system?', answer: 'Choose a gift that works on its own, and check if batteries or a separate accessory are needed.' }],
  },
  {
    ...shared, lang: 'fr', label: 'Père Noël secret à moins de 20 ou 30 €', metaTitle: 'Père Noël secret à moins de 20 ou 30 €',
    metaDescription: 'Des idées de cadeaux pour un Père Noël secret à moins de 20 ou 30 €, avec le prix relevé et les accessoires à prévoir.',
    h1: 'Père Noël secret : quels cadeaux offrir à moins de 20 ou 30 € ?',
    intro: 'Au bureau ou en famille, repérez un usage simple et évitez d’imposer une application ou un abonnement. Gardez une marge pour les piles et le port si le groupe inclut ces frais dans le budget.',
    categoriesTitle: 'Deux idées pour choisir selon la personne',
    cards: [
      { category: 'stations-meteo', name: 'Un thermomètre lisible d’un coup d’œil', line: 'Pour la personne qui ouvre la fenêtre au bureau, vérifiez l’angle de lecture de l’écran et les piles fournies.' },
      { category: 'eclairage-connecte', name: 'Une ampoule pour un coin lecture connu', line: 'Relevez le culot et la luminosité de l’ampoule actuelle. Sans cette information, mieux vaut choisir un autre cadeau.' },
    ],
    faq: [{ question: 'Le port est-il compris dans le budget ?', answer: 'Appliquez la règle de l’échange. Si elle est imprécise, comptez livraison et accessoires dans votre plafond avant de valider la commande.' }],
  },
  {
    ...shared, lang: 'es', label: 'Amigo invisible por menos de 20 €', metaTitle: 'Amigo invisible por menos de 20 €',
    metaDescription: 'Ideas de amigo invisible con un límite de 20 € y consejos para comprobar pilas, compatibilidad y gastos de envío.',
    h1: 'Regalos para el amigo invisible por menos de 20 €',
    intro: 'En un intercambio de 20 €, busca un detalle que se pueda usar el mismo día. Si lo abren todos juntos, comprueba que las pilas necesarias estén incluidas y que el gasto final respete el límite.',
    categoriesTitle: 'Elige según el espacio del destinatario',
    cards: [
      { category: 'stations-meteo', name: 'Un termómetro para un escritorio', line: 'Comprueba que se lea desde el asiento y que funcione por separado, sin una sonda exterior.' },
      { category: 'eclairage-connecte', name: 'Una bombilla para una lámpara concreta', line: 'Comprueba el casquillo y si la lámpara tiene regulador. Si la persona vive de alquiler, evita regalos que exijan instalar cableado.' },
    ],
    faq: [{ question: '¿El límite de 20 € es un precio actual?', answer: 'Es el tope del intercambio. Comprueba el importe de la oferta concreta, con envío y accesorios si corresponde.' }],
  },
  {
    ...shared, lang: 'de', label: 'Wichteln unter 20 €', metaTitle: 'Wichtelgeschenke unter 20 €',
    metaDescription: 'Kleine Wichtelgeschenke bis zum vereinbarten Budget. Worauf es bei Batterien, Fassung und Versandkosten ankommt.',
    h1: 'Wichtelgeschenke unter 20 € für Büro und Familie',
    intro: 'Beim Wichteln ist ein kleines Geschenk praktisch, wenn es sofort funktioniert. Prüfe, ob Batterien beiliegen, und rechne Versand mit ein, wenn er zum vereinbarten Budget zählt.',
    categoriesTitle: 'Zwei Ideen für unterschiedliche Wichtel',
    cards: [
      { category: 'stations-meteo', name: 'Ein Raumthermometer fürs Homeoffice', line: 'Wähle ein Modell mit gut ablesbaren Ziffern und Standfuß. Eine Funkstation mit Außensensor braucht mehr Platz.' },
      { category: 'eclairage-connecte', name: 'Eine passende Lampe fürs Leselicht', line: 'Fassung und erlaubte Leistung stehen an der Leuchte. Bei einem Dimmer muss das Leuchtmittel ausdrücklich dimmbar sein.' },
    ],
    faq: [{ question: 'Sind die 20 € ein aktueller Angebotspreis?', answer: 'Die 20 € sind dein Budget. Prüfe den Preis des ausgewählten Angebots samt Versand und Zubehör.' }],
  },
  {
    ...shared, lang: 'it', label: 'Secret Santa sotto i 20 €', metaTitle: 'Secret Santa sotto i 20 €',
    metaDescription: 'Idee per il Babbo Natale segreto con un budget di 20 €, verificando pile, attacco della lampadina e costo finale.',
    h1: 'Regali sotto i 20 € per il Babbo Natale segreto',
    intro: 'Per il Secret Santa in ufficio o tra amici, scegli un regalo che si possa usare anche senza conoscere la rete Wi-Fi di casa. Prima dell’acquisto, verifica se nel limite rientrano spedizione e pile.',
    categoriesTitle: 'Idee facili da usare',
    cards: [
      { category: 'stations-meteo', name: 'Un termometro da scrivania', line: 'Controlla se l’appoggio è stabile e se il display si legge da seduti. Per una scrivania piccola basta un sensore interno.' },
      { category: 'eclairage-connecte', name: 'Una lampadina per l’angolo lettura', line: 'Verifica l’attacco della lampada e l’eventuale dimmer. Se il regalo deve funzionare subito, evita un modello che richiede un ponte separato.' },
      { category: 'prises-connectees', name: 'Una presa per programmare una lampada', line: 'Verifica la presa a muro e conferma che il destinatario abbia una rete Wi-Fi a 2,4 GHz. Controlla la potenza ammessa.' },
    ],
    faq: [{ question: 'Come faccio a stare nel budget di 20 €?', answer: 'Controlla il prezzo dell’articolo preciso e, se il gruppo li conta, aggiungi spedizione e accessori prima di pagare.' }],
  },
  {
    ...shared, lang: 'ca', label: 'Secret Santa under CA$20', metaTitle: 'Secret Santa gifts under CA$20',
    metaDescription: 'Canadian Secret Santa ideas for a CA$20 exchange, with checks for taxes, shipping, accessories and local compatibility.',
    h1: 'Secret Santa gifts under CA$20 in Canada',
    intro: 'Set the delivery postal code before comparing. If your gift exchange includes tax or shipping in the CA$20 cap, check the full total for the recipient’s province before ordering.',
    categoriesTitle: 'Small gifts for a winter gathering',
    cards: [
      { category: 'stations-meteo', name: 'A desk thermometer for the cold corner', line: 'Choose a standalone indoor display if they already have a weather app. Check the batteries and whether it can sit on a shelf.' },
      { category: 'eclairage-connecte', name: 'A bulb for a known reading light', line: 'Check the lamp’s base and electrical rating for Canada. Avoid a gift that works only with a bridge the recipient may not have.' },
    ],
    faq: [{ question: 'Is the spending cap in Canadian dollars?', answer: 'Yes. Check the retailer’s currency and the complete checkout amount when buying from outside Canada.' }],
  },
  {
    ...shared, lang: 'nl', label: 'Kerstlootjes onder € 20', metaTitle: 'Cadeau voor kerstlootjes onder € 20',
    metaDescription: 'Praktische ideeën voor kerstlootjes met een budget van € 20. Controleer fitting, batterijen en bezorgkosten.',
    h1: 'Een cadeau onder € 20 voor kerstlootjes',
    intro: 'Wie een kerstlootje trekt, kent de woning van de ontvanger niet altijd. Kies iets dat zelfstandig werkt en houd bij de prijsvergelijking rekening met eventuele bezorgkosten.',
    categoriesTitle: 'Twee ideeën voor het getrokken lootje',
    cards: [
      { category: 'stations-meteo', name: 'Een afleesbare bureau­thermometer', line: 'Kies voor een model met een standaard en controleer of de batterijen meekomen.' },
      { category: 'eclairage-connecte', name: 'Een lamp voor een bekende fitting', line: 'Vraag of de lamp E27 of E14 nodig heeft. Kies iets anders als je dat niet kunt achterhalen.' },
    ],
    faq: [{ question: 'Telt bezorging mee voor de € 20?', answer: 'Volg de afspraak van de groep. Controleer in elk geval het totaalbedrag met verzending en de onderdelen die nodig zijn.' }],
  },
  {
    ...shared, lang: 'pl', label: 'Mikołajki do 20 zł', metaTitle: 'Prezent na mikołajki do 20 zł',
    metaDescription: 'Pomysły na klasowe lub biurowe mikołajki do 20 zł. Sprawdź baterie, potrzebne dodatki i cenę z dostawą.',
    h1: 'Pomysły na prezent do 20 zł na mikołajki',
    intro: 'W klasie lub w pracy najlepiej sprawdzi się drobiazg, który nie wymaga zakładania konta. Jeśli 20 zł obejmuje także dostawę, sprawdź ostateczną cenę jeszcze przed zakupem.',
    categoriesTitle: 'Dwa pomysły na drobny prezent',
    cards: [
      { category: 'stations-meteo', name: 'Mały termometr na biurko', line: 'Porównaj czytelność cyfr i sprawdź, czy potrzebne baterie można łatwo dostać.' },
      { category: 'eclairage-connecte', name: 'Żarówka do znanej lampy', line: 'Sprawdź gwint i wymiary, zanim wybierzesz model. Jeśli ich nie znasz, wybierz inny drobiazg.' },
    ],
    faq: [{ question: 'Czy 20 zł to bieżąca cena?', answer: 'To limit wymiany. Sprawdź cenę dokładnego wariantu i dolicz potrzebne dodatki oraz dostawę zgodnie z zasadami grupy.' }],
  },
  {
    ...shared, lang: 'sv', label: 'Julklappslek under 20 kr', metaTitle: 'Julklapp till julklappsleken under 20 kr',
    metaDescription: 'Enkla idéer till julklappsleken med en låg prisgräns. Kontrollera frakt, batterier och vilka tillbehör som behövs.',
    h1: 'Små gåvor till julklappsleken under 20 kr',
    intro: 'När budgeten för julklappsleken är låg kan en fraktavgift ta större delen av beloppet. Börja med det som kan användas direkt eller köpas lokalt utan extra tillbehör.',
    categoriesTitle: 'Idéer att kontrollera mot budgeten',
    cards: [
      { category: 'eclairage-connecte', name: 'En enkel reservlampa till en känd armatur', line: 'Se efter vilken sockel som behövs. Ett smart tillbehör är ofta olämpligt när budgeten även ska täcka installation.' },
      { category: 'stations-meteo', name: 'Ett litet tillbehör till en befintlig termometer', line: 'Fråga efter batteritypen om mottagaren redan har en termometer som ofta blir liggande utan fungerande batteri.' },
    ],
    faq: [{ question: 'Är 20 kr ett aktuellt pris?', answer: 'Det är en budgetgräns för leken. Kontrollera totalpriset för rätt vara och frakt innan du handlar.' }],
  },
] as const satisfies readonly GiftGuide[]

export function getSecretSantaGuide(lang: string) {
  return SECRET_SANTA_GUIDES.find((guide) => guide.lang === lang)
}
