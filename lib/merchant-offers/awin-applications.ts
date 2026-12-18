import 'server-only'
import { AWIN_APPLICATIONS_DEC_08 } from './awin-product-scopes'

type ApplicationMarket = 'FR' | 'DE' | 'GB' | 'IT' | 'ES' | 'NL' | 'BE' | 'NL/BE' | 'SE' | 'PL' | 'US' | 'CA'

interface AwinApplication {
  advertiserId: string
  name: string
  market: ApplicationMarket
  status: 'pending' | 'refused' | 'joined'
}

function applications(
  market: ApplicationMarket,
  advertisers: readonly (readonly [string, string])[],
  status: AwinApplication['status'] = 'pending',
): AwinApplication[] {
  return advertisers.map(([advertiserId, name]) => ({ advertiserId, name, market, status }))
}

/** Operational registry of the applications supplied on 7 December 2026. */
export const AWIN_APPLICATIONS: readonly AwinApplication[] = [
  ...applications('FR', [
    ['18009', 'Dyson'],
    ['19556', 'KitchenAid'],
    ['22920', 'Kenwood'],
    ['23005', 'SharkNinja'],
    ['29611', 'LG'],
    ['39498', 'Whirlpool'],
    ['41324', 'Braun'],
    ['62745', 'Lidl'],
  ]),
  ...applications('DE', [
    ['12802', 'Dyson'],
    ['22852', 'KitchenAid'],
    ['22915', "De'Longhi"],
    ['22919', 'Kenwood'],
    ['25714', 'smaart.haus'],
    ['30691', 'Anker'],
    ['31107', 'Tefal'],
    ['31113', 'Krups'],
    ['31123', 'Rowenta'],
    ['42901', 'Hoover'],
    ['84283', 'Yale'],
    ['120567', 'Haier'],
  ]),
  ...applications('GB', [
    ['3090', 'very.co.uk'],
    ['19526', 'AO.com'],
    ['23934', 'KitchenAid'],
    ['24881', 'Tado'],
    ['25783', 'Kenwood'],
    ['26015', 'Russell Hobbs'],
    ['32559', 'Salter'],
    ['36326', 'Anker'],
    ['79056', 'VAX'],
    ['82985', 'Tefal'],
    ['99139', 'Aqara'],
    ['107077', 'Meross'],
  ]),
  ...applications('IT', [
    ['9450', 'Moulinex'],
    ['10139', 'Unieuro'],
    ['18529', 'MediaWorld'],
    ['22922', 'Kenwood'],
    ['23236', "De'Longhi"],
    ['27516', 'KitchenAid'],
    ['30099', 'Dyson'],
    ['76420', 'AEG'],
    ['76424', 'Electrolux'],
    ['130337', 'Miele'],
  ]),
  ...applications('ES', [
    ['51549', 'KitchenAid'],
    ['128235', 'Miele'],
  ]),
  ...applications('NL', [
    ['12484', 'Dyson'],
    ['22918', "De'Longhi"],
    ['25799', 'KitchenAid'],
  ]),
  ...applications('BE', [
    ['12909', 'Dyson'],
    ['31173', 'Electro Depot'],
  ]),
  // Awin lists a single Tado programme for the Netherlands and Belgium.
  ...applications('NL/BE', [['25066', 'Tado']]),
  ...applications('SE', [['27279', 'KitchenAid']]),
  ...applications('US', [
    ['74978', 'SwitchBot'],
    ['79896', 'Proscenic'],
  ]),
  // Awin publisher update, 8 December. Scope is independent from programme approval.
  ...Object.entries(AWIN_APPLICATIONS_DEC_08).flatMap(([market, rows]) =>
    applications(market as keyof typeof AWIN_APPLICATIONS_DEC_08, rows.filter(([id]) => id !== '131578' && id !== '114674' && id !== '28835' && id !== '18530' && !['123172', '26009', '122798', '11731', '11657', '74734', '19790', '127655', '32623', '9294', '9322', '19336', '6901', '21707', '122802', '20612', '6878'].includes(id)).map(([id, name]) => [id, name])),
  ),
  // Awin publisher report, 18 December at 20:20.
  ...applications('FR', [['18417', 'Samsung FR']], 'refused'),
  ...applications('GB', [['122208', 'Blueair UK']], 'refused'),
  ...applications('ES', [['20982', 'PcComponentes ES']], 'refused'),
  ...applications('DE', [['131906', 'Dimplex DE']], 'refused'),
  // Awin publisher report, 18 December at 10:45.
  ...applications('NL', [['104943', 'LG Electronics NL']], 'refused'),
  // Awin publisher report, 17 December at 18:40.
  ...applications('DE', [['16503', 'Tado']], 'refused'),
  ...applications('GB', [['57165', 'Nutribullet'], ['25779', 'Braun Household UK'], ['74372', 'SMEG']], 'refused'),
  ...applications('PL', [['31651', 'LG']], 'refused'),
  // Awin publisher report, 16 December at 18:45.
  ...applications('GB', [['110966', 'BISSELL UK']], 'joined'),
  ...applications('FR', [['122802', 'Epeda FR']], 'joined'),
  ...applications('FR', [['6948', 'Cdiscount FR'], ['6964', 'Sephora FR']], 'refused'),
  ...applications('DE', [['20612', 'Emma DE']], 'refused'),
  ...applications('GB', [['6878', 'Simba UK']], 'refused'),
  // Awin publisher report, 16 December at 11:00.
  ...applications('DE', [['67898', 'Govee DE']], 'joined'),
  ...applications('US', [['126513', 'Argendon US']], 'joined'),
  // Awin publisher report, 15 December at 18:50.
  ...applications('ES', [['9294', 'alternate ES'], ['21707', 'Samsung ES']], 'refused'),
  ...applications('IT', [['9322', 'alternate IT']], 'refused'),
  ...applications('FR', [['19336', 'Emma FR'], ['6901', 'RueDuCommerce FR']], 'refused'),
  ...applications('BE', [['81675', 'SharkNinja BE'], ['12648', 'Fnac BE']], 'refused'),
  ...applications('NL', [['81677', 'SharkNinja NL']], 'refused'),
  // Awin publisher report, 15 December at 10:45.
  ...applications('DE', [['32623', 'Anker SOLIX DE']], 'joined'),
  ...applications('GB', [['19790', 'Emma UK']], 'refused'),
  ...applications('IT', [['121794', 'Shelly IT']], 'refused'),
  ...applications('NL', [['127655', 'WMF NL'], ['25898', 'Rowenta NL']], 'refused'),
  // Awin publisher report, 14 December at 18:50.
  ...applications('NL', [['23678', 'Xiaomi NL']], 'joined'),
  ...applications('DE', [['23675', 'Xiaomi DE']], 'joined'),
  ...applications('IT', [['23676', 'Xiaomi IT']], 'joined'),
  ...applications('ES', [['23677', 'Xiaomi ES']], 'joined'),
  ...applications('FR', [['26009', 'AliExpress FR']], 'joined'),
  ...applications('GB', [['20823', 'Tower Housewares'], ['74734', 'Appliances Direct'], ['43489', 'Haier'], ['18546', 'Hoover UK']], 'refused'),
  ...applications('NL', [['25897', 'Tefal NL']], 'refused'),
  ...applications('FR', [['122798', 'Bultex FR']], 'refused'),
  ...applications('DE', [['11731', 'Alternate DE'], ['11657', 'cyberport DE']], 'refused'),
  ...applications('FR', [['114674', 'Narwal FR'], ['123172', 'Beatbot FR']], 'joined'),
  ...applications('ES', [['77630', 'Fnac ES']], 'refused'),
  ...applications('DE', [['112896', 'COSORI DE'], ['30763', 'Ecovacs DE']], 'joined'),
  ...applications('IT', [['82873', 'Narwal IT']], 'refused'),
  ...applications('DE', [['112902', 'Levoit']], 'joined'),
  ...applications('GB', [['30761', 'Ecovacs']], 'joined'),
  ...applications('NL', [['131578', 'Narwal EU']], 'joined'),
  ...applications('DE', [['80048', 'Narwal']], 'refused'),
  ...applications('FR', [['128037', 'UGREEN']], 'refused'),
  ...applications('FR', [['131783', 'Mibro'], ['15685', 'Ici Present']], 'joined'),
  ...applications('GB', [['121796', 'Shelly UK'], ['122884', 'Arlo Security UK']], 'joined'),
  // Awin publisher report, 11 December at 18:45.
  ...applications('DE', [['121792', 'Shelly DE']], 'joined'),
  ...applications('CA', [['18530', 'Samsung Canada']], 'joined'),
  ...applications('DE', [['34689', 'Arlo Security DE'], ['11348', 'notebooksbilliger DE/AT'], ['121642', 'SIEMENS Hausgeräte']], 'refused'),
  ...applications('ES', [['128973', 'Shelly ES']], 'refused'),
  ...applications('FR', [['22897', 'Xiaomi FR']], 'refused'),
  // Awin publisher report, 11 December at 10:45.
  ...applications('FR', [['28835', 'Vevor FR']], 'joined'),
  ...applications('DE', [['102205', 'Bosch Hausgeräte'], ['14433', 'EURONICS']], 'refused'),
  // Awin publisher report, 10 December at 18:45.
  ...applications('FR', [['128137', 'Yale Home FR']], 'joined'),
  ...applications('GB', [['19571', 'Yale Store UK']], 'joined'),
  ...applications('NL', [['8330', 'Samsung'], ['23652', 'Emma']], 'refused'),
  ...applications('ES', [['11125', 'Conforama']], 'refused'),
  ...applications('SE', [['27381', 'Zwilling']], 'refused'),
  // Awin publisher report, 10 December at 10:45.
  ...applications('FR', [['13301', 'Camif']], 'refused'),
  ...applications('GB', [['23680', 'Xiaomi UK'], ['34687', 'Zwilling UK'], ['115194', 'Morphy Richards UK']], 'refused'),
  // Awin publisher report, 9 December at 18:45.
  ...applications('FR', [['108890', 'Arlo Security FR']], 'joined'),
  ...applications('FR', [['28937', 'Electrolux D2C']], 'refused'),
  ...applications('DE', [['14815', 'Samsung Shop'], ['23861', 'AEG'], ['13633', 'Nespresso']], 'refused'),
  ...applications('ES', [['31267', 'LG PRM']], 'refused'),
  // Awin publisher report, 8 December at 15:55.
  ...applications('IT', [['21198', 'Emma']], 'joined'),
  ...applications('DE', [['69786', 'Lunzo']], 'joined'),
  ...applications('DE', [['11792', 'Tchibo']], 'refused'),
  ...applications('FR', [['127985', 'Conrad']], 'refused'),
  // Awin publisher report, 8 December at 09:00.
  ...applications('FR', [['131716', 'ECOVACS'], ['119535', 'SIHOO']], 'joined'),
  ...applications('FR', [['119845', 'Levoit']], 'refused'),
  ...applications('ES', [['131249', 'Levoit'], ['125148', 'Cosori']], 'refused'),
  ...applications('GB', [['119831', 'Cosori'], ['16860', 'Swan Products']], 'refused'),
  ...applications('DE', [['30007', 'expert']], 'refused'),
  ...applications('BE', [['12677', 'Vanden Borre']], 'refused'),
  // Home Nura's 12:10 Awin report on 7 December.
  ...applications('FR', [
    ['7735', 'Darty'],
    ['12665', 'Fnac'],
    ['17547', 'ManoMano'],
    ['22916', "De'Longhi"],
    ['121790', 'Shelly'],
  ], 'refused'),
  ...applications('DE', [
    ['14336', 'OTTO'],
    ['19810', 'SharkNinja'],
  ], 'refused'),
  ...applications('GB', [
    ['1599', 'Currys'],
    ['8059', 'SharkNinja'],
    ['25781', "De'Longhi"],
    ['119839', 'Levoit'],
    ['128655', 'Electrolux SDA'],
  ], 'refused'),
  ...applications('IT', [['23309', 'Rowenta']], 'refused'),
  ...applications('ES', [
    ['32297', 'SharkNinja'],
    ['122484', 'Dyson'],
  ], 'refused'),
  ...applications('SE', [['81679', 'SharkNinja']], 'refused'),
  ...applications('PL', [['103189', 'SharkNinja']], 'refused'),
  ...applications('US', [['33739', "De'Longhi"]], 'refused'),
  ...applications('CA', [['33741', "De'Longhi"]], 'refused'),
]
