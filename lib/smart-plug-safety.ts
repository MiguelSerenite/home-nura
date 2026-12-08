import type { Lang } from '@/lib/i18n'

type SmartPlugCopy = { heading: string; summary: string; uses: string; warning: string; load: string }

export const SMART_PLUG_SAFETY: Record<Lang, SmartPlugCopy> = {
  fr: {
    heading: "Sécurité",
    summary: "Suivre la consommation et couper les veilles",
    uses: "Mesurez la consommation, coupez une veille ou éteignez à distance un appareil compatible oublié. Réservez les horaires aux lampes, guirlandes, ventilateurs ou purificateurs compatibles.",
    warning: "Ne mettez jamais en marche à distance ou par minuterie une friteuse à air, un four, une plaque, un grille-pain, une bouilloire, une cafetière à plaque chauffante ou un radiateur. Restez à côté pendant l’utilisation. Suivez la notice : de nombreux appareils interdisent les commandes externes. Utilisez la prise pour mesurer ou couper une charge compatible, sans lancer de cuisson.",
    load: "Vérifiez sur la prise et dans les deux notices les limites de courant et le type de charge autorisé. Une puissance nominale suffisante ne rend pas un appareil de cuisson ou de chauffe compatible.",
  },
  en: {
    heading: "Safety",
    summary: "Monitor energy use and cut standby power",
    uses: "Track energy use, cut standby power or switch off a compatible device you left on. Set schedules for suitable lamps, string lights, fans or air purifiers.",
    warning: "Never start an air fryer, oven, hob, toaster, kettle, coffee maker with a hotplate or portable heater remotely or on a timer. Stay nearby while it runs. Follow the manual: many appliances forbid external controls. Use the smart plug to monitor or switch off compatible loads. Start cooking at the appliance.",
    load: "Check the current rating and permitted load type in both manuals. A high enough rating does not make an appliance that cooks or heats suitable for smart plug use.",
  },
  de: {
    heading: "Sicherheit",
    summary: "Stromverbrauch messen und Standby-Verbrauch senken",
    uses: "Messen Sie den Stromverbrauch, trennen Sie Geräte im Standby vom Netz oder schalten Sie ein vergessenes, geeignetes Gerät aus der Ferne aus. Zeitpläne eignen sich für kompatible Lampen, Lichterketten, Ventilatoren und Luftreiniger.",
    warning: "Schalten Sie Airfryer, Backofen, Kochfeld, Toaster, Wasserkocher, Kaffeemaschinen mit Warmhalteplatte oder Heizgeräte niemals aus der Ferne oder per Zeitschaltuhr ein. Bleiben Sie während des Betriebs in der Nähe. Beachten Sie die Anleitung: Viele Hersteller untersagen externe Schalter. Nutzen Sie die WLAN-Steckdose zum Messen oder Abschalten geeigneter Geräte und starten Sie den Garvorgang am Gerät.",
    load: "Prüfen Sie in beiden Anleitungen den zulässigen Strom und die Lastart. Eine ausreichende Nennleistung macht Koch- und Heizgeräte nicht für eine smarte Steckdose geeignet.",
  },
  es: {
    heading: "Seguridad",
    summary: "Mide el consumo y corta el gasto en espera",
    uses: "Mide el consumo, corta el gasto en espera o apaga a distancia un aparato compatible que hayas dejado encendido. Reserva los horarios para luces, guirnaldas, ventiladores y purificadores compatibles.",
    warning: "Nunca enciendas a distancia ni con un temporizador una freidora de aire, un horno, una placa, una tostadora, un hervidor, una cafetera con placa caliente o un calefactor. Quédate al lado mientras funcionen. Consulta el manual: muchos fabricantes prohíben los mandos externos. Usa el enchufe para medir el consumo o apagar aparatos compatibles. Inicia la cocción desde el propio aparato.",
    load: "Consulta en ambos manuales la intensidad máxima y el tipo de carga permitido. Una potencia nominal suficiente no hace apto un aparato de cocción o calefacción.",
  },
  it: {
    heading: "Sicurezza",
    summary: "Misura i consumi e riduci lo spreco in standby",
    uses: "Misura i consumi, elimina lo standby o spegni da lontano un dispositivo compatibile rimasto acceso. Usa la programmazione per lampade, catene luminose, ventilatori o purificatori compatibili.",
    warning: "Non accendere mai da remoto o con un timer friggitrici ad aria, forni, piani cottura, tostapane, bollitori, macchine del caffè con piastra riscaldante o stufe. Rimani vicino durante l’uso. Segui il manuale: molti produttori vietano i comandi esterni. Usa la presa per misurare i consumi o spegnere dispositivi compatibili. Avvia la cottura dall’apparecchio.",
    load: "Controlla nei due manuali la corrente massima e il tipo di carico ammesso. La potenza nominale da sola non rende compatibile un apparecchio di cottura o riscaldamento.",
  },
  nl: {
    heading: "Veiligheid",
    summary: "Meet het stroomverbruik en beperk sluipverbruik",
    uses: "Meet het verbruik, schakel sluipverbruik uit of zet een geschikt apparaat dat je bent vergeten op afstand uit. Maak alleen schema’s voor geschikte lampen, lichtsnoeren, ventilatoren of luchtreinigers.",
    warning: "Zet een airfryer, oven, kookplaat, broodrooster, waterkoker, koffiezetapparaat met warmhoudplaat of kachel nooit op afstand of met een timer aan. Blijf in de buurt als het apparaat aanstaat. Volg de handleiding: veel fabrikanten verbieden externe schakelaars. Gebruik de stekker om het verbruik te meten of geschikte apparaten uit te schakelen. Zet een kookapparaat ter plekke aan.",
    load: "Controleer in beide handleidingen de maximale stroom en het toegestane type belasting. Voldoende vermogen maakt een kook- of verwarmingstoestel nog niet geschikt.",
  },
  pl: {
    heading: "Bezpieczeństwo",
    summary: "Mierz zużycie prądu i ogranicz pobór w trybie czuwania",
    uses: "Mierz zużycie, odcinaj tryb czuwania lub wyłączaj zdalnie zgodne urządzenie, które zostało włączone. Harmonogramy stosuj do zgodnych lamp, lampek dekoracyjnych, wentylatorów i oczyszczaczy powietrza.",
    warning: "Nigdy nie uruchamiaj zdalnie ani przez programator frytkownicy beztłuszczowej, piekarnika, płyty, tostera, czajnika, ekspresu z płytą grzewczą ani grzejnika. Podczas pracy zostań przy urządzeniu. Przestrzegaj instrukcji: wielu producentów zabrania sterowania zewnętrznego. Gniazdko służy do pomiaru poboru lub wyłączania zgodnych urządzeń. Gotowanie uruchamiaj na urządzeniu.",
    load: "Sprawdź w obu instrukcjach maksymalne natężenie i dopuszczalny typ obciążenia. Odpowiednia moc znamionowa nie oznacza, że sprzęt do gotowania lub ogrzewania jest zgodny.",
  },
  sv: {
    heading: "Säkerhet",
    summary: "Mät energin och minska standbyförbrukningen",
    uses: "Mät förbrukningen, bryt standbyströmmen eller stäng av en kompatibel apparat som du har glömt. Använd scheman för lämpliga lampor, ljusslingor, fläktar och luftrenare.",
    warning: "Starta aldrig en airfryer, ugn, spishäll, brödrost, vattenkokare, kaffebryggare med värmeplatta eller ett värmeelement på distans eller med timer. Håll dig nära när apparaten används. Följ bruksanvisningen: många tillverkare förbjuder extern styrning. Använd pluggen för att mäta förbrukningen eller stänga av en kompatibel apparat. Starta matlagningen på apparaten.",
    load: "Kontrollera högsta strömstyrka och tillåten lasttyp i båda bruksanvisningarna. Tillräcklig märkeffekt gör inte matlagnings- eller värmeapparater lämpliga för smarta pluggar.",
  },
  us: {
    heading: "Safety",
    summary: "Monitor energy use and cut standby power",
    uses: "Track energy use, cut standby power or switch off a compatible device you left on. Set schedules for suitable lamps, string lights, fans or air purifiers.",
    warning: "Never start an air fryer, oven, cooktop, toaster, kettle, coffee maker with a warming plate or portable space heater remotely or on a timer. Stay nearby while it runs. Follow the manual: many appliances forbid external controls. Use the smart plug to monitor or switch off compatible loads. Start cooking at the appliance.",
    load: "Check the current rating and permitted load type in both manuals. A high enough rating does not make an appliance that cooks or heats suitable for smart plug use.",
  },
  ca: {
    heading: "Safety",
    summary: "Monitor energy use and cut standby power",
    uses: "Track energy use, cut standby power or switch off a compatible device you left on. Set schedules for suitable lamps, string lights, fans or air purifiers.",
    warning: "Never start an air fryer, oven, cooktop, toaster, kettle, coffee maker with a warming plate or portable space heater remotely or on a timer. Stay nearby while it runs. Follow the manual: many appliances forbid external controls. Use the smart plug to monitor or switch off compatible loads. Start cooking at the appliance.",
    load: "Check the current rating and permitted load type in both manuals. A high enough rating does not make an appliance that cooks or heats suitable for smart plug use.",
  },
}
