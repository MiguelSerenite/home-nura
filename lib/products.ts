// Static air fryer catalog with Amazon affiliate links.
//
// No Amazon product images and no displayed prices: the Amazon Associates
// Operating Agreement only allows them through Amazon's product API, which
// the account cannot use yet. Cards show the manufacturer's official photo
// (data/product-images.json) or a neutral visual (category icon, brand,
// model): see lib/product-visual.ts.

import { amazonProductUrl } from '@/lib/amazon'
import { resolveLang } from '@/lib/i18n'
import { productPhoto } from '@/lib/product-images'
import { productVisual } from '@/lib/product-visual'
import { catalogListing, isNorthAmericanMarket, marketBrand, marketModelUrl } from '@/lib/market-models'

export interface StaticProduct {
  title: Record<string, string>
  /**
   * Reference price per locale, used only to sort products into budget
   * tiers (quiz, article fill-ins) and as the click analytics value.
   * Never rendered.
   */
  priceNumeric: Record<string, number>
  asin: string
  /** Brand as printed on the product visual (the title starts with it). */
  brand: string
  badge?: Record<string, string>
  nuraScore: number
  capacity: string
  bestFor: Record<string, string>
  pros: Record<string, string[]>
  cons: Record<string, string[]>

  // -------------------------------------------------------------------
  // European differentiator fields — Phase Y scaffold.
  //
  // All optional. A product without any of these still renders
  // correctly on every page (the surfaces that display them degrade
  // gracefully). These get populated product-by-product as editorial
  // reviews land, not in one big migration.
  //
  // Why these eight specifically: together they're the "only on a
  // European smart-home site" moat. US-centric affiliate reviews
  // don't talk about annual energy cost in euros, DSGVO posture,
  // or whether the thing survives a cloud outage. We do. That's
  // the EEAT argument.
  // -------------------------------------------------------------------

  /** Estimated annual energy cost in euros, at typical household usage. */
  annualEnergyCostEur?: number
  /** Official EU energy label class, where one exists (A, B, C, D, E, F, G). */
  euEnergyLabel?: 'A' | 'B' | 'C' | 'D' | 'E' | 'F' | 'G'
  /** GDPR posture score 0-10 (10 = no cloud dependency, no tracking, EU data residency). */
  gdprScore?: number
  /** Free-text GDPR notes per locale (e.g. "cloud obligatoire, données hors UE"). */
  gdprNotes?: Record<string, string>
  /** Does the core product work if internet / cloud goes down? */
  worksOffline?: boolean
  /** Ships with EU-compatible plug (type C/E/F) out of the box? */
  euPlugCompatible?: boolean
  /** Which Amazon marketplaces currently list this ASIN. Used to hide "buy" on unsupported locales. */
  availableMarketplaces?: readonly ('fr' | 'de' | 'en' | 'es' | 'it' | 'nl')[]
  /** Certified Matter / Thread compatible (for relevant smart-home categories). */
  matterCompatible?: boolean
}

export const staticProducts: StaticProduct[] = [
  {
    // 1. Ninja Foodi MAX Double Stack XL 9.5L
    asin: 'B0CZPJ1HFP',
    brand: 'Ninja',
    title: {
      fr: 'Ninja Foodi MAX Double Stack XL Air Fryer - 9.5L',
      de: 'Ninja Foodi MAX Double Stack XL Heißluftfritteuse - 9.5L',
      en: 'Ninja Foodi MAX Double Stack XL Air Fryer - 9.5L',
      es: 'Freidora de aire Ninja Foodi MAX Double Stack XL 9,5 L',
      it: 'Ninja Foodi MAX Double Stack XL, friggitrice ad aria - 9,5 L',
      nl: 'Ninja Foodi MAX Double Stack XL Air Fryer - 9.5L',
      pl: 'Ninja Foodi MAX Double Stack XL Air Fryer - 9.5L',
      sv: 'Ninja Foodi MAX Double Stack XL airfryer - 9.5L',
      us: 'Ninja Foodi MAX Double Stack XL Air Fryer - 9.5L',
      ca: 'Ninja Foodi MAX Double Stack XL Air Fryer - 9.5L',
    },
    priceNumeric: { fr: 229.99, de: 229.99, en: 229.99, es: 229.99, it: 229.99, nl: 229.99, pl: 229.99, sv: 229.99, us: 229.99, ca: 229.99 },
    badge: {
      fr: 'Choix N°1', de: 'Beste Wahl', en: 'Top Pick',
      es: 'Nuestra favorita', it: 'La nostra scelta', nl: 'Beste keuze', pl: 'Wybór nr 1', sv: 'Toppval', us: 'Best overall', ca: 'Top Pick',
    },
    nuraScore: 9.4,
    capacity: '9.5L',
    bestFor: {
      fr: 'Familles nombreuses', en: 'Large families', de: 'Große Familien',
      es: 'Familias numerosas', it: 'Famiglie numerose', nl: 'Grote gezinnen', pl: 'Duże rodziny', sv: 'Storfamiljer', us: 'Large families', ca: 'Large families',
    },
    pros: {
      fr: ['Double tiroir empilable 9.5L', 'Cuisson ultra-homogène', '6 modes de cuisson'],
      en: ['Two stacked drawers (9.5 L)', 'Very even cooking', '6 cooking modes'],
      de: ['Zwei gestapelte Schubladen, 9,5 L', 'Sehr gleichmäßiges Garen', '6 Garfunktionen'],
      es: ['Doble cajón apilable de 9,5 L', 'Cocción muy uniforme', '6 modos de cocción'],
      it: ['Doppio cestello impilabile da 9,5 L', 'Cottura molto uniforme', '6 modalità di cottura'],
      nl: ['Twee stapelbare lades (9,5 l)', 'Zeer gelijkmatig resultaat', '6 bereidingsfuncties'],
      pl: ['Dwie piętrowe szuflady, łącznie 9,5 l', 'Równomierne smażenie i pieczenie', '6 trybów pracy'],
      sv: ['Två staplade lådor, 9,5 liter', 'Mycket jämn tillagning', '6 tillagningslägen'],
      us: ['Two stacked drawers, 10 qt (9.5 L)', 'Ultra-even cooking', '6 cooking modes'],
      ca: ['Dual stackable drawers (9.5 L)', 'Ultra-even cooking', '6 cooking modes'],
    },
    cons: {
      fr: ['Prix élevé', 'Encombrant'], en: ['Expensive', 'Bulky'],
      de: ['Hoher Preis', 'Sperrig'], es: ['Precio alto', 'Ocupa bastante espacio'],
      it: ['Prezzo elevato', 'Ingombrante'], nl: ['Hoge prijs', 'Neemt veel ruimte in'], pl: ['Wysoka cena', 'Duże gabaryty'], sv: ['Högt pris', 'Skrymmande'], us: ['Pricey', 'Bulky'], ca: ['High price', 'Bulky'],
    },
  },
  {
    // 2. Philips Airfryer 3000 Series XL 6.2L
    asin: 'B0D9S9Y16Y',
    brand: 'Philips',
    title: {
      fr: 'Philips Airfryer Série 3000 XL - 6.2L',
      de: 'Philips Airfryer Serie 3000 XL - 6.2L',
      en: 'Philips Airfryer 3000 Series XL - 6.2L',
      es: 'Philips Airfryer Serie 3000 XL 6,2 L',
      it: 'Philips Airfryer Serie 3000 XL - 6,2 L',
      nl: 'Philips Airfryer 3000 Series XL - 6.2L',
      pl: 'Philips Airfryer 3000 Series XL - 6.2L',
      sv: 'Philips Airfryer 3000 Series XL - 6.2L',
      us: 'Philips Airfryer 3000 Series XL - 6.2L',
      ca: 'Philips Airfryer 3000 Series XL - 6.2L',
    },
    priceNumeric: { fr: 119.99, de: 119.99, en: 99.99, es: 109.99, it: 119.99, nl: 109.99, pl: 119.99, sv: 119.99, us: 99.99, ca: 99.99 },
    nuraScore: 8.7,
    capacity: '6.2L',
    bestFor: {
      fr: 'Rapport qualité-prix', en: 'Value for money', de: 'Preis-Leistungs-Tipp',
      es: 'Relación calidad-precio', it: 'Rapporto qualità-prezzo', nl: 'Goede prijs-kwaliteitverhouding', pl: 'Dobry stosunek jakości do ceny', sv: 'Prisvärdhet', us: 'Value for the money', ca: 'Value for money',
    },
    pros: {
      fr: ['Technologie RapidAir Plus', 'Fenêtre de cuisson', '16 modes de cuisson'],
      en: ['RapidAir Plus technology', 'Viewing window', '16 cooking modes'],
      de: ['RapidAir-Plus-Technologie', 'Sichtfenster', '16 Garmethoden'],
      es: ['Tecnología RapidAir Plus', 'Ventana para ver los alimentos', '16 modos de cocción'],
      it: ['Tecnologia RapidAir Plus', 'Finestra trasparente', '16 modalità di cottura'],
      nl: ['RapidAir Plus-technologie', 'Kijkvenster', '16 bereidingsfuncties'],
      pl: ['Technologia RapidAir Plus', 'Okienko podglądu', '16 trybów pracy'],
      sv: ['RapidAir Plus-teknik', 'Tittfönster', '16 tillagningssätt'],
      us: ['RapidAir Plus technology', 'Viewing window', '16 cooking methods'],
      ca: ['RapidAir Plus technology', 'Cooking window', '16 cooking methods'],
    },
    cons: {
      fr: ['Panier unique', 'Pas de Wi-Fi'], en: ['Single basket', 'No Wi-Fi'],
      de: ['Einzelkorb', 'Kein WLAN'], es: ['Una sola cesta', 'Sin wifi'],
      it: ['Cestello singolo', 'Senza Wi-Fi'], nl: ['Eén mand', 'Geen wifi'], pl: ['Jeden kosz', 'Brak Wi-Fi'], sv: ['Bara en korg', 'Inget wifi'], us: ['Single basket', 'No Wi-Fi'], ca: ['Single basket', 'No Wi-Fi'],
    },
  },
  {
    // 3. Cosori Dual Blaze Smart 6.4L
    asin: 'B0FPWSDF86',
    brand: 'Cosori',
    title: {
      fr: 'Cosori Dual Blaze Smart Air Fryer - 6.4L',
      de: 'Cosori Dual Blaze Smart Air Fryer - 6.4L',
      en: 'Cosori Dual Blaze Smart Air Fryer - 6.4L',
      es: 'Freidora de aire Cosori Dual Blaze 6,4 L',
      it: 'Cosori Dual Blaze, friggitrice ad aria smart - 6,4 L',
      nl: 'Cosori Dual Blaze Smart Air Fryer - 6.4L',
      pl: 'Cosori Dual Blaze Smart Air Fryer - 6.4L',
      sv: 'Cosori Dual Blaze smart airfryer - 6.4L',
      us: 'Cosori Dual Blaze Smart Air Fryer - 6.4L',
      ca: 'Cosori Dual Blaze Smart Air Fryer - 6.4L',
    },
    priceNumeric: { fr: 139.99, de: 139.99, en: 119.99, es: 129.99, it: 139.99, nl: 129.99, pl: 139.99, sv: 139.99, us: 119.99, ca: 119.99 },
    nuraScore: 8.9,
    capacity: '6.4L',
    bestFor: {
      fr: 'Cuisson intelligente', en: 'Smart cooking', de: 'Geführtes Kochen mit App',
      es: 'Cocción inteligente', it: 'Cottura intelligente', nl: 'Slim koken', pl: 'Smażenie sterowane z aplikacji', sv: 'Smart matlagning', us: 'Smart cooking', ca: 'Smart cooking',
    },
    pros: {
      fr: ['Double résistance haut/bas', 'App VeSync (Wi-Fi)', 'Pas besoin de secouer'],
      en: ['Top and bottom heating elements', 'VeSync app (Wi-Fi)', 'No shaking needed'],
      de: ['Heizelemente oben und unten', 'VeSync-App (WLAN)', 'Kein Schütteln nötig'],
      es: ['Doble resistencia (arriba y abajo)', 'App VeSync (wifi)', 'No hace falta agitar la cesta'],
      it: ['Doppia resistenza sopra/sotto', 'App VeSync (Wi-Fi)', 'Non serve scuotere il cestello'],
      nl: ['Verwarmingselement boven en onder', 'VeSync-app (wifi)', 'Schudden is niet nodig'],
      pl: ['Podwójna grzałka (góra i dół)', 'Aplikacja VeSync (Wi-Fi)', 'Nie trzeba potrząsać koszem'],
      sv: ['Värmeelement upptill och nedtill', 'Appen VeSync (wifi)', 'Maten behöver inte skakas'],
      us: ['Dual top/bottom heating', 'VeSync app (Wi-Fi)', 'No shaking needed'],
      ca: ['Dual top/bottom heating', 'VeSync app (Wi-Fi)', 'No shaking needed'],
    },
    cons: {
      fr: ['Un seul tiroir', 'Démarrage uniquement sur l\'appareil'], en: ['Single drawer', 'Can only be started from the air fryer itself'],
      de: ['Nur ein Korb', 'Start nur am Gerät'], es: ['Un solo cajón', 'Solo se pone en marcha desde el aparato'],
      it: ['Un solo cestello', 'Avvio solo dal pannello comandi'], nl: ['Eén lade', 'Starten kan alleen op het apparaat zelf'], pl: ['Tylko jedna szuflada', 'Uruchamianie tylko z panelu urządzenia'], sv: ['Bara en låda', 'Kan bara startas på apparaten'], us: ['Single drawer', 'Cooking can only be started on the unit'], ca: ['Single drawer', 'Cooking can only be started on the unit'],
    },
  },
  {
    // 4. Tefal ActiFry Genius XL 2in1 (YV970815 / YV9708)
    asin: 'B07W1JDFH3',
    brand: 'Tefal',
    title: {
      fr: 'Tefal ActiFry Genius XL 2in1 - 1.7kg',
      de: 'Tefal ActiFry Genius XL 2in1 - 1.7kg',
      en: 'Tefal ActiFry Genius XL 2in1 - 1.7kg',
      es: 'Tefal ActiFry Genius XL 2in1 1,7 kg',
      it: 'Tefal ActiFry Genius XL 2in1 - 1,7 kg',
      nl: 'Tefal ActiFry Genius XL 2in1 - 1.7kg',
      pl: 'Tefal ActiFry Genius XL 2in1 - 1.7kg',
      sv: 'Tefal ActiFry Genius XL 2in1 - 1.7kg',
      us: 'Tefal ActiFry Genius XL 2in1 - 1.7kg',
      ca: 'Tefal ActiFry Genius XL 2in1 - 1.7kg',
    },
    priceNumeric: { fr: 199.99, de: 209.99, en: 179.99, es: 189.99, it: 199.99, nl: 199.99, pl: 199.99, sv: 199.99, us: 179.99, ca: 179.99 },
    nuraScore: 8.2,
    capacity: '1.7kg',
    bestFor: {
      fr: 'Cuisson sans surveillance', en: 'Hands-off cooking', de: 'Kochen ohne Danebenstehen',
      es: 'Cocinar sin estar pendiente', it: 'Cottura senza pensieri', nl: 'Koken zonder omkijken', pl: 'Smażenie bez pilnowania', sv: 'Matlagning utan tillsyn', us: 'Hands-free cooking', ca: 'Hands-free cooking',
    },
    pros: {
      fr: ['Pale de brassage auto', '2 zones de cuisson', '9 programmes automatiques'],
      en: ['Auto-stirring paddle', '2 cooking zones', '9 automatic programmes'],
      de: ['Automatischer Rührarm', '2 Garzonen', '9 Automatikprogramme'],
      es: ['Pala mezcladora automática', '2 zonas de cocción', '9 programas automáticos'],
      it: ['Pala mescolatrice automatica', '2 zone di cottura', '9 programmi automatici'],
      nl: ['Automatische roerspatel', '2 bereidingszones', '9 automatische programma’s'],
      pl: ['Automatyczna łopatka mieszająca', '2 strefy pieczenia', '9 programów automatycznych'],
      sv: ['Automatisk omrörningsarm', '2 tillagningszoner', '9 automatprogram'],
      us: ['Auto-stirring paddle', '2 cooking zones', '9 automatic programs'],
      ca: ['Auto-stirring paddle', '2 cooking zones', '9 automatic programs'],
    },
    cons: {
      fr: ['Prix premium', 'Pas de Wi-Fi'], en: ['Premium price', 'No Wi-Fi'],
      de: ['Hoher Preis', 'Kein WLAN'], es: ['Precio de gama alta', 'Sin wifi'],
      it: ['Prezzo da fascia alta', 'Senza Wi-Fi'], nl: ['Prijzig', 'Geen wifi'], pl: ['Cena premium', 'Brak Wi-Fi'], sv: ['Högt pris', 'Inget wifi'], us: ['Premium price', 'No Wi-Fi'], ca: ['Premium price', 'No Wi-Fi'],
    },
  },
  {
    // 5. Xiaomi Smart Air Fryer Pro 4L (BHR6943EU)
    asin: 'B0BQNDGJRV',
    brand: 'Xiaomi',
    title: {
      fr: 'Xiaomi Smart Air Fryer Pro 4L',
      de: 'Xiaomi Smart Air Fryer Pro 4L',
      en: 'Xiaomi Smart Air Fryer Pro 4L',
      es: 'Xiaomi Smart Air Fryer Pro 4L',
      it: 'Xiaomi Smart Air Fryer Pro 4L',
      nl: 'Xiaomi Smart Air Fryer Pro 4L',
      pl: 'Xiaomi Smart Air Fryer Pro 4L',
      sv: 'Xiaomi Smart Air Fryer Pro 4L',
      us: 'Xiaomi Smart Air Fryer Pro 4L',
      ca: 'Xiaomi Smart Air Fryer Pro 4L',
    },
    priceNumeric: { fr: 79.99, de: 79.99, en: 69.99, es: 74.99, it: 79.99, nl: 74.99, pl: 79.99, sv: 79.99, us: 69.99, ca: 69.99 },
    badge: {
      fr: 'Meilleur Prix', de: 'Preis-Leistungs-Tipp', en: 'Best Value',
      es: 'Mejor precio', it: 'Miglior rapporto qualità-prezzo', nl: 'Beste prijs', pl: 'Najlepsza cena', sv: 'Mest prisvärd', us: 'Best value', ca: 'Best Value',
    },
    nuraScore: 8.0,
    capacity: '4L',
    bestFor: {
      fr: 'Petit budget', en: 'Tight budgets', de: 'Kleines Budget',
      es: 'Presupuesto ajustado', it: 'Budget contenuto', nl: 'Klein budget', pl: 'Mały budżet', sv: 'Liten budget', us: 'Small budgets', ca: 'Budget pick',
    },
    pros: {
      fr: ['Fenêtre de cuisson', 'App Xiaomi Home (Wi-Fi)', 'Design compact'],
      en: ['Viewing window', 'Xiaomi Home app (Wi-Fi)', 'Compact design'],
      de: ['Sichtfenster', 'Xiaomi-Home-App (WLAN)', 'Kompaktes Design'],
      es: ['Ventana para ver los alimentos', 'App Xiaomi Home (wifi)', 'Diseño compacto'],
      it: ['Finestra trasparente', 'App Xiaomi Home (Wi-Fi)', 'Design compatto'],
      nl: ['Kijkvenster', 'Xiaomi Home-app (wifi)', 'Compact formaat'],
      pl: ['Okienko podglądu', 'Aplikacja Xiaomi Home (Wi-Fi)', 'Kompaktowe wymiary'],
      sv: ['Tittfönster', 'Appen Xiaomi Home (wifi)', 'Kompakt design'],
      us: ['Viewing window', 'Xiaomi Home app (Wi-Fi)', 'Compact design'],
      ca: ['Cooking window', 'Xiaomi Home app (Wi-Fi)', 'Compact design'],
    },
    cons: {
      fr: ['Capacité limitée 4L', 'Pas de double panier'],
      en: ['Small 4 L capacity', 'No dual basket'],
      de: ['Nur 4 L Fassungsvermögen', 'Keine Doppelkammer'],
      es: ['Capacidad limitada (4 L)', 'Sin doble cesta'],
      it: ['Capacità limitata (4 L)', 'Senza doppio cestello'],
      nl: ['Beperkte inhoud (4 l)', 'Geen tweede mand'],
      pl: ['Pojemność tylko 4 l', 'Brak drugiego kosza'],
      sv: ['Begränsad volym, 4 liter', 'Ingen dubbelkorg'],
      us: ['Small 4.2 qt (4 L) capacity', 'No dual basket'],
      ca: ['Limited 4L capacity', 'No dual basket'],
    },
  },
  {
    // 6. Ninja Foodi FlexDrawer 10.4L
    asin: 'B0CFL49C1J',
    brand: 'Ninja',
    title: {
      fr: 'Ninja Foodi FlexDrawer 10.4L Double Zone',
      de: 'Ninja Foodi FlexDrawer 10.4L Dual Zone',
      en: 'Ninja Foodi FlexDrawer 10.4L Dual Zone',
      es: 'Ninja Foodi FlexDrawer 10,4 L de doble zona',
      it: 'Ninja Foodi FlexDrawer 10,4 L Dual Zone',
      nl: 'Ninja Foodi FlexDrawer 10.4L Dual Zone',
      pl: 'Ninja Foodi FlexDrawer 10.4L Dual Zone',
      sv: 'Ninja Foodi FlexDrawer 10.4L Dual Zone',
      us: 'Ninja Foodi FlexDrawer 10.4L Dual Zone',
      ca: 'Ninja Foodi FlexDrawer 10.4L Dual Zone',
    },
    priceNumeric: { fr: 249.99, de: 249.99, en: 219.99, es: 239.99, it: 249.99, nl: 239.99, pl: 249.99, sv: 249.99, us: 219.99, ca: 219.99 },
    badge: {
      fr: 'Premium', de: 'Premium', en: 'Premium',
      es: 'Gama alta', it: 'Top di gamma', nl: 'Premium', pl: 'Premium', sv: 'Premium', us: 'Upgrade pick', ca: 'Premium',
    },
    nuraScore: 9.2,
    capacity: '10.4L',
    bestFor: {
      fr: 'Polyvalence maximale', en: 'Maximum versatility', de: 'Maximale Vielseitigkeit',
      es: 'Máxima versatilidad', it: 'Massima versatilità', nl: 'Maximale veelzijdigheid', pl: 'Maksymalna wszechstronność', sv: 'Maximal mångsidighet', us: 'Maximum versatility', ca: 'Maximum versatility',
    },
    pros: {
      fr: ['Tiroir flexible 10.4L', 'Mode MegaZone', 'Double zone indépendante'],
      en: ['Flexible 10.4 L drawer', 'MegaZone mode', 'Two independent zones'],
      de: ['Flexible 10,4-L-Schublade', 'MegaZone-Modus', 'Zwei unabhängige Garzonen'],
      es: ['Cajón flexible de 10,4 L', 'Modo MegaZone', 'Dos zonas independientes'],
      it: ['Cassetto modulabile da 10,4 L', 'Modalità MegaZone', 'Due zone indipendenti'],
      nl: ['Flexibele lade van 10,4 liter', 'MegaZone-stand', 'Twee zones, apart te regelen'],
      pl: ['Dzielona szuflada 10,4 l', 'Tryb MegaZone', 'Dwie niezależne strefy'],
      sv: ['Flexibel låda på 10,4 liter', 'MegaZone-läge', 'Två oberoende zoner'],
      us: ['Flexible 11 qt (10.4 L) drawer', 'MegaZone mode', 'Two independent zones'],
      ca: ['Flexible 10.4L drawer', 'MegaZone mode', 'Independent dual zone'],
    },
    cons: {
      fr: ['Prix premium', 'Très encombrant'], en: ['Premium price', 'Very bulky'],
      de: ['Hoher Preis', 'Sehr sperrig'], es: ['Precio de gama alta', 'Ocupa mucho espacio'],
      it: ['Prezzo da fascia alta', 'Molto ingombrante'], nl: ['Prijzig', 'Neemt erg veel ruimte in'], pl: ['Cena premium', 'Bardzo duże gabaryty'], sv: ['Högt pris', 'Mycket skrymmande'], us: ['Premium price', 'Very bulky'], ca: ['Premium price', 'Very bulky'],
    },
  },
  {
    // 7. Philips Airfryer Combi 7000 XXL Connected 8.3L (HD9876/90)
    asin: 'B0D67569TZ',
    brand: 'Philips',
    title: {
      fr: 'Philips Airfryer Combi XXL Connecté - 8.3L',
      de: 'Philips Airfryer Combi XXL Connected - 8.3L',
      en: 'Philips Airfryer Combi XXL Connected - 8.3L',
      es: 'Philips Airfryer Combi XXL Connected 8,3 L',
      it: 'Philips Airfryer Combi XXL Connected – 8,3 L',
      nl: 'Philips Airfryer Combi XXL Connected - 8.3L',
      pl: 'Philips Airfryer Combi XXL Connected - 8.3L',
      sv: 'Philips Airfryer Combi XXL Connected - 8.3L',
      us: 'Philips Airfryer Combi XXL Connected - 8.3L',
      ca: 'Philips Airfryer Combi XXL Connected - 8.3L',
    },
    priceNumeric: { fr: 349.99, de: 349.99, en: 299.99, es: 329.99, it: 349.99, nl: 339.99, pl: 349.99, sv: 349.99, us: 299.99, ca: 299.99 },
    nuraScore: 9.0,
    capacity: '8.3L',
    bestFor: {
      fr: 'Haut de gamme connecté', en: 'High-end smart cooking', de: 'Premium mit App',
      es: 'Gama alta con wifi', it: 'Top di gamma con app', nl: 'Topsegment met app', pl: 'Model z wyższej półki z Wi-Fi', sv: 'Uppkopplad premiummodell', us: 'High-end smart cooking', ca: 'Premium smart cooking',
    },
    pros: {
      fr: ['Technologie Rapid CombiAir', 'Sonde de cuisson incluse', 'App HomeID (Wi-Fi)'],
      en: ['Rapid CombiAir technology', 'Food probe included', 'HomeID app (Wi-Fi)'],
      de: ['Rapid-CombiAir-Technologie', 'Mit Garthermometer', 'HomeID-App (WLAN)'],
      es: ['Tecnología Rapid CombiAir', 'Sonda de cocción incluida', 'App HomeID (wifi)'],
      it: ['Tecnologia Rapid CombiAir', 'Sonda di cottura inclusa', 'App HomeID (Wi-Fi)'],
      nl: ['Rapid CombiAir-technologie', 'Met kerntemperatuurmeter', 'HomeID-app (wifi)'],
      pl: ['Technologia Rapid CombiAir', 'Sonda temperatury w zestawie', 'Aplikacja HomeID (Wi-Fi)'],
      sv: ['Rapid CombiAir-teknik', 'Temperaturgivare ingår', 'Appen HomeID (wifi)'],
      us: ['Rapid CombiAir technology', 'Food probe included', 'HomeID app (Wi-Fi)'],
      ca: ['Rapid CombiAir technology', 'Food probe included', 'HomeID app (Wi-Fi)'],
    },
    cons: {
      fr: ['Prix très élevé', 'Lourd (9,4 kg)'], en: ['Very expensive', 'Heavy (9.4 kg)'],
      de: ['Sehr hoher Preis', 'Schwer (9,4 kg)'], es: ['Precio muy alto', 'Pesada (9,4 kg)'],
      it: ['Prezzo molto alto', 'Pesante (9,4 kg)'], nl: ['Zeer hoge prijs', 'Zwaar (9,4 kg)'], pl: ['Bardzo wysoka cena', 'Ciężka (9,4 kg)'], sv: ['Mycket högt pris', 'Tung (9,4 kg)'], us: ['Very pricey', 'Heavy: 20.7 lb (9.4 kg)'], ca: ['Very high price', 'Heavy (9.4 kg)'],
    },
  },
  {
    // 8. Cosori CP158-AF 5.5L — Lite 3.8L (CAF-LI401S) not listed on amazon.fr/.de/.it; title change proposed
    asin: 'B07N8N6C85',
    brand: 'Cosori',
    title: {
      fr: 'Cosori CP158-AF 5.5L Air Fryer',
      de: 'Cosori CP158-AF 5.5L Airfryer',
      en: 'Cosori CP158-AF 5.5L Air Fryer',
      es: 'Freidora de aire Cosori CP158-AF 5,5 L',
      it: 'Cosori CP158-AF, friggitrice ad aria da 5,5 L',
      nl: 'Cosori CP158-AF 5.5L Air Fryer',
      pl: 'Cosori CP158-AF 5.5L Air Fryer',
      sv: 'Cosori CP158-AF 5.5L airfryer',
      us: 'Cosori CP158-AF 5.5L Air Fryer',
      ca: 'Cosori CP158-AF 5.5L Air Fryer',
    },
    priceNumeric: { fr: 69.99, de: 69.99, en: 59.99, es: 64.99, it: 69.99, nl: 64.99, pl: 69.99, sv: 69.99, us: 59.99, ca: 59.99 },
    nuraScore: 7.8,
    capacity: '5.5L',
    bestFor: {
      fr: 'Familles (3-5 pers.)', en: 'Families (3–5 people)', de: 'Familien (3–5 Pers.)',
      es: 'Familias (3-5 pers.)', it: 'Famiglie (3-5 persone)', nl: 'Gezinnen van 3 tot 5 personen', pl: 'Rodziny (3–5 osób)', sv: 'Familjer (3–5 pers.)', us: 'Families of 3 to 5', ca: 'Families (3–5 people)',
    },
    pros: {
      fr: ['11 programmes préréglés', 'Écran tactile', 'Panier compatible lave-vaisselle'],
      en: ['11 preset programmes', 'Touchscreen', 'Dishwasher-safe basket'],
      de: ['11 voreingestellte Programme', 'Touch-Display', 'Spülmaschinenfester Korb'],
      es: ['11 programas preestablecidos', 'Pantalla táctil', 'Cesta apta para lavavajillas'],
      it: ['11 programmi preimpostati', 'Display touch', 'Cestello lavabile in lavastoviglie'],
      nl: ['11 voorgeprogrammeerde standen', 'Aanraakscherm', 'Vaatwasserbestendige mand'],
      pl: ['11 gotowych programów', 'Ekran dotykowy', 'Kosz można myć w zmywarce'],
      sv: ['11 förinställda program', 'Pekskärm', 'Korgen tål diskmaskin'],
      us: ['11 presets', 'Touchscreen', 'Dishwasher-safe basket'],
      ca: ['11 preset programs', 'Touch display', 'Dishwasher-safe basket'],
    },
    cons: {
      fr: ['Pas de Wi-Fi ni d\'app', 'Un seul panier'], en: ['No Wi-Fi or app', 'Single basket'],
      de: ['Kein WLAN, keine App', 'Nur ein Korb'], es: ['Sin wifi ni app', 'Una sola cesta'],
      it: ['Niente Wi-Fi né app', 'Un solo cestello'], nl: ['Geen wifi of app', 'Eén mand'], pl: ['Brak Wi-Fi i aplikacji', 'Jeden kosz'], sv: ['Varken wifi eller app', 'Bara en korg'], us: ['No Wi-Fi or app', 'Single basket'], ca: ['No Wi-Fi or app', 'Single basket'],
    },
  },
  {
    // 9. Moulinex Easy Fry Max 5L
    asin: 'B0CG6C26QW',
    brand: 'Moulinex',
    title: {
      fr: 'Moulinex Easy Fry Max 5L',
      de: 'Moulinex Easy Fry Max 5L',
      en: 'Moulinex Easy Fry Max 5L',
      es: 'Moulinex Easy Fry Max 5 L',
      it: 'Moulinex Easy Fry Max 5L',
      nl: 'Moulinex Easy Fry Max 5L',
      pl: 'Moulinex Easy Fry Max 5L',
      sv: 'Moulinex Easy Fry Max 5L',
      us: 'Moulinex Easy Fry Max 5L',
      ca: 'Moulinex Easy Fry Max 5L',
    },
    priceNumeric: { fr: 89.99, de: 94.99, en: 79.99, es: 84.99, it: 89.99, nl: 84.99, pl: 89.99, sv: 89.99, us: 79.99, ca: 79.99 },
    nuraScore: 8.3,
    capacity: '5L',
    bestFor: {
      fr: 'Familles (3-4 pers.)', en: 'Families (3–4 people)', de: 'Familien (3–4 Pers.)',
      es: 'Familias (3-4 pers.)', it: 'Famiglie (3-4 persone)', nl: 'Gezinnen van 3 tot 4 personen', pl: 'Rodziny (3–4 osoby)', sv: 'Familjer (3–4 pers.)', us: 'Families of 3 or 4', ca: 'Families (3–4 people)',
    },
    pros: {
      fr: ['Excellent rapport qualité-prix', 'Marque française fiable', '10 programmes'],
      en: ['Excellent value', 'Reliable French brand', '10 programmes'],
      de: ['Sehr gutes Preis-Leistungs-Verhältnis', 'Zuverlässige französische Marke', '10 Programme'],
      es: ['Excelente relación calidad-precio', 'Marca francesa fiable', '10 programas'],
      it: ['Ottimo rapporto qualità-prezzo', 'Marchio francese affidabile', '10 programmi'],
      nl: ['Uitstekende prijs-kwaliteitverhouding', 'Betrouwbaar Frans merk', '10 programma’s'],
      pl: ['Świetny stosunek jakości do ceny', 'Kosz 5 l dla 3–4 osób', '10 programów'],
      sv: ['Mycket prisvärd', 'Pålitligt franskt märke', '10 program'],
      us: ['Excellent value', '5.3 qt (5 L) basket', '10 presets'],
      ca: ['Excellent value', 'Big 5 L (5.3 qt) basket', '10 programs'],
    },
    cons: {
      fr: ['Pas de double tiroir', 'Design classique'], en: ['No dual drawer', 'Plain design'],
      de: ['Keine Doppelkammer', 'Klassisches Design'], es: ['Sin doble cajón', 'Diseño clásico'],
      it: ['Niente doppio cestello', 'Design classico'], nl: ['Geen dubbele lade', 'Klassiek design'], pl: ['Brak podwójnej szuflady', 'Klasyczny wygląd'], sv: ['Bara en låda', 'Klassisk design'], us: ['No dual drawer', 'Classic design'], ca: ['No dual drawer', 'Classic design'],
    },
  },
]

/**
 * The catalog in one language. On the US and Canadian versions it only
 * lists the products that market sells (same model or its North-American
 * version), under their North-American name (lib/market-models): a
 * product's score, pros, cons and photo are never shown for another one.
 */
export function getStaticProducts(lang: string) {
  return staticProducts.flatMap((p) => {
    const listing = catalogListing(p.title.fr, resolveLang(lang))
    if (!listing.listed) return []
    const title = listing.name ?? (p.title[lang] || p.title.fr)
    const brand = listing.name ? marketBrand(listing.name, p.brand) : p.brand

    return [{
      title,
      priceNumeric: p.priceNumeric[lang] || p.priceNumeric.fr,
      visual: productVisual(brand, title, 'airfryer', productPhoto({ asin: p.asin }, resolveLang(lang), listing.name)),
      asin: p.asin,
      url: isNorthAmericanMarket(lang) && listing.name ? marketModelUrl(lang, listing.name, { model: p.title.fr, asin: p.asin }) : amazonProductUrl(p.asin, resolveLang(lang)),
      badge: p.badge ? (p.badge[lang] || p.badge.fr) : undefined,
      nuraScore: p.nuraScore,
      capacity: p.capacity,
      bestFor: p.bestFor[lang] || p.bestFor.fr,
      pros: p.pros[lang] || p.pros.fr,
      cons: p.cons[lang] || p.cons.fr,
    }]
  })
}
