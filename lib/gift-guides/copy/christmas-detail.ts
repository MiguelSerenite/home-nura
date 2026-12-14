import { CHRISTMAS_EXTRA_DETAILS } from './christmas-extra-details'
import { CHRISTMAS_GUIDES, CHRISTMAS_PATH } from './christmas-gifts'
import type { GiftGuide, GiftGuideCard } from '../types'

import { CHRISTMAS_BUDGET_LIMITS, CHRISTMAS_DETAIL_LOCALES } from '@/lib/i18n'
import { fitDescription } from '@/lib/seo-length'

export { CHRISTMAS_DETAIL_LOCALES, CHRISTMAS_DETAIL_SLUGS } from '@/lib/i18n'
export const CHRISTMAS_DETAIL_DATE = '2026-12-09'
export const CHRISTMAS_EXTRA_DETAIL_DATE = '2026-12-10'
export const CHRISTMAS_EXTRA_DETAIL_LOCALES = Object.keys(CHRISTMAS_EXTRA_DETAILS)
type DetailLocale = (typeof CHRISTMAS_DETAIL_LOCALES)[number]
type EditorialSection = readonly [heading: string, text: string]
type Recipient = readonly [title: string, intro: string, checklist: EditorialSection, faq: EditorialSection]
export interface DetailCopy {
  budgetTitle: (cap: number) => string
  budgets: readonly EditorialSection[]
  kitchen: Recipient
  smart: Recipient
  categories: string
  picks: string
  unavailable: string
  budgetQuestion: string
  budgetAnswer: string
}

const copy: Record<DetailLocale, DetailCopy> = {
  ...CHRISTMAS_EXTRA_DETAILS,
  fr: {
    budgetTitle: (cap) => `Cadeaux de Noël à moins de ${cap} €`,
    budgets: [
      ['Un objet utile à lui seul', 'Un thermomètre à écran lisible ou une ampoule au bon culot évite d’imposer un nouveau système. Demandez quelles piles ou quel culot la personne utilise déjà, surtout si elle doit ouvrir le cadeau loin de chez elle.'],
      ['Un petit cadeau utilisable dès le réveillon', 'Pour une prise connectée destinée à une lampe, vérifiez le format mural et le bouton manuel. Un lot convient seulement si la personne a réellement deux lampes à équiper.'],
      ['Vérifier le coût du kit complet', 'Pour un éclairage d’ambiance, mesurez la longueur à couvrir et regardez si l’alimentation est incluse. Si une passerelle est nécessaire, chiffrez-la avant de comparer deux kits.'],
      ['Choisir selon la place et la fréquence d’usage', 'Pour un appareil de cuisine, mesurez la profondeur libre et l’espace nécessaire pour sortir le panier. Pour une caméra, comptez aussi le coût du stockage sur un an.'],
      ['Préférer un appareil facile à entretenir', 'Un aspirateur peut être un bon cadeau si la brosse se démonte et si filtres et batteries restent faciles à acheter. Mesurez aussi la place occupée par la station.'],
    ],
    kitchen: ['Cadeaux de Noël pour les passionnés de cuisine', 'Cherchez le geste qui revient chaque semaine : préparer deux portions, cuisiner à l’avance ou gagner de la place sur le plan de travail.', ['Vérifiez les dimensions en situation', 'Mesurez l’espace couvercle ouvert ou panier sorti. Comparez les éléments lavables et le prix d’un panier ou d’un joint de rechange.'], ['Friteuse à air ou multicuiseur ?', 'Choisissez selon les plats habituels. Le panier convient aux petites portions qui doivent croustiller. La cuve est plus pratique pour des plats mijotés.']],
    smart: ['Cadeaux de Noël pour la maison connectée', 'Une lampe, un bouton ou un capteur compatible est souvent plus utile qu’une nouvelle passerelle. Demandez d’abord quelle application la personne utilise.', ['Vérifiez le réseau et les accessoires', 'Notez le culot, le protocole et la passerelle éventuelle. Pour une caméra, contrôlez la couverture Wi-Fi et le mode de stockage.'], ['Peut-on offrir une prise connectée ?', 'Oui pour un usage compatible, par exemple une lampe. Une prise connectée ne doit pas servir à démarrer un appareil de cuisson ou de chauffe à distance ou avec une minuterie.']],
    categories: 'Guides pour choisir', picks: 'Sélection de produits', unavailable: 'Aucun prix local vérifié sous ce plafond pour le moment. Les guides ci-dessous aident à choisir selon l’usage.',
    budgetQuestion: 'Que faut-il compter dans le budget ?', budgetAnswer: 'Ajoutez la livraison et les accessoires indispensables. Vérifiez le total du modèle et de la variante exacte au moment de commander.',
  },
  en: {
    budgetTitle: (cap) => `Christmas gifts under £${cap}`,
    budgets: [
      ['Keep the gift self-contained', 'A room thermometer with a clear display works straight out of the box once you add the right battery. For a bulb, check whether their lamp takes a screw or bayonet fitting.'],
      ['Pick something they will use every day', 'A Type G smart plug with a physical switch can make a table lamp easier to use. Check whether it can be set up with the app they already have.'],
      ['Check what the box leaves out', 'A weather display is more useful if its outdoor sensor is included. Check the sensor’s position and whether a wall or outbuilding will block reception.'],
      ['Match the gift to their countertop', 'For a compact air fryer, check the clearances in the manual and allow enough room to slide the drawer out. Look for controls they can read easily.'],
      ['Budget for a year of ownership', 'On a cordless vacuum, check whether the filters and battery are replaceable. With a security camera, compare the cost of recording before spending the full allowance on hardware.'],
    ],
    kitchen: ['Christmas gifts for home cooks', 'Give a tool that will fit their routine and kitchen. Check what they make on a weeknight and how many portions they usually serve.', ['Measure the usable space', 'Allow space behind and above a hot appliance as required by its manual. Test the drawer or lid clearance on the intended countertop before you order.'], ['What works for someone who batch-cooks?', 'Check the usable pot volume, spare seals and which parts can go in the dishwasher. The headline capacity is less useful than the amount they can comfortably lift and clean.']],
    smart: ['Christmas gifts for smart-home fans', 'Ask which app or hub they use. A compatible sensor or a light they can still switch manually makes an easier gift than a system they have to rebuild.', ['Check UK fittings and home Wi-Fi', 'Look for a UK plug, the right bulb base and the supported network. For outdoor security, ask where it can be mounted and what recording costs.'], ['What can a smart plug control safely?', 'Use it with a compatible lamp or another suitable load. Keep cooking and heating appliances off timer or remote-start setups.']],
    categories: 'More buying guides', picks: 'Product selection', unavailable: 'There are no verified local prices below this limit at present. The guides below can help you choose.',
    budgetQuestion: 'Does the budget include delivery?', budgetAnswer: 'Check the price of the exact variant, required accessories and delivery to the recipient’s postcode before you pay.',
  },
  it: {
    budgetTitle: (cap) => `Regali di Natale sotto i ${cap} €`,
    budgets: [
      ['Un regalo pronto da usare', 'Un termometro da tavolo è utile anche senza app. Controlla che il display si legga bene e che le pile siano facili da trovare.'],
      ['Una piccola aggiunta a ciò che c’è già', 'Per una lampadina smart verifica l’attacco e il dimmer esistente. Una confezione multipla ha senso solo se tutte le lampade sono compatibili.'],
      ['Fare spazio agli accessori', 'Per una stazione meteo verifica se la sonda esterna è inclusa e dove verrà montata. Metti da parte il costo delle pile e di eventuali sensori aggiuntivi.'],
      ['Pensare alle porzioni reali', 'Una friggitrice compatta è pratica per una o due persone. Controlla la superficie del cestello, come si estrae e le distanze richieste dal manuale del produttore.'],
      ['Controllare ricambi e ingombro', 'Con un aspirapolvere senza filo valuta la facilità di pulizia della spazzola. Controlla quanto spazio serve per riporlo e se la batteria si può sostituire.'],
    ],
    kitchen: ['Regali di Natale per chi ama cucinare', 'Pensa ai piatti che prepara già. Una friggitrice compatta può essere utile per contorni veloci, una pentola elettrica per zuppe e preparazioni in anticipo.', ['Misura il piano di lavoro', 'Verifica l’ingombro con il coperchio alzato o il cestello aperto. Controlla nella scheda del modello quali parti si possono lavare in lavastoviglie.'], ['Quale regalo per una cucina piccola?', 'Scegli un utensile che sostituisce un passaggio frequente. Evita un secondo apparecchio ingombrante se quello che usa già fa lo stesso lavoro.']],
    smart: ['Regali di Natale per la casa intelligente', 'Scegli un accessorio compatibile con il sistema già installato. Una lampadina regolabile può bastare quando la persona vuole solo migliorare la luce di lettura.', ['Controlla attacco e installazione', 'Verifica l’attacco della lampadina, il Wi-Fi e la necessità di un hub. Per una telecamera valuta spazio di archiviazione e posizione di montaggio.'], ['Una presa smart è adatta a una friggitrice?', 'No. Usala per carichi compatibili, come una lampada. Non avviare da remoto o con una programmazione apparecchi di cottura o riscaldamento.']],
    categories: 'Guide per scegliere', picks: 'Prodotti selezionati', unavailable: 'Al momento non risultano prezzi locali verificati sotto questa soglia. Le guide qui sotto aiutano a scegliere.',
    budgetQuestion: 'Quali costi vanno aggiunti?', budgetAnswer: 'Considera la consegna, le batterie e gli accessori indispensabili. Verifica il totale della variante esatta prima di ordinare.',
  },
  de: {
    budgetTitle: (cap) => `Weihnachtsgeschenke unter ${cap} €`,
    budgets: [
      ['Ohne zusätzliche Einrichtung', 'Ein kleines Thermometer mit gut lesbarem Display ist auch ohne Smartphone nützlich. Prüfen Sie, welche Batterien beiliegen und ob das Display beleuchtet ist.'],
      ['Etwas für eine vorhandene Leuchte', 'Bei einer smarten LED müssen Sockel und Abmessungen zur Leuchte passen. Wenn bereits ein Dimmer eingebaut ist, prüfen Sie zuerst die Kompatibilität.'],
      ['Den Lieferumfang vergleichen', 'Bei einer Wetterstation lohnt der Blick auf die enthaltenen Sensoren. Ein günstiges Set kann teurer werden, wenn Außensensor oder Batterien fehlen.'],
      ['Zuerst den Stellplatz prüfen', 'Bei einer Heißluftfritteuse zählt die freie Fläche vor der Schublade ebenso wie das Gehäusemaß. Beachten Sie die Abstände aus der Bedienungsanleitung.'],
      ['Auch die Folgekosten einplanen', 'Bei einem Akkusauger sind Ersatzfilter und eine wechselbare Batterie nützlich. Bei Kameras können Speicher oder ein laufendes Abo den Kaufpreis deutlich verändern.'],
    ],
    kitchen: ['Weihnachtsgeschenke für Hobbyköche', 'Orientieren Sie sich an den üblichen Portionen und Gerichten. Für knusprige Beilagen ist eine Heißluftfritteuse interessant. Wer häufig vorkocht, braucht eher einen gut zu reinigenden Innentopf.', ['Abmessungen beim Öffnen prüfen', 'Messen Sie mit ausgezogenem Korb oder offenem Deckel. Vergleichen Sie, ob Dichtungen und Einsätze einzeln erhältlich sind.'], ['Was eignet sich für eine kleine Küche?', 'Wählen Sie ein Gerät für einen häufigen Arbeitsschritt. Prüfen Sie, ob es im Alltag schnell hervorgeholt und wieder verstaut werden kann.']],
    smart: ['Weihnachtsgeschenke fürs Smart Home', 'Erfragen Sie, welche App und welche Zentrale schon im Einsatz sind. Ein kompatibles Leuchtmittel oder ein Sensor lässt sich leichter nutzen als ein zweites System.', ['Montage und Stromanschluss klären', 'Prüfen Sie Fassung, WLAN-Empfang und Funkstandard. Vor einer Außenkamera sollten Montageerlaubnis und Aufzeichnungskosten geklärt sein.'], ['Wofür eignet sich eine smarte Steckdose?', 'Für geeignete Lasten wie eine Lampe. Koch- und Heizgeräte dürfen damit weder aus der Ferne noch per Zeitplan eingeschaltet werden.']],
    categories: 'Passende Kaufberatungen', picks: 'Produktauswahl', unavailable: 'Für diese Preisgrenze liegen derzeit keine geprüften lokalen Angebote vor. Die Kaufberatungen helfen bei der Vorauswahl.',
    budgetQuestion: 'Was gehört zum Budget?', budgetAnswer: 'Rechnen Sie Versand und nötiges Zubehör mit. Prüfen Sie den Gesamtpreis der richtigen Ausführung unmittelbar vor dem Kauf.',
  },
  es: {
    budgetTitle: (cap) => `Regalos de Navidad por menos de ${cap} €`,
    budgets: [
      ['Un detalle sin configuración', 'Un termómetro sencillo con pantalla legible se puede usar sin móvil. Revisa si incluye pilas y dónde se podrá colocar lejos del sol o de un radiador.'],
      ['Añadir algo a una lámpara que ya usa', 'Antes de comprar una bombilla, identifica el casquillo y el tamaño que cabe bajo la pantalla. Comprueba también si la lámpara tiene regulador.'],
      ['Buscar un conjunto completo', 'En una estación meteorológica, confirma que trae sonda exterior. Importa más que la señal llegue desde el balcón hasta el salón que una cifra de alcance en campo abierto.'],
      ['Ajustar el regalo a la encimera', 'Si eliges una freidora de aire, comprueba los huecos requeridos en el manual y el espacio necesario para sacar la cesta. Una cesta fácil de lavar anima a usarla.'],
      ['Reservar margen para el mantenimiento', 'En una aspiradora sin cable, comprueba el precio de los filtros y si la batería es sustituible. Si eliges una cámara, calcula la grabación durante un año.'],
    ],
    kitchen: ['Regalos de Navidad para aficionados a la cocina', 'Piensa en el plato que repite el destinatario. Para guarniciones rápidas interesa una cesta práctica. Para guisos y varias raciones conviene una cubeta manejable.', ['Comprueba el espacio de uso', 'Mide la encimera con la tapa abierta o la cesta extraída. Revisa si las piezas se pueden lavar y si se venden repuestos.'], ['¿Qué regalar si apenas tiene espacio?', 'Elige un utensilio que resuelva una tarea frecuente. Un aparato más grande solo merece la pena si tiene sitio para usarlo y guardarlo.']],
    smart: ['Regalos de Navidad para la casa inteligente', 'Averigua qué móvil y qué plataforma utiliza. Un accesorio que ya se integra con sus rutinas suele requerir menos esfuerzo que un kit desde cero.', ['Comprueba la instalación', 'Verifica casquillo, red Wi‑Fi y pasarela. Si el regalo es una cámara, consulta el permiso de montaje y el coste de guardar las grabaciones.'], ['¿Para qué sirve un enchufe conectado?', 'Para cargas compatibles como una lámpara. No lo uses para arrancar aparatos de cocción o calefacción a distancia ni con temporizador.']],
    categories: 'Guías para elegir', picks: 'Selección de productos', unavailable: 'De momento no hay precios locales verificados bajo este límite. Las guías siguientes ayudan a elegir según el uso.',
    budgetQuestion: '¿Qué gastos cuentan para el presupuesto?', budgetAnswer: 'Suma los gastos de envío y los accesorios imprescindibles. Comprueba el total de la variante exacta antes de pagar.',
  },
}

const smallCategories = ['stations-meteo', 'eclairage-connecte', 'prises-connectees']
const cookingCategories = ['airfryers', 'multicuiseurs']
const smartCategories = ['eclairage-connecte', 'prises-connectees', 'cameras-exterieur']

export function christmasDetailGuides(lang: string) {
  if (!Object.hasOwn(copy, lang)) return []
  const locale = lang as DetailLocale
  const local = copy[locale]
  const hub = CHRISTMAS_GUIDES[locale]
  const cardList = (categories: readonly string[]): GiftGuideCard[] =>
    categories.flatMap((category) => hub.cards.find((card) => card.category === category) ?? [])
  const guide = (slug: string, title: string, intro: string, section: EditorialSection, faq: EditorialSection, categories: readonly string[], cap?: number) => ({
    lang: locale, slug: CHRISTMAS_PATH.slice(1) + '/' + slug, label: title, h1: title, metaTitle: title,
    metaDescription: fitDescription(intro, locale),
    intro, eventDateISO: hub.eventDateISO, categoriesTitle: local.categories, cards: cardList(categories),
    faq: [{ question: faq[0], answer: faq[1] }],
    selection: local.picks, fallback: local.unavailable, section, cap, categories,
  } satisfies GiftGuide & { selection: string; fallback: string; section: EditorialSection; cap?: number; categories: readonly string[] })
  return [
    ...CHRISTMAS_BUDGET_LIMITS.map((cap, index) => {
      const [heading, text] = local.budgets[index]
      const [intro, ...rest] = text.split(/(?<=\.)\s+/)
      const categories = cap <= 50 ? smallCategories : ['airfryers', 'multicuiseurs', 'aspirateurs-balais', 'cameras-exterieur']
      return guide('under-' + cap, local.budgetTitle(cap), intro, [heading, rest.join(' ') || text],
        [local.budgetQuestion, local.budgetAnswer], categories, cap)
    }),
    guide('home-cooks', ...local.kitchen, cookingCategories),
    guide('smart-home', ...local.smart, smartCategories),
  ]
}
