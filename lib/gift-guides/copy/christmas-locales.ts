import type { ChristmasGiftGuide, ChristmasLocale } from './christmas-gifts'
import type { GiftGuideCard } from '../types'

type AdditionalLocale = Exclude<ChristmasLocale, 'us' | 'en' | 'fr'>
const categories = ['prises-connectees', 'eclairage-connecte', 'stations-meteo', 'airfryers', 'multicuiseurs', 'aspirateurs-balais', 'cameras-exterieur'] as const
const caps = [30, 50, 100, 200] as const
type Copy = Omit<ChristmasGiftGuide, 'slug' | 'lang' | 'eventDateISO' | 'cards' | 'budgets'> & {
  currency: '€' | 'zł' | 'kr' | 'CA$'
  budgetPrefix: string
  criteria: readonly (readonly [string, string])[]
  ideas: readonly [string, string, string, string]
}

const copy: Record<AdditionalLocale, Copy> = {
  it: {
    label: 'Regali di Natale 2026', metaTitle: 'Regali di Natale 2026: idee per la casa',
    metaDescription: 'Regali di Natale per cucina, pulizia e casa smart. Scegli in base a chi riceve il regalo, al budget e alla consegna.',
    h1: 'Regali di Natale 2026 per la casa', intro: 'Pensa a una cosa che la persona fa già ogni settimana. Prima di comprare, verifica quanto spazio ha, quali accessori possiede e come potrà pulire il dispositivo.',
    categoriesTitle: 'Idee per chi riceve il regalo', budgetHeading: 'Idee per budget', currency: '€', budgetPrefix: 'Meno di',
    ideas: ['Una presa singola o una lampadina compatibile possono bastare. Calcola anche la consegna.', 'Per una stazione meteo semplice, controlla se le pile sono incluse.', 'Prima di scegliere un kit di illuminazione, calcola il costo di un’eventuale centralina.', 'Per una friggitrice compatta o una telecamera, controlla anche ricambi e costi ricorrenti.'],
    criteria: [
      ['Per chi vuole automatizzare una lampada', 'Controlla il carico ammesso e la presenza di un interruttore manuale.'],
      ['Per chi legge la sera', 'Controlla attacco, luminosità utile e compatibilità con il bridge.'],
      ['Per chi cura il giardino', 'Cerca un sensore esterno sostituibile e misura la distanza dal display.'],
      ['Per chi cucina per due', 'Confronta la superficie del cestello e lo spazio richiesto durante l’uso.'],
      ['Per chi prepara i pasti in anticipo', 'Controlla capienza, apertura del coperchio e guarnizioni di ricambio.'],
      ['Per chi ha animali', 'Valuta la facilità di pulizia della spazzola e la disponibilità dei filtri.'],
      ['Per chi vuole controllare l’ingresso', 'Prima verifica rete Wi-Fi, montaggio e costo della registrazione.'],
    ],
    deliveryHeading: 'Il regalo arriverà prima di Natale?', delivery: 'Inserisci il CAP del destinatario e controlla la data dell’offerta scelta prima di confermare l’ordine. Il tempo di transito dipende dall’indirizzo e dalla spedizione.',
    source: { label: 'Amazon Italia: tempo di transito', url: 'https://sellercentral.amazon.it/gp/help/external/G202169100' },
    faq: [{ question: 'I budget indicano i prezzi attuali?', answer: 'Sono tetti di spesa. Controlla il prezzo dell’articolo esatto, le spese di consegna e gli accessori indispensabili.' }],
  },
  de: {
    label: 'Weihnachtsgeschenke 2026', metaTitle: 'Weihnachtsgeschenke 2026 fürs Zuhause',
    metaDescription: 'Geschenkideen für Küche, Haushalt und Smart Home. Nach Budget auswählen und Liefertermin sowie Zubehörkosten prüfen.',
    h1: 'Geschenkideen zu Weihnachten 2026', intro: 'Ein gutes Geschenk passt zur Wohnung und zum Alltag. Prüfe bei smarten Geräten das vorhandene System und bei Küchengeräten die freie Stellfläche.',
    categoriesTitle: 'Geschenke nach Interessen', budgetHeading: 'Geschenkideen nach Budget', currency: '€', budgetPrefix: 'Unter',
    ideas: ['Eine einzelne smarte Steckdose für eine vorhandene Leuchte.', 'Eine einfache Wetterstation oder ein Leuchtmittel für die vorhandene Basis.', 'Eine kompakte Heißluftfritteuse oder ein einfacher Multikocher.', 'Einen Akkusauger oder eine Außenkamera vergleichen und laufende Kosten einplanen.'],
    criteria: [
      ['Für einfache Routinen', 'Smarter Zwischenstecker mit Schalter und passender Belastbarkeit.'],
      ['Für Leserinnen und Leser', 'Fassung, Helligkeit und vorhandene Zentrale prüfen.'],
      ['Für den Garten', 'Außensensor und Funkreichweite am geplanten Montageort vergleichen.'],
      ['Für kleine Haushalte', 'Bei der Heißluftfritteuse Korbfläche, Stellfläche und Reinigung prüfen.'],
      ['Fürs Vorkochen', 'Bei Multikochern Topfgröße, Deckelhöhe und Ersatzdichtungen vergleichen.'],
      ['Für Haushalte mit Haustieren', 'Eine leicht zu reinigende Bodendüse und verfügbare Filter wählen.'],
      ['Für den Eingangsbereich', 'WLAN, Montage und Speicherkosten vor dem Kamerakauf klären.'],
    ],
    deliveryHeading: 'Kommt das Geschenk vor Weihnachten an?', delivery: 'Gib die Postleitzahl ein und prüfe das Datum für das konkrete Angebot beim Bestellabschluss. Amazon zeigt eine voraussichtliche Lieferzeit auf der Angebotsseite und im Bestellvorgang.',
    source: { label: 'Amazon Deutschland zur voraussichtlichen Lieferzeit', url: 'https://sellercentral.amazon.de/gp/help/external/G202167920' },
    faq: [{ question: 'Sind die Beträge aktuelle Preise?', answer: 'Die Beträge sind Budgetgrenzen. Prüfe den Gesamtpreis mit Versand und notwendigem Zubehör für das gewählte Angebot.' }],
  },
  es: {
    label: 'Regalos de Navidad 2026', metaTitle: 'Regalos de Navidad 2026 para casa',
    metaDescription: 'Ideas de regalos para cocina, limpieza y hogar conectado. Decide el presupuesto y revisa la compatibilidad y la entrega.',
    h1: 'Regalos de Navidad 2026 para el hogar', intro: 'Elige pensando en lo que esa persona hace cada semana. Mide el espacio disponible y, si el regalo se conecta a internet, comprueba qué aplicación y red utiliza ya.',
    categoriesTitle: 'Un regalo según la persona', budgetHeading: 'Ideas según el presupuesto', currency: '€', budgetPrefix: 'Menos de',
    ideas: ['Un enchufe inteligente para programar una lámpara que ya usa.', 'Una estación meteorológica sencilla o una bombilla compatible.', 'Una freidora de aire compacta si dispone de encimera y sitio para abrir el cajón.', 'Un robot de cocina o aspirador de escoba, calculando el coste de los recambios.'],
    criteria: [
      ['Para automatizar una lámpara', 'Comprueba la carga máxima y que tenga botón manual.'],
      ['Para quien lee', 'Mira el casquillo, los lúmenes y si necesita un puente.'],
      ['Para quien cultiva plantas', 'Valora la cobertura entre el sensor exterior y la pantalla.'],
      ['Para cocinar para dos', 'Compara la superficie de la cesta y el espacio necesario alrededor de la freidora.'],
      ['Para preparar comidas con tiempo', 'Revisa la capacidad de la cubeta, la tapa y las juntas de repuesto.'],
      ['Para hogares con animales', 'Busca un rodillo desmontable y filtros fáciles de encontrar.'],
      ['Para vigilar la entrada', 'Comprueba dónde se coloca la cámara, la señal Wi-Fi y el coste de grabación.'],
    ],
    deliveryHeading: '¿Llegará antes de Navidad?', delivery: 'Introduce el código postal y revisa la fecha prevista de la oferta concreta antes de confirmar la compra. Si cambias de vendedor o de tipo de envío, vuelve a comprobarla.',
    source: { label: 'Amazon España: cálculo del plazo de entrega', url: 'https://sellercentral.amazon.es/help/hub/reference/external/G202167920?locale=es-es' },
    faq: [{ question: '¿Los presupuestos son precios actuales?', answer: 'Son límites de gasto. Comprueba el precio final del producto exacto con envío, accesorios y suscripciones necesarias.' }],
  },
  nl: {
    label: 'Kerstcadeaus 2026', metaTitle: 'Kerstcadeaus 2026 voor in huis',
    metaDescription: 'Kerstcadeaus op budget en gebruik, van slimme verlichting tot keukenapparaten. Controleer aansluiting, installatie en bezorging.',
    h1: 'Kerstcadeaus 2026 voor in huis', intro: 'Kijk eerst wat de ontvanger al gebruikt. Eén apparaat dat daarop aansluit, is vaak handiger dan een set waarvoor een nieuwe hub of app nodig is.',
    categoriesTitle: 'Een cadeau dat bij iemand past', budgetHeading: 'Ideeën per budget', currency: '€', budgetPrefix: 'Onder',
    ideas: ['Een losse slimme stekker voor een bestaande tafellamp.', 'Een eenvoudige weerzender of een passende slimme lamp.', 'Een compacte airfryer of een multicooker met een eenvoudig programma.', 'Een steelstofzuiger of buitencamera, met ruimte voor filters of opslag.'],
    criteria: [
      ['Voor een vaste lichtroutine', 'Let op het vermogen en een fysieke aan-uitknop.'],
      ['Voor wie graag leest', 'Kies de passende fitting en kijk hoeveel licht er nodig is.'],
      ['Voor de tuinliefhebber', 'Controleer het bereik van de buitensensor door de buitenmuur.'],
      ['Voor een klein huishouden', 'Vergelijk mandoppervlak en ruimte rond het toestel.'],
      ['Voor wie maaltijden voorbereidt', 'Bekijk de inhoud en de verkrijgbaarheid van reserveonderdelen.'],
      ['Voor wie huisdieren heeft', 'Een uitneembare borstel is nuttig bij haren in de rol.'],
      ['Voor zicht op de voordeur', 'Check bereik van wifi, montage en opslagkosten.'],
    ],
    deliveryHeading: 'Komt het cadeau vóór kerst?', delivery: 'Vul de postcode van de ontvanger in en controleer vlak vóór het bestellen de bezorgdatum voor de gekozen aanbieder.',
    faq: [{ question: 'Zijn dit actuele prijzen?', answer: 'De bedragen zijn budgetgrenzen. Controleer het totaal inclusief bezorging en accessoires voor je bestelt.' }],
  },
  pl: {
    label: 'Prezenty na święta 2026', metaTitle: 'Prezenty na święta 2026 do domu',
    metaDescription: 'Pomysły na prezenty do kuchni i domu. Ustal budżet, sprawdź zgodność z instalacją oraz termin dostawy.',
    h1: 'Prezenty na święta 2026 do domu', intro: 'Wybierz prezent do czynności, którą obdarowana osoba już wykonuje. Sprawdź miejsce na urządzenie, dostęp do gniazdka i zgodność z obecnym systemem.',
    categoriesTitle: 'Pomysły dla różnych osób', budgetHeading: 'Prezenty według budżetu', currency: 'zł', budgetPrefix: 'Do',
    ideas: ['Poszukaj drobnego akcesorium pasującego do posiadanego sprzętu.', 'Porównaj pojedyncze źródła światła albo gniazdka, uwzględniając dostawę.', 'Poszukaj prostej stacji pogodowej lub inteligentnego gniazdka bez centralki.', 'Porównaj proste urządzenia kuchenne lub kamerę bez obowiązkowego abonamentu.'],
    criteria: [
      ['Dla osoby automatyzującej światło', 'Sprawdź dopuszczalne obciążenie i ręczny przycisk.'],
      ['Dla miłośnika czytania', 'Dopasuj trzonek i jasność, sprawdź potrzebę centralki.'],
      ['Dla ogrodnika', 'Sprawdź zasięg nadajnika oraz dostęp do zapasowej sondy.'],
      ['Dla gotujących dla dwóch osób', 'Porównaj wymiary, powierzchnię kosza i mycie.'],
      ['Dla gotujących na zapas', 'Policz miejsce na otwartą pokrywę i sprawdź dostępność uszczelek.'],
      ['Dla opiekunów zwierząt', 'Wybierz szczotkę z wyjmowanym wałkiem i dostępne filtry.'],
      ['Dla chcących sprawdzić wejście', 'Sprawdź sygnał Wi-Fi, montaż i cenę zapisu nagrań.'],
    ],
    deliveryHeading: 'Czy przesyłka dotrze przed świętami?', delivery: 'Ustaw adres odbiorcy i sprawdź datę dostawy dla wybranej oferty tuż przed zamówieniem.',
    faq: [{ question: 'Czy kwoty są aktualnymi cenami?', answer: 'To limity budżetu. Sprawdź cenę końcową razem z wysyłką i potrzebnymi akcesoriami.' }],
  },
  sv: {
    label: 'Julklappar 2026', metaTitle: 'Julklappar 2026 för hemmet',
    metaDescription: 'Julklappstips för kök och smarta hem. Välj budget och kontrollera kompatibilitet, tillbehör och leveransdatum.',
    h1: 'Julklappar 2026 för hemmet', intro: 'Utgå från något mottagaren redan gör ofta. Kontrollera plats, eluttag och vad som behövs för att apparaten ska fungera från början.',
    categoriesTitle: 'Julklappar efter intresse', budgetHeading: 'Julklappar efter budget', currency: 'kr', budgetPrefix: 'Under',
    ideas: ['Sök efter ett litet tillbehör till en apparat som redan används.', 'Kontrollera ett enkelt lamptillbehör eller en reservdel innan du köper en hel uppsättning.', 'Jämför en enkel ljuskälla med ett tillbehör till mottagarens smarta hem.', 'Jämför en enkel väderstation eller en smart kontakt utan krav på ny hubb.'],
    criteria: [
      ['Till den som vill styra en lampa', 'Kontrollera lastgräns och fysisk strömbrytare.'],
      ['Till den som läser på kvällen', 'Jämför sockel, ljusstyrka och krav på brygga.'],
      ['Till trädgårdsintresserade', 'Kontrollera räckvidd och om utomhussensorn går att byta ut.'],
      ['Till den som lagar mat för två', 'Jämför korgens bottenyta och hur mycket plats apparaten tar.'],
      ['Till storkok', 'Kontrollera grytvolym, lockets höjd och tillgång till reservpackning.'],
      ['Till hem med djur', 'Leta efter en löstagbar borstvals och filter som går att köpa separat.'],
      ['Till den som vill se entrén', 'Kontrollera montering, wifi och kostnad för inspelningar.'],
    ],
    deliveryHeading: 'Hinner julklappen fram?', delivery: 'Ange mottagarens postnummer och kontrollera leveransdatum för den valda säljaren innan du beställer.',
    faq: [{ question: 'Visar budgeten aktuella priser?', answer: 'Beloppen är utgiftstak. Kontrollera det fulla priset med frakt och nödvändiga tillbehör.' }],
  },
  ca: {
    label: 'Christmas gifts 2026', metaTitle: 'Christmas gifts 2026 for Canadian homes',
    metaDescription: 'Canadian Christmas gift ideas by budget and recipient, with tips on winter delivery, kitchen space and compatible smart devices.',
    h1: 'Christmas gift ideas for Canadian homes in 2026',
    intro: 'Choose a gift that fits the recipient’s winter routine and household. Use Canadian-market appliances, and check tax and shipping before comparing the total with your spending limit.',
    categoriesTitle: 'Choose a gift by recipient', budgetHeading: 'Gift ideas by spending limit', currency: 'CA$', budgetPrefix: 'Under',
    ideas: ['Look for a smart plug or an accessory that fits a device they own.', 'Compare a basic indoor weather display and a compatible bulb.', 'Look at a small kitchen appliance that fits their counter and normal portions.', 'Compare multicookers, cordless vacuums or cameras, with replacement parts or storage in the budget.'],
    criteria: [
      ['For someone who schedules their lights', 'Pick a smart plug with a physical switch and a suitable load rating.'],
      ['For the winter reader', 'Check the bulb base and useful light level before choosing colour or scenes.'],
      ['For the gardener', 'Check the sensor’s specified operating temperature as well as range.'],
      ['For a small kitchen', 'Compare air fryer basket floor area and space needed with the drawer open.'],
      ['For the batch cook', 'Check the pot size, lid clearance and replacement sealing rings.'],
      ['For a household with pets', 'A removable brush roll and widely available filters simplify upkeep.'],
      ['For someone monitoring the entrance', 'Check Wi-Fi range, operating temperature and recording costs.'],
    ],
    deliveryHeading: 'Will it arrive before Christmas?', delivery: 'Set the recipient’s postal code before comparing offers, and recheck the estimated delivery date for the selected item before paying.',
    faq: [{ question: 'Are the budgets live prices?', answer: 'The amounts are spending limits. Check the total for the exact offer including taxes, delivery and required accessories.' }],
  },
}

function guide(lang: AdditionalLocale, { currency, budgetPrefix, criteria, ideas, ...text }: Copy): ChristmasGiftGuide {
  const cards: GiftGuideCard[] = categories.map((category, index) => {
    const [name, line] = criteria[index]
    return { category, name, line }
  })
  const budgets = (lang === 'it' ? [20, 30, 50, 100] : caps).map((cap, index) => ({
    label: budgetPrefix + ' ' + (currency === 'CA$' ? currency + cap : cap + ' ' + currency),
    idea: ideas[index],
  }))
  return { ...text, slug: 'christmas-gifts', lang, eventDateISO: '2026-12-25', cards, budgets }
}

export const additionalChristmasGuides: Record<AdditionalLocale, ChristmasGiftGuide> = {
  it: guide('it', copy.it),
  de: guide('de', copy.de),
  es: guide('es', copy.es),
  nl: guide('nl', copy.nl),
  pl: guide('pl', copy.pl),
  sv: guide('sv', copy.sv),
  ca: guide('ca', copy.ca),
}
