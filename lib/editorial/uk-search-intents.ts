import type { FaqItem } from '@/lib/seo'

interface UkSearchIntent {
  jumpLabel?: string
  heading: string
  lead: string
  detail: { heading: string; text: string }
  rows: readonly (readonly [string, string, string])[]
  faq: readonly FaqItem[]
  incoming: readonly string[]
  sources?: readonly { label: string; href: string }[]
}

const LOCKS = '/blog/serrure-connectee-guide'
const LOCK_CATEGORY = '/securite-maison/serrures-connectees'
const MOTION = '/securite-maison/detecteurs-mouvement'
const THERMOMETERS = '/blog/barbecue-connecte-thermometre-guide'
const COFFEE = '/cuisine-connectee/cafetieres'
const PORTABLE_AC = '/confort-air/climatiseurs-mobiles'
const PURIFIERS = '/confort-air/purificateurs-air'
const SMOKE = '/securite-maison/detecteurs-fumee-co'
const AIRFRYERS = '/guides/airfryers'
const DUEL = '/blog/ninja-vs-philips-quel-choisir'
const ROBOT_VACUUM = '/entretien-maison/aspirateurs-robots'

const UK_SEARCH_INTENTS: Readonly<Record<string, UkSearchIntent>> = {
  [LOCKS]: {
    heading: 'Which smart lock platform fits your door?',
    lead: 'Start with the door mechanism, then check whether the exact lock works with your household’s phones and home controller. For a UK multipoint door, check whether you must lift the handle before locking. A lock that turns the cylinder will not perform a separate handle movement.',
    detail: { heading: 'Plan entry when a phone is unavailable', text: 'Confirm the outside emergency entry method and the inside release before buying. Check whether temporary guest codes, activity history and remote unlocking require a keypad, a bridge, an account or a subscription.' },
    rows: [
      ['Retrofit turner', 'You want to keep a compatible cylinder and outside key', 'Internal clearance and whether an outside key still turns with the internal key inserted'],
      ['Replacement cylinder or lock', 'The existing cylinder is unsuitable or you want its key system replaced', 'Cylinder dimensions, approval for the door and what must be fitted by a locksmith'],
      ['Connected platform with guest access', 'You regularly admit visitors when away', 'Which controller, keypad and remote features are supported for that model'],
    ],
    faq: [
      { question: 'Does a Matter badge guarantee every smart lock feature?', answer: 'No. Verify the actions supported by the exact lock and platform. Check whether the model needs a Thread border router and whether guest access and remote control use a separate bridge or app.' },
      { question: 'Should I measure the door before choosing a smart lock?', answer: 'Yes. Check cylinder type and dimensions, space on the inside, and whether the handle must be raised to engage a multipoint mechanism.' },
    ],
    incoming: [LOCK_CATEGORY, '/blog/box-domotique-hub-comparatif'],
    sources: [{ label: 'Connectivity Standards Alliance: Matter', href: 'https://csa-iot.org/all-solutions/matter/' }],
  },
  [MOTION]: {
    jumpLabel: 'Compare P1, P2 and FP2 costs',
    heading: 'Motion sensor price comparison for three Aqara models',
    lead: 'For a hallway light, compare the P1 and P2 with the controller you already own. At a desk, consider the FP2 if the light goes out while you sit still. Include any new hub, border router or power supply in the price.',
    detail: { heading: 'When does the cheaper sensor cost more?', text: 'Suppose two sensors cost £20 each and need a new £35 hub. The pair costs £75. Two £30 sensors that work with your existing controller cost £60. With a compatible hub already installed, the first pair costs £40. These are example prices, excluding batteries and electricity.' },
    rows: [
      ['P1 for a hallway', 'PIR motion, Zigbee 3.0', 'Compatible Zigbee hub and two CR2450 batteries per sensor'],
      ['P2 for a stair light', 'Motion and light level over Matter with Thread', 'Matter controller, Thread border router and two CR2450 batteries. One device may handle both controller roles.'],
      ['FP2 for a desk or sofa', 'Radar presence with up to 30 zones', '2.4 GHz Wi-Fi and continuous USB-C power. No Aqara hub required.'],
    ],
    sources: [
      { label: 'Aqara P1 specifications', href: 'https://www.aqara.com/en/product/motion-sensor-p1/specs/' },
      { label: 'Aqara P2 specifications', href: 'https://www.aqara.com/en/motion-and-light-sensor-p2-specs/' },
      { label: 'P2 controller requirements', href: 'https://eu.aqara.com/en-eu/products/aqara-motion-and-light-sensor-p2' },
      { label: 'Aqara FP2 features', href: 'https://www.aqara.com/en/product/presence-sensor-fp2' },
    ],
    faq: [
      { question: 'Can one motion sensor tell whether a room is still occupied?', answer: 'A PIR detects movement. For someone sitting quietly, allow a longer lighting timeout or consider a presence sensor that supports zones for that room.' },
      { question: 'Can I use a P2 with the same Zigbee hub as a P1?', answer: 'A Zigbee connection alone will not pair the P2. Check that your equipment also provides a Matter controller and a Thread border router before budgeting for a new hub.' },
    ],
    incoming: ['/blog/box-domotique-hub-comparatif', SMOKE],
  },
  [THERMOMETERS]: {
    heading: 'Which meat thermometer should you use for the way you cook?',
    lead: 'Choose an instant-read probe for a quick check, a leave-in probe for an oven or barbecue, and a wireless probe when you want to monitor cooking away from the lid. Check the probe’s temperature limits and whether you will still receive an alert if the connection drops.',
    detail: { heading: 'Check the thickest part with a clean probe', text: 'Follow Food Standards Agency guidance for safe cooking. For a spot check, place the tip in the centre or thickest part of the food and follow the relevant time and temperature guidance. Read the manufacturer’s probe-cleaning instructions.' },
    rows: [
      ['Quick check before serving', 'Instant-read thermometer', 'Readable display, response time and what can be washed'],
      ['Long cook under a lid', 'Leave-in probe with an alarm', 'Probe and cable heat limits and clearance around the lid'],
      ['Monitor away from the barbecue', 'Wireless probe with a receiver or bridge', 'Range with the lid closed and what happens when the connection drops'],
    ],
    faq: [
      { question: 'Does an infrared thermometer check the centre of food?', answer: 'No. It reads a surface. Use a clean food probe for a core reading and follow Food Standards Agency guidance.' },
      { question: 'Is a 2024 thermometer still a sensible buy?', answer: 'It can be if the probe and battery are still available and the receiver or app still supports the model. Confirm those details before buying old stock.' },
    ],
    incoming: ['/cuisine-connectee/thermometres-viande', '/outdoor-connecte/barbecues-connectes'],
    sources: [{ label: 'Food Standards Agency: cooking your food', href: 'https://www.food.gov.uk/safety-hygiene/cooking-your-food' }],
  },
  [COFFEE]: {
    heading: 'How to compare coffee machine reviews',
    lead: 'Identify the drink you make most, then compare the cleaning routine as closely as drink choice. If you rarely use milk, a larger milk system adds parts to wash. If you make several milk drinks every morning, compare the carafe, its rinse programme and how easily it fits in the fridge.',
    detail: { heading: 'Compare the full routine from beans to cleaning', text: 'Use manufacturer diagrams to check the height with the bean lid open, the space to remove the water tank and whether the brew unit is removable. Budget for filters, descaling and cleaning products according to the manual. A used or imported machine can also have different service coverage.' },
    rows: [
      ['Mostly espresso or long coffee', 'Bean-to-cup with simple drink controls', 'Can you access the brew unit and water tank in the planned spot?'],
      ['Daily cappuccinos', 'Automatic milk carafe', 'Which parts must be rinsed after each session, and can the carafe be stored cold?'],
      ['Occasional use, little counter space', 'Compact machine that fits the workflow', 'Check the controls, tank access and recurring cost of the coffee format'],
    ],
    faq: [
      { question: 'Which review detail best predicts everyday convenience?', answer: 'Look for the complete cleaning routine and the way the water tank and grounds tray are removed. A drink list alone tells little about the time spent after brewing.' },
      { question: 'Is a larger selection of automatic drinks worth paying for?', answer: 'Compare the drinks the household will actually choose and whether the milk system is easy to clean. Extra settings matter more if people switch between drinks frequently.' },
    ],
    incoming: ['/cuisine-connectee/multicuiseurs'],
  },
  [PORTABLE_AC]: {
    jumpLabel: 'Calculate electricity cost',
    heading: 'Portable air conditioner running costs and window fit',
    lead: 'The MeacoCool MC Series Pro 9000 CH has a cooling power input of 1,005 W. At 25p per kWh, four hours at that input cost about £1.01. Use the electrical input in watts for your calculation. The 9,000 BTU rating describes cooling capacity.',
    detail: { heading: 'Compare the full cost of the first summer', text: 'Add the unit price, any extra window seal and the electricity estimate. Check how the window opens and measure the gap for the exhaust kit. A sliding panel may not fit a hinged window. Check the permitted hose length and the drainage requirements in the manual.' },
    sources: [{ label: 'MeacoCool MC Series Pro 9000 CH specifications', href: 'https://www.meaco.com/products/meacocool-mc-9000btu-portable-air-conditioner-heater-and-dehumidifier' }],
    rows: [
      ['One closed room with a suitable window', 'Hose and seal fit the opening', 'Measure worktop or floor space, power input and drainage clearance'],
      ['Bedroom or home office', 'Noise at a speed that still cools the room', 'Check the noise test method and whether the unit restarts overnight'],
      ['No suitable exhaust point', 'Shading or a fan may be more practical', 'Choose an alternative suited to the building and outdoor temperature'],
    ],
    faq: [
      { question: 'Can a portable air conditioner cool a room with no exhaust opening?', answer: 'A compressor model needs somewhere to reject heat. Follow its installation guide. An open internal door does not provide an outdoor exhaust.' },
      { question: 'Is a higher capacity figure enough to choose between units?', answer: 'Compare figures measured using the same method. Window losses, room layout, noise and the way you can install the exhaust can change the practical result.' },
    ],
    incoming: ['/confort-air/ventilateurs', '/confort-air/deshumidificateurs'],
  },
  [SMOKE]: {
    jumpLabel: 'Check alarms by room',
    heading: 'Which alarms need to sound together?',
    lead: 'Check your local rules before choosing a model. In Scotland every home needs interlinked smoke and heat alarms. A phone notification alone cannot meet this requirement. In England the rules for landlords depend on the rooms used as living accommodation and the appliances in them.',
    detail: { heading: 'How to compare quotes for the same home', text: 'List the rooms and the required alarm type in each. Ask which exact models sound together, how they are powered and whether the quote includes installation. Check the replacement date for each unit. A CO alarm needs its own assessment even if you already have smoke alarms.' },
    rows: [
      ['Scottish living room, hallways and landings', 'Smoke alarm in the most used room and in every hallway and landing', 'Check the interlinked system against Scottish guidance, including the kitchen heat alarm.'],
      ['Scottish kitchen', 'Heat alarm linked to the smoke alarms', 'Confirm the heat alarm is compatible with the exact smoke alarm series.'],
      ['Rented home in England', 'For covered tenancies, a smoke alarm on each storey with living accommodation', 'Check the government guidance for exceptions and additional duties.'],
      ['CO in English rented homes', 'For covered tenancies, a CO alarm in each living accommodation room with a fixed combustion appliance, excluding gas cookers', 'Check placement in the manufacturer’s instructions and keep appliances serviced.'],
    ],
    faq: [
      { question: 'Can a CO alarm replace a smoke alarm?', answer: 'No. Treat smoke and CO as separate hazards. A combined model must be suitable and positioned according to its instructions for both functions.' },
      { question: 'Should I choose a Wi-Fi warning before audible interlinking?', answer: 'Start with alarms you can hear where people sleep. If you need linked warnings, verify compatible interlinking. Phone alerts are a supplementary feature.' },
    ],
    incoming: ['/blog/detecteur-fumee-connecte-comparatif', MOTION],
    sources: [
      { label: 'Scottish Government guidance for homes', href: 'https://www.gov.scot/publications/fire-and-smoke-alarms-in-scottish-homes/pages/what-each-home-needs/' },
      { label: 'GOV.UK guidance for landlords in England', href: 'https://www.gov.uk/government/publications/smoke-and-carbon-monoxide-alarms-explanatory-booklet-for-landlords/the-smoke-and-carbon-monoxide-alarm-england-regulations-2015-qa-booklet-for-the-private-rented-sector-landlords-and-tenants' },
      { label: 'London Fire Brigade: smoke and heat alarms', href: 'https://www.london-fire.gov.uk/safety/the-home/smoke-alarms-and-heat-alarms/' },
      { label: 'Health and Safety Executive: CO alarms', href: 'https://www.hse.gov.uk/gas/domestic/faqownerocc.htm' },
    ],
  },
  [PURIFIERS]: {
    heading: 'Is an air purifier worth it for your room?',
    lead: 'A portable filter can help with airborne particles in the room where it runs. Decide what you want to reduce, then compare clean-air delivery rate (CADR), replacement filters and tolerable noise at the speed you will use. A filter label alone gives little information about how much air the whole appliance cleans.',
    detail: { heading: 'What to re-check in a 2024 or 2025 review', text: 'Use older reviews to identify a model, then confirm its exact filter code and check whether replacement filters are still sold. For recurring odours or a damp room, address the source and ventilation as well as deciding whether a filter serves any purpose.' },
    rows: [
      ['One bedroom, airborne particles', 'Particle CADR suitable for the room', 'Check filter availability and noise at the speed you would leave running'],
      ['Pets and dust', 'Suitable airflow with an easy-to-maintain filter', 'Allow space around the intakes and include spare filters in the total cost'],
      ['Ongoing damp or a persistent source of odour', 'Fix the source and examine ventilation first', 'Check whether the device’s stated filtration applies to the pollutant'],
    ],
    faq: [
      { question: 'Does HEPA on the filter mean two purifiers work equally well?', answer: 'No. Compare the clean-air delivery rate of the appliance for the relevant particle size when the manufacturers publish comparable ratings.' },
      { question: 'Will one portable purifier cover the entire home?', answer: 'Portable units are generally designed for a room. Layout, closed doors and airflow limit what one unit can do outside that space.' },
    ],
    incoming: ['/confort-air/deshumidificateurs', PORTABLE_AC],
    sources: [{ label: 'US EPA: indoor air filtration', href: 'https://www.epa.gov/wildfires/indoor-air-filtration' }],
  },
  [AIRFRYERS]: {
    heading: 'Air fryer price comparison: what are you paying for?',
    lead: 'Compare the same model number, basket layout and included accessories on each offer. More stated litres can mean two separate baskets. For a large single piece of food, the space available with any divider removed matters more than the summed capacity.',
    detail: { heading: 'Compare the delivered cost of the model you can use', text: 'Check delivery, warranty, the local plug and any accessory you would need on day one. A cheap listing for a smaller basket or an import is a different purchase. Compare the usable basket size and clearance around the appliance before ordering.' },
    rows: [
      ['One basket', 'One preparation at a time', 'Tray dimensions, removable parts and usual portion size'],
      ['Two independent baskets', 'Main and side at different settings', 'Capacity in each basket and finish-sync options'],
      ['Convertible drawer', 'A mix of large one-piece items and two smaller dishes', 'Usable width without the divider and drawer handling when full'],
    ],
    faq: [
      { question: 'Can I compare two air fryer offers on total litres alone?', answer: 'No. A divided unit and a single drawer can have the same total capacity and fit very different items. Compare each basket’s usable space and check the exact model number.' },
      { question: 'What do I compare if there is no verified current price in the guide?', answer: 'Open the merchant offer for the exact model and compare the delivered price, returns, included trays and local warranty at the time you are ready to buy.' },
    ],
    incoming: [DUEL, '/blog/airfryer-simple-vs-double-panier'],
  },
  [ROBOT_VACUUM]: {
    heading: 'Robot vacuum price comparison: check what the bundle includes',
    lead: 'Start with the exact model and the type of dock in the listing. A charging-only dock and an auto-empty dock have different maintenance costs. Some variants add mop washing or drying, which changes both the footprint and the time you spend cleaning the station.',
    detail: { heading: 'Compare the ongoing cost you will actually incur', text: 'Check which bags, brushes, filters and mop pads fit the specific model. Verify the space required around the dock and doorway thresholds before paying for features that only work in part of your home.' },
    rows: [
      ['Charging dock', 'You are happy to empty the bin yourself', 'Bin access, brush cleaning and replacement filter availability'],
      ['Auto-empty dock', 'You want fewer trips to the bin', 'Bag cost, station location and noise while it empties'],
      ['Mop-washing dock', 'You regularly mop compatible hard floors', 'Tank maintenance, consumables, pad handling and the station’s footprint'],
    ],
    faq: [
      { question: 'Why is one offer cheaper for a robot with a similar name?', answer: 'Compare the model suffix and dock listed in the box. A similar-looking offer may come without an auto-empty station, spare parts or the same mop system.' },
      { question: 'Which costs belong in a robot vacuum price comparison?', answer: 'Use the delivered price of the exact bundle and add consumables you expect to replace, such as bags, filters, brushes and mop pads.' },
    ],
    incoming: ['/entretien-maison/aspirateurs-balais', '/blog/robot-aspirateur-vs-balai'],
  },
  [DUEL]: {
    heading: 'Ninja vs Philips air fryer: which drawer layout should you choose?',
    lead: 'Start with the item you cook most often. Two drawers let you shake one batch while the other stays closed. A divided drawer lets you remove the partition for a wider dish.',
    detail: { heading: 'A quick check before you order', text: 'Measure your largest tin including the handles. Compare that with the usable tray, then check there is space to pull the drawer all the way out and set it down.' },
    rows: [
      ['Two similar portions', 'Ninja AF400UK', 'Do you need to open each drawer independently?'],
      ['A large main and a small side', 'Philips NA352/00', 'Will the side fit in the 3 L basket?'],
      ['A wide tray bake', 'Ninja AF500UK', 'Can you lift and wash one shared drawer?'],
      ['One batch to monitor', 'Philips NA332/09', 'Will a single basket cover the whole meal?'],
    ],
    faq: [
      { question: 'Which has the larger individual basket, Ninja AF400UK or Philips NA352/00?', answer: 'The Philips has a 6 L basket and a 3 L basket. Each Ninja drawer holds 4.75 L. That gives the Philips 1.25 L more in its larger basket, while the Ninja has 0.5 L more in total.' },
      { question: 'Can I use a North American review to choose a UK model?', answer: 'Use it for layout ideas only. Confirm that the UK model has the same baskets, accessories and electrical specification before following a purchase link.' },
    ],
    incoming: [AIRFRYERS, '/blog/airfryer-simple-vs-double-panier'],
  },
}

export function getUkSearchIntent(path: string, lang: string) {
  return lang === 'en' ? UK_SEARCH_INTENTS[path] : undefined
}

export function getUkSearchRelated(path: string, lang: string) {
  if (lang !== 'en') return []
  return Object.entries(UK_SEARCH_INTENTS).flatMap(([target, section]) =>
    section.incoming.includes(path) ? [{ path: '/en' + target, label: section.heading }] : [],
  )
}
