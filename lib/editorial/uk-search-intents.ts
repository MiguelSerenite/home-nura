import type { FaqItem } from '@/lib/seo'

interface UkSearchIntent {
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
    heading: 'PIR, presence sensor or door contact: which do you need?',
    lead: 'Use a PIR sensor for someone walking through a hallway, a door contact to know when a particular door opens, and a presence detector where a person may sit still. Choose the event you want before comparing communications protocols.',
    detail: { heading: 'Check the controller and the room together', text: 'Read the exact model’s pairing requirements, mounting height and detection pattern. Test where people really pass and whether pets or adjacent rooms should be excluded before committing to a permanent position.' },
    rows: [
      ['PIR motion', 'Lighting for a passage or stairs', 'Field of view, dead time and corridor placement'],
      ['Presence radar', 'Keeping an office light on while someone sits still', 'Zone configuration and detection across light partitions'],
      ['Door contact', 'Knowing whether one entrance opened', 'Mounting gap and compatibility with the controller'],
    ],
    faq: [
      { question: 'Can one motion sensor tell whether a room is still occupied?', answer: 'A PIR detects movement. For someone sitting quietly, allow a longer lighting timeout or consider a presence sensor that supports zones for that room.' },
      { question: 'Can I choose from a 2024 motion-sensor list?', answer: 'Use older lists for model names, then confirm current platform support, firmware, batteries and whether the model still pairs with your controller.' },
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
    heading: 'Is a portable air conditioner right for your room?',
    lead: 'Start with a window you can use for the exhaust hose and a workable seal for that window shape. Compare like-for-like cooling capacity, measured noise and power input in the documentation for the exact model. Older round-ups can identify models, but check whether the window kit and local warranty are still available.',
    detail: { heading: 'Budget for the window kit and electricity', text: 'A sliding-window kit may not suit a hinged sash. Measure the opening, check the instructions for hose bends and length, and confirm whether condensate needs draining in the mode you plan to use.' },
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
    heading: 'Choose the right alarm for smoke, heat or carbon monoxide',
    lead: 'Separate the hazards before choosing a model. A smoke alarm detects smoke, a heat alarm responds to rising temperature, and a CO alarm detects carbon monoxide. For a UK home, use the relevant fire service and fitting guidance for your rooms and address.',
    detail: { heading: 'Check all the alarms as a system', text: 'If you need interlinking, check the exact compatible series and whether battery and mains units can be paired. Check the end-of-life replacement instructions. HSE advises choosing a CO alarm that complies with BS EN 50291 and following the manufacturer’s installation instructions.' },
    rows: [
      ['Smoke alarm', 'Early warning for the relevant circulation or living area', 'Confirm location and interlinking with your local fire service'],
      ['Heat alarm', 'Kitchen where cooking fumes may set off a smoke alarm', 'Confirm which units can be interlinked and where to position it'],
      ['Carbon monoxide alarm', 'An additional precaution around relevant fuel-burning equipment', 'Follow the alarm instructions and continue regular appliance safety checks'],
    ],
    faq: [
      { question: 'Can a CO alarm replace a smoke alarm?', answer: 'No. Treat smoke and CO as separate hazards. A combined model must be suitable and positioned according to its instructions for both functions.' },
      { question: 'Should I choose a Wi-Fi warning before audible interlinking?', answer: 'Start with alarms you can hear where people sleep. If you need linked warnings, verify compatible interlinking. Phone alerts are a supplementary feature.' },
    ],
    incoming: ['/blog/detecteur-fumee-connecte-comparatif', MOTION],
    sources: [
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
    heading: 'Ninja vs Philips: which air fryer suits the way you cook?',
    lead: 'Choose the basket layout for your usual meal ahead of the brand. Separate baskets help with a main and a side at different temperatures. A roomy single drawer is easier for a large piece, provided it actually fits on the usable tray. The same brand offers both layouts.',
    detail: { heading: 'Compare the two model numbers in the same store', text: 'A brand verdict is only useful once you have identified the reference, drawer arrangement, plug and accessories for your market. In a small kitchen, measure the clearance needed to open the drawer fully as well as the footprint on the counter.' },
    rows: [
      ['Main and side with separate timings', 'Two-zone Ninja or Philips model', 'Usable capacity in each basket, independent settings and finish synchronisation'],
      ['One larger item', 'Single drawer or adequate space with divider removed', 'Internal tray dimensions, height and drawer handling'],
      ['Narrow area or shallow counter', 'Compare stacked and side-by-side layouts', 'Manufacturer clearance and room to pull both drawers out'],
    ],
    faq: [
      { question: 'Is Ninja or Philips better for cooking two foods at once?', answer: 'Compare the exact models. Both brands offer two-zone units. Separate time and temperature controls, useful basket sizes and finish synchronisation matter more than the logo.' },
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
