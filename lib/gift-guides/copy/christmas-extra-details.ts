import type { DetailCopy } from './christmas-detail'

export const CHRISTMAS_EXTRA_DETAILS = {
  us: {
    budgetTitle: (cap) => 'Christmas gift ideas under $' + cap,
    budgets: [
      ['Start with one useful item', 'A stand-alone room thermometer is an option for a shared desk. Read the display from arm’s length and check the battery type.'],
      ['Check the fixture before buying', 'For a table lamp, look for the socket code and the voltage on its label. Ask whether the recipient already has a dimmer before buying a bulb.'],
      ['Leave room for the rest of the kit', 'For a weather display, check whether the outdoor sensor and batteries are in the box. Consider how the sensor will be mounted where rain and direct sun reach it.'],
      ['Make room to use the gift', 'For a compact air fryer, measure the counter with the drawer fully open. Allow the clearance specified in the manual and buy the version intended for US outlets.'],
      ['Look at the cost of keeping it', 'For a stick vacuum, check how the brush roll comes out and whether the battery is replaceable. A camera may require a subscription to keep recordings.'],
    ],
    kitchen: ['Christmas gifts for US home cooks', 'Match the gift to a meal they make often. Check the portions they cook and the counter space they can leave clear.', ['Read the model label', 'Choose appliances intended for US outlets. Check the manual for ventilation clearances, then measure the space with a basket or lid open.'], ['What works for someone who cooks for one?', 'Look at the usable basket area or pot volume. A small appliance is worth considering if it replaces a task the recipient repeats during the week.']],
    smart: ['Christmas gifts for US smart-home fans', 'Ask which app or system they already use. A sensor or lamp that fits the setup can be easier to give than a hub.', ['Confirm the bulb base and network', 'Read the code on the existing bulb, check Wi-Fi coverage at the device and ask whether a separate hub is needed.'], ['Can I give a smart plug for the kitchen?', 'Choose a compatible lamp or another suitable load. Keep cooking or heating appliances off timer and remote-start setups.']],
    categories: 'Buying guides to compare', picks: 'Product selection', unavailable: 'No local price has been verified below this limit. Use the guides below to decide what to compare.',
    budgetQuestion: 'Does the cap include sales tax?', budgetAnswer: 'Use the rules of your exchange. Check the local price of the exact variant, shipping and any required extras before paying.',
  },
  ca: {
    budgetTitle: (cap) => 'Christmas gift ideas under CA$' + cap,
    budgets: [
      ['Choose a gift that works on its own', 'An indoor thermometer is handy for someone with a chilly office or spare room. Look for an angled display and batteries they can buy nearby.'],
      ['Fit a lamp they already own', 'Check the base, bulb dimensions and maximum wattage. If you cannot check their dimmer, a simple desk accessory is a safer gift.'],
      ['Check what will work outdoors in winter', 'Review the specified operating temperature of a weather sensor. Measure the route to the indoor display through walls and windows.'],
      ['Use the Canadian version', 'With a compact kitchen appliance, verify the local model number and electrical rating. Measure the counter with the drawer open and check the manual’s required clearance.'],
      ['Plan for a winter of use', 'For a vacuum, consider whether the brush is easy to clear of grit and hair. For a camera, check its outdoor rating and the annual cost of keeping recordings.'],
    ],
    kitchen: ['Christmas gifts for Canadian home cooks', 'Start with the recipient’s kitchen and weeknight routine. A small appliance can work well for a small household if it fits beside the appliances they use already.', ['Check the appliance sold in Canada', 'Confirm the local electrical rating, drawer or lid clearance and availability of a spare basket or seal. Check the seller’s delivery estimate for the recipient’s postal code.'], ['Is capacity the best way to compare?', 'Compare the dimensions of the usable basket or pot and which parts can be washed easily. The stated capacity alone says little about cleanup.']],
    smart: ['Christmas gifts for Canadian smart homes', 'A compatible lamp or sensor is a practical gift when you know what the recipient uses. Ask whether they can mount anything outside or add a new hub.', ['Check the fitting and weather rating', 'Confirm the lamp base or socket type. For outdoor gear, check its specified temperature range and Wi-Fi coverage at the actual mounting point.'], ['What if they rent?', 'Look for a reversible setup such as a compatible bulb or a freestanding sensor. A fixed camera or rewiring may need permission.']],
    categories: 'Canadian buying guides', picks: 'Product selection', unavailable: 'No Canadian price has been verified below this limit. The guides below help you shortlist options.',
    budgetQuestion: 'Which total should I compare?', budgetAnswer: 'Check the exact variant in Canadian dollars and include tax for the recipient’s province, delivery and required accessories if they count toward the cap.',
  },
  nl: {
    budgetTitle: (cap) => 'Kerstcadeau-ideeën onder €' + cap,
    budgets: [
      ['Kies iets dat direct werkt', 'Voor een bureau is een losse thermometer met grote cijfers handig. Controleer of er batterijen bij zitten en of het scherm schuin leesbaar blijft.'],
      ['Begin bij de lamp die er al staat', 'Bekijk de fitting en de beschikbare ruimte onder de kap. Kies alleen een slimme lamp als die met de bestaande app of bridge werkt.'],
      ['Tel ontbrekende onderdelen mee', 'Kijk bij een weerstation of een buitensensor is inbegrepen. Meet het traject naar het display door muren en ramen in plaats van alleen het bereik op de doos te vergelijken.'],
      ['Meet de vrije ruimte op het aanrecht', 'Meet bij een airfryer ook de ruimte voor de uitgetrokken lade. Controleer de vrije ruimte die de handleiding rond het apparaat voorschrijft.'],
      ['Vergelijk de kosten van onderhoud', 'Kijk bij een steelstofzuiger of filters en accu los verkrijgbaar zijn. Controleer bij een camera de prijs van een jaar opslag.'],
    ],
    kitchen: ['Kerstcadeaus voor thuiskoks', 'Kies voor een handeling die de ontvanger vaak doet. Denk aan twee porties klaarmaken of een maaltijd vooraf bereiden.', ['Meet met de lade of het deksel open', 'Controleer of de onderdelen in de vaatwasser mogen en of een mandje of afdichting los verkrijgbaar is.'], ['Wat past in een kleine keuken?', 'Een apparaat is vooral nuttig als het makkelijk te pakken, schoon te maken en terug te zetten is.']],
    smart: ['Kerstcadeaus voor een slim huis', 'Vraag welke app, hub of slimme lamp er al is. Eén passend accessoire is vaak direct bruikbaar.', ['Controleer de aansluiting en ontvangst', 'Noteer de fitting, wifi-dekking en eventuele bridge. Vraag voor een buitencamera waar die mag hangen.'], ['Waarvoor gebruik je een slimme stekker?', 'Gebruik hem voor geschikte apparaten zoals een lamp. Start kook- of verwarmingstoestellen nooit op afstand of met een timer.']],
    categories: 'Keuzehulpen', picks: 'Productselectie', unavailable: 'Er is momenteel geen lokale prijs onder deze grens geverifieerd. Vergelijk de mogelijkheden met de keuzehulpen hieronder.',
    budgetQuestion: 'Wat telt mee voor het budget?', budgetAnswer: 'Tel verzending en noodzakelijke accessoires mee als die binnen het afgesproken bedrag vallen. Controleer de prijs van de exacte uitvoering.',
  },
  pl: {
    budgetTitle: (cap) => 'Pomysły na prezenty świąteczne do ' + cap + ' zł',
    budgets: [
      ['Prezent bez dodatkowej konfiguracji', 'Do biura pasuje prosty termometr z czytelnym ekranem. Sprawdź rodzaj baterii i czy są w zestawie.'],
      ['Sprawdź lampę przed zakupem żarówki', 'Odczytaj oznaczenie gwintu i sprawdź, czy pod kloszem jest dość miejsca. Przy ściemniaczu potrzebna jest zgodna żarówka.'],
      ['Sprawdź, co jest w pudełku', 'Przy stacji pogodowej ustal, czy czujnik zewnętrzny jest w komplecie. Oceń zasięg od miejsca montażu do wyświetlacza przez ściany.'],
      ['Zmierz wolne miejsce w kuchni', 'Przy frytkownicy zmierz miejsce z wysuniętym koszem. Sprawdź w instrukcji wymaganą przestrzeń wokół urządzenia.'],
      ['Uwzględnij koszty po zakupie', 'Przy odkurzaczu sprawdź dostępność filtrów i akumulatorów. Przy kamerze dolicz roczny koszt przechowywania nagrań.'],
    ],
    kitchen: ['Prezenty świąteczne dla osób, które lubią gotować', 'Wybierz przedmiot do potraw przygotowywanych co tydzień. Zwróć uwagę na wielkość porcji i dostępny blat.', ['Sprawdź wymiary podczas użytkowania', 'Zmierz przestrzeń z wysuniętym koszem lub otwartą pokrywą. Zobacz, które części można włożyć do zmywarki.'], ['Co wybrać do małej kuchni?', 'Postaw na sprzęt, który zastąpi częstą czynność i da się schować bez przestawiania całej szafki.']],
    smart: ['Prezenty świąteczne do inteligentnego domu', 'Dowiedz się, z jakiej aplikacji korzysta obdarowana osoba. Zgodny czujnik może być łatwiejszy do podłączenia niż osobna centrala.', ['Sprawdź instalację', 'Sprawdź gwint, zasięg Wi-Fi i konieczność użycia mostka. Przy kamerze ustal koszt zapisu i miejsce montażu.'], ['Do czego nadaje się inteligentne gniazdko?', 'Do zgodnych odbiorników, na przykład lampy. Nie używaj go do zdalnego ani zaplanowanego włączania urządzeń grzewczych i kuchennych.']],
    categories: 'Poradniki zakupowe', picks: 'Wybrane produkty', unavailable: 'Brakuje zweryfikowanej ceny w polskiej ofercie poniżej tej kwoty. Poniższe poradniki pomogą w wyborze.',
    budgetQuestion: 'Co doliczyć do limitu?', budgetAnswer: 'Uwzględnij dostawę i potrzebne akcesoria, jeśli wchodzą w uzgodniony limit. Sprawdź cenę dokładnego wariantu przed płatnością.',
  },
  sv: {
    budgetTitle: (cap) => 'Julklappsidéer under ' + cap + ' kr',
    budgets: [
      ['Enkel att använda direkt', 'En fristående termometer kan passa skrivbordet eller gästrummet. Kontrollera batterityp och att siffrorna syns från sittplatsen.'],
      ['Utgå från en befintlig lampa', 'Läs sockelkoden på den gamla lampan och mät platsen under skärmen. Kontrollera även att den nya lampan fungerar med en eventuell dimmer.'],
      ['Kontrollera hela paketet', 'För en väderstation, se om utegivaren och dess batterier ingår. Placeringen behöver fungera även med stängda fönster.'],
      ['Mät före köpet', 'För en airfryer behöver du mäta med korgen utdragen. Lämna det utrymme för ventilation som anges i manualen.'],
      ['Räkna på reservdelarna', 'Se om filter och batterier till en skaftdammsugare går att köpa separat. För en kamera kan lagringskostnaden påverka budgeten.'],
    ],
    kitchen: ['Julklappar till hemmakockar', 'Utgå från en vanlig vardagsrätt och hur många portioner mottagaren lagar. Mät sedan den lediga bänkskivan.', ['Öppna locket innan du bedömer måtten', 'Kontrollera höjden när locket är öppet och djupet när korgen är utdragen. Ta reda på om reservdelar går att köpa.'], ['Vad passar ett litet kök?', 'Välj något som förenklar en vanlig uppgift och som är lätt att förvara och diska.']],
    smart: ['Julklappar till det smarta hemmet', 'Fråga vilket system mottagaren redan använder. En kompatibel sensor eller lampa brukar kräva mindre installation än en ny hubb.', ['Kontrollera nät och fäste', 'Kontrollera sockel, wifi-täckning och om en brygga behövs. För en kamera, kontrollera plats och kostnad för inspelningar.'], ['Vad kan ett smart uttag styra?', 'Använd det för lämpliga apparater som en kompatibel lampa. Starta inte köks- eller värmeapparater på distans eller med timer.']],
    categories: 'Köpguider', picks: 'Produkturval', unavailable: 'Inget lokalt pris under gränsen har verifierats. Köpguiderna nedan hjälper dig att jämföra alternativen.',
    budgetQuestion: 'Vad ingår i budgeten?', budgetAnswer: 'Räkna med frakt och nödvändiga tillbehör om de ingår i den överenskomna gränsen. Kontrollera totalpriset för rätt variant.',
  },
} satisfies Record<'us' | 'ca' | 'nl' | 'pl' | 'sv', DetailCopy>
