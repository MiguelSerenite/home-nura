/**
 * Specific models recommended in articles that have no catalog products.
 * Each becomes an Amazon link (product page when the catalog carries the
 * model, else a search), editor's pick first. Extracted from the article
 * copy (Oct 2026).
 */
export const ARTICLE_MODELS: Record<string, readonly string[]> = {
  "centrale-vapeur-comparatif": [
    "Philips PerfectCare 8000 Series PSG8160/30",
    "Philips PerfectCare 7000 Series PSG7130/20",
    "Laurastar Smart U",
    "Tefal Pro Express Ultimate II GV9721",
    "Braun CareStyle 7 Pro IS7286BK"
  ],
  "reveil-lumiere-simulateur-aube-comparatif": [
    "Philips SmartSleep Sleep & Wake-up Light HF3650/01",
    "Philips Wake-up Light HF3520/01",
    "Lumie Bodyclock Shine 300",
    "Beurer WL 75",
    "Beurer WL 50"
  ],
  "robot-lave-vitre-comparatif": [
    "Ecovacs Winbot W2 Omni",
    "Cecotec Conga WinDroid 1090 Double Spray Connected",
    "Hobot 2S",
    "Ecovacs Winbot W2S Omni",
    "Ecovacs Winbot W1 Pro"
  ],
  "borne-recharge-voiture-electrique-maison": [
    "Wallbox Pulsar Max",
    "Easee Charge Lite",
    "Zaptec Go 2",
    "Hager witty one",
    "Schneider Electric EVlink Pro AC"
  ],
  "traceur-objets-connecte-comparatif": [
    "Apple AirTag (2nd generation)",
    "Chipolo POP",
    "Ugreen FineTrack Duo",
    "Samsung Galaxy SmartTag2",
    "Pebblebee Clip Universal"
  ],
  "lave-vaisselle-connecte-guide": [
    "Bosch Serie 6 SMS6ZCI42E",
    "Haier XS 6B0S3FSB",
    "Miele G 7110 SC AutoDos",
    "Siemens iQ500 SN65ZX07CE",
    "LG DF455HSS"
  ],
  "station-electrique-portable-comparatif": [
    "EcoFlow DELTA 3 Plus",
    "BLUETTI Elite 100 V2",
    "EcoFlow RIVER 3 Plus",
    "Anker SOLIX C1000 Gen 2",
    "Jackery Explorer 1000 v2"
  ],
  "motorisation-portail-garage-connecte": [
    "Somfy Ixengo L 3S io Pack Confort",
    "Meross MSG100HK Smart Wi-Fi Garage Door Opener",
    "Hörmann SupraMatic E Serie 4",
    "Somfy Elixo 500 3S io Pack Confort",
    "Shelly 1 Gen4"
  ],
  "diffuseur-huiles-essentielles-connecte": [
    "ASAKUKI Smart Wi-Fi Essential Oil Diffuser 500ml",
    "Maxcio Smart Essential Oil Diffuser 400ml",
    "Aromatherapy Associates Atomiser Connect",
    "Zen'Arôme Diffuseur connecté Prague",
    "Levoit Dual 200S"
  ],
  "coffre-fort-connecte-guide": [
    "Burg-Wächter Combi-Line CL 20 E FS",
    "Burg-Wächter PointSafe P 2 E FS",
    "Yale Smart Safe YSS/250/EB1",
    "Master Lock LX110BEURHRO",
    "Phoenix Next LS7001FB"
  ],
  "lave-linge-connecte-guide": [
    "Bosch Serie 8 WGB256A40",
    "Haier I-Pro Series 7 HW100-B14979",
    "LG W4WR70E6Y",
    "Siemens iQ700 WG44B2A40",
    "Miele WWR 860 WPS"
  ],
  "interrupteur-connecte-comparatif": [
    "Aqara Light Switch H2 EU",
    "Shelly 1PM Gen4",
    "Philips Hue Tap Dial Switch",
    "Legrand Céliane with Netatmo",
    "BTicino Living Now with Netatmo"
  ],
  "box-domotique-hub-comparatif": [
    "Homey Pro (Early 2023)",
    "Aqara Hub M3",
    "Home Assistant Green",
    "IKEA Dirigera",
    "Philips Hue Bridge Pro"
  ],
  "alarme-exterieure-detecteur-jardin": [
    "Ajax MotionProtect Outdoor",
    "Ring Alarm Outdoor Siren",
    "Philips Hue Outdoor Motion Sensor",
    "Ajax StreetSiren",
    "Ring Alarm Outdoor Contact Sensor"
  ],
  "rideau-motorise-connecte-guide": [
    "SwitchBot Curtain 3",
    "Aqara Curtain Driver E1",
    "Eve MotionBlinds Upgrade Kit",
    "Aqara Roller Shade Driver E1",
    "Somfy Glydea Ultra 35"
  ],
  "batterie-domestique-stockage-solaire": [
    "Anker SOLIX Solarbank 3 E2700 Pro",
    "Marstek Venus E 3.0",
    "Tesla Powerwall 3",
    "Zendure SolarFlow 2400 AC",
    "EcoFlow STREAM Ultra"
  ],
  "humidificateur-connecte-comparatif": [
    "BONECO H700 SMART",
    "Levoit Classic 300S",
    "Dyson Purifier Humidify+Cool Formaldehyde PH04",
    "Levoit OasisMist 1000S",
    "Xiaomi Smart Humidifier 2"
  ],
  "detecteur-mouvement-connecte-comparatif": [
    "Aqara Motion and Light Sensor P2",
    "IKEA MYGGSPRAY",
    "Aqara Presence Sensor FP2",
    "Philips Hue Motion Sensor",
    "Eve Motion"
  ],
  "compteur-energie-connecte-comparatif": [
    "Shelly Pro 3EM",
    "Shelly EM Gen3",
    "Lixee ZLinky_TIC",
    "Ecojoko",
    "Tibber Pulse P1"
  ],
  "climatiseur-mobile-connecte-comparatif": [
    "Midea PortaSplit",
    "Midea Silent Cool 26 Pro WF",
    "Trotec PAC 3910 X WiFi",
    "De'Longhi Pinguino PAC EL112 CST WiFi",
    "Olimpia Splendid Dolceclima Air Pro 14 HP WiFi"
  ],
  // The two Spanish portable-AC guides cite no model in their copy: they get
  // the portable ACs and fans compared in the confort-air comparisons
  // (climatiseur-mobile-connecte-comparatif, ventilador-silencioso-dormitorio).
  "aire-acondicionado-portatil-no-enfria": [
    "Midea PortaSplit",
    "Midea Silent Cool 26 Pro WF",
    "Trotec PAC 3910 X WiFi",
    "De'Longhi Pinguino PAC EL112 CST WiFi",
    "Olimpia Splendid Dolceclima Air Pro 14 HP WiFi"
  ],
  "aire-acondicionado-portatil-sin-tubo": [
    "Midea PortaSplit",
    "De'Longhi Pinguino PAC EL112 CST WiFi",
    "Cecotec EnergySilence 1040 SmartExtreme",
    "Rowenta Turbo Silence Extreme+",
    "Duux Whisper Flex 2 Smart"
  ],
  "robot-piscine-comparatif": [
    "Dolphin S300i",
    "Dolphin E35i",
    "Beatbot AquaSense 2 Pro",
    "Aiper Scuba X1",
    "Dolphin Liberty 400"
  ],
  "grill-pellet-plancha-connecte-comparatif": [
    "Weber Searwood 600",
    "Ninja Woodfire Pro Connect XL",
    "Weber Genesis EPX-335 Smart",
    "Traeger Woodridge Pro",
    "Traeger Ironwood XL"
  ],
  "eclairage-connecte-comparatif": [
    "Philips Hue White and Color Ambiance E27",
    "TP-Link Tapo L535E",
    "Govee RGBIC LED Strip H619A",
    "IKEA KAJPLATS E27 CWS globe 1055lm",
    "Philips Hue Ambiance Gradient Lightstrip 2m"
  ],
  "ventilateur-connecte-comparatif": [
    "Dyson Purifier Cool Formaldehyde TP09",
    "Xiaomi Smart Standing Fan 2 Pro",
    "Dyson Purifier Hot+Cool Formaldehyde HP09",
    "Duux Whisper Flex 2 Smart",
    "SwitchBot Battery Circulator Fan 2 Pro"
  ],
  "volets-roulants-connectes-guide": [
    "Somfy Oximo io",
    "Somfy Oximo RTS",
    "VELUX INTEGRA Solar Roller Shutter",
    "Somfy TaHoma Switch",
    "Shelly 2PM Gen4"
  ],
  "camera-interieure-sans-abonnement": [
    "Eufy Indoor Cam E220",
    "TP-Link Tapo C220",
    "Reolink E1 Pro",
    "Aqara Camera Hub G3",
    "Xiaomi Mi 360° Camera (1080p)"
  ],
  "aspirateur-sans-fil-comparatif-2026": [
    "Dyson V15 Detect",
    "Rowenta X-Force Flex 15.60",
    "Samsung Bespoke Jet AI",
    "LG CordZero A9K"
  ],
  "interphone-video-connecte": [
    "Philips WelcomeEye Connect 3",
    "BTicino Classe 100X",
    "Ring Intercom Video",
    "BTicino Classe 300EOS with Netatmo",
    "Comelit Visto Wi-Fi KVV8101"
  ],
  "nettoyeur-vapeur-connecte": [
    "Kärcher SC 5 EasyFix",
    "Black+Decker BHSM1610DSM",
    "Bissell PowerFresh Slim Steam",
    "Kärcher SC 3 EasyFix",
    "Polti Vaporetto Smart 100_T"
  ],
  "detection-fuite-eau-connectee": [
    "Aqara Water Leak Sensor T1",
    "Shelly Flood Gen4",
    "Aqara Valve Controller T1",
    "Eve Water Guard"
  ],
  "qualite-air-interieur-capteurs": [
    "Airthings View Plus",
    "Netatmo Smart Indoor Air Quality Monitor",
    "Aranet4 Home",
    "Awair Element",
    "Airthings Wave Plus"
  ],
  "radiateur-electrique-connecte-guide": [
    "Thermor Equateur 4",
    "Sauter Orosi 2",
    "Mill Gentle Air WiFi",
    "Atlantic Oniris",
    "Rointe Kyros WiFi"
  ],
  "detecteur-fumee-connecte-comparatif": [
    "Netatmo Smart Smoke Alarm",
    "X-Sense XS01-WX",
    "Netatmo Smart Carbon Monoxide Alarm",
    "Bosch Smart Home Twinguard",
    "Aqara Smoke Detector"
  ],
  "airfryer-economies-energie": [
    "Philips Airfryer Série 3000 XL - 6.2L",
    "Moulinex Easy Fry Max 5L",
    "Ninja Foodi MAX Double Stack XL Air Fryer - 9.5L",
    "Xiaomi Smart Air Fryer Pro 4L",
    "Cosori Dual Blaze Smart Air Fryer - 6.4L"
  ],
  "airfryer-simple-vs-double-panier": [
    "Ninja Foodi MAX Double Stack XL Air Fryer - 9.5L",
    "Ninja Foodi FlexDrawer 10.4L Double Zone",
    "Philips Airfryer Série 3000 XL - 6.2L",
    "Cosori Dual Blaze Smart Air Fryer - 6.4L",
    "Moulinex Easy Fry Max 5L"
  ],
  "airfryer-vs-friteuse-traditionnelle": [
    "Philips Airfryer Série 3000 XL - 6.2L",
    "Tefal ActiFry Genius XL 2in1 - 1.7kg",
    "Ninja Foodi FlexDrawer 10.4L Double Zone"
  ],
  "alarme-maison-sans-abonnement": [
    "Ajax StarterKit 4G",
    "Somfy Home Alarm Advanced",
    "Ring Alarm Pack M (Gen 2)",
    "eufy HomeBase S380"
  ],
  "arrosage-connecte-intelligent": [
    "GARDENA smart Water Control Set",
    "Eve Aqua",
    "GARDENA smart Irrigation Control",
    "LinkTap G2S",
    "Hunter Pro-HC"
  ],
  "balance-cuisine-connectee-comparatif": [
    "Etekcity Smart Nutrition Scale",
    "Renpho Balance Cuisine Connectée",
    "Beurer KS 34 XL Balance Diététique",
    "Acaia Pearl"
  ],
  "balkonkraftwerk-panneau-solaire-balcon": [
    "Hoymiles HMS-800W-2T",
    "Anker SOLIX Solarbank 3 E2700 Pro",
    "EcoFlow STREAM Ultra",
    "Anker SOLIX MI80",
    "Zendure SolarFlow 800 Pro 2"
  ],
  "barbecue-connecte-thermometre-guide": [
    "MEATER Pro Thermomètre Sans Fil Longue Portée",
    "MEATER Plus Thermomètre Sans Fil Bluetooth 50m",
    "Inkbird IBT-4XS Thermomètre Bluetooth 4 Sondes",
    "Inkbird IBBQ-4BW",
    "MEATER Pro XL"
  ],
  "cafetiere-connectee-guide": [
    "De'Longhi Magnifica Evo ECAM290.51.B",
    "Philips 5500 LatteGo Series EP5541/50",
    "Krups Evidence One EA895N10",
    "De'Longhi Rivelia EXAM440.55.B",
    "Melitta Barista TS Smart F86/0-100"
  ],
  "capteur-sol-humidite-jardin": [
    "Gardena smart Sensor",
    "Ecowitt WH51",
    "ThirdReality Smart Soil Moisture Sensor Gen2",
    "Xiaomi Mi Flora"
  ],
  "cave-vin-connectee-guide": [
    "La Sommelière ECELLAR185",
    "Haier Wine Bank 50 HWS77GDAU1",
    "Liebherr WPbli 5231 GrandCru Selection",
    "Haier Wine Bank 50 HWS42GDAU1"
  ],
  "climatiseur-mobile-vs-ventilateur": [
    "De'Longhi Pinguino PAC EL112 CST WiFi",
    "Xiaomi Smart Standing Fan 2 Pro",
    "Midea PortaSplit",
    "Rowenta Turbo Silence Extreme+",
    "Duux Whisper Flex 2 Smart"
  ],
  "comment-choisir-airfryer-famille": [
    "Ninja Foodi MAX Double Stack XL Air Fryer - 9.5L",
    "Ninja Foodi FlexDrawer 10.4L Double Zone",
    "Philips Airfryer Combi XXL Connecté - 8.3L",
    "Philips Airfryer Série 3000 XL - 6.2L",
    "Cosori Dual Blaze Smart Air Fryer - 6.4L"
  ],
  "comparatif-airfryer-connecte-2026": [
    "Philips Airfryer Combi XXL Connecté - 8.3L",
    "Xiaomi Smart Air Fryer Pro 4L",
    "Cosori Dual Blaze Smart Air Fryer - 6.4L",
    "Philips Airfryer 5000 Series XXL Connected HD9285",
    "Xiaomi Smart Air Fryer 6.5L"
  ],
  "comparatif-camera-surveillance-exterieure": [
    "eufyCam S3 Pro",
    "TP-Link Tapo C520WS",
    "Reolink RLC-833A",
    "Reolink Argus 4 Pro",
    "eufy SoloCam S340"
  ],
  "comparatif-multicuiseur-connecte": [
    "Moulinex Cookeo Touch WiFi - 6L",
    "Ninja Foodi MAX 15-en-1 SmartLid OP500EU - 7.5L",
    "Instant Pot Duo Plus WhisperQuiet - 5.7L",
    "Moulinex Cookeo Touch Pro WiFi",
    "Tefal Cook4me Touch WiFi"
  ],
  "comparatif-purificateur-air-allergie": [
    "Levoit Core 400S",
    "Levoit Core 300S",
    "Blueair Blue Pure 411i Max",
    "Philips AC2939/10",
    "Xiaomi Smart Air Purifier 4"
  ],
  "comparatif-robot-aspirateur-laveur": [
    "Dreame X50 Ultra Complete",
    "Dreame L40 Ultra",
    "Roborock Qrevo Curv 2 Flow",
    "Ecovacs Deebot X8 Pro Omni",
    "Narwal Freo Z Ultra"
  ],
  "comparatif-smart-plugs-mesure-energie": [
    "TP-Link Tapo P115 Prise Connectée avec Suivi Conso",
    "Meross MSS210P Prise Connectée HomeKit 16A (lot de 2)",
    "TP-Link Tapo P100 Pack de 4 Prises Connectées",
    "Shelly Plug S Gen3",
    "Eve Energy (Matter)"
  ],
  "cookeo-vs-thermomix-vs-airfryer": [
    "Moulinex Cookeo Touch WiFi - 6L",
    "Philips Airfryer Série 3000 XL - 6.2L",
    "Ninja Foodi MAX Double Stack XL Air Fryer - 9.5L",
    "Instant Pot Duo Plus WhisperQuiet - 5.7L",
    "Ninja Foodi MAX SmartLid OL750EU"
  ],
  "guide-cuisine-connectee-2026": [
    "Moulinex Cookeo Touch WiFi - 6L",
    "TP-Link Tapo P115 Prise Connectée avec Suivi Conso",
    "MEATER Plus Thermomètre Sans Fil Bluetooth 50m",
    "Etekcity Smart Nutrition Scale",
    "Inkbird IBT-4XS Thermomètre Bluetooth 4 Sondes"
  ],
  "guide-domotique-economie-energie-2026": [
    "tado Smart Radiator Thermostat X Starter Kit",
    "TP-Link Tapo P110M",
    "Shelly Pro 3EM",
    "Netatmo Smart Thermostat",
    "Shelly Plug S Gen3"
  ],
  "guide-purificateur-air-2026": [
    "Levoit Core 300S",
    "Xiaomi Smart Air Purifier 4",
    "Philips AC2939/10",
    "Levoit Core 400S",
    "Blueair Blue Pure 411i Max"
  ],
  "guide-robot-aspirateur-2026": [
    "Roborock Qrevo Curv",
    "Roborock Q7 M5+",
    "Dreame X50 Ultra Complete",
    "Ecovacs Deebot T50 Omni",
    "Roborock Saros 10R"
  ],
  "heissluftfritteuse-fuer-2-personen": [
    "Xiaomi Smart Air Fryer Pro 4L",
    "Philips Airfryer 3000 Series L HD9252",
    "Ninja AF100"
  ],
  "heissluftfritteuse-stromverbrauch-kosten": [
    "Xiaomi Smart Air Fryer Pro 4L",
    "Philips Airfryer Série 3000 XL - 6.2L",
    "Ninja Foodi FlexDrawer 10.4L Double Zone"
  ],
  "histoire-evolution-airfryer": [
    "Ninja Foodi FlexDrawer 10.4L Double Zone",
    "Philips Airfryer Série 3000 XL - 6.2L",
    "Tefal ActiFry Genius XL 2in1 - 1.7kg",
    "Philips Airfryer Combi XXL Connecté - 8.3L",
    "Ninja Foodi MAX Double Stack XL Air Fryer - 9.5L"
  ],
  "meilleur-airfryer-petit-budget": [
    "Moulinex Easy Fry Max 5L",
    "Xiaomi Smart Air Fryer Pro 4L",
    "Philips Airfryer Série 2000 4,2 L NA221/00",
    "Ninja Air Fryer AF100EU"
  ],
  "ninja-vs-philips-quel-choisir": [
    "Ninja Foodi FlexDrawer 10.4L Double Zone",
    "Philips Airfryer Série 3000 XL - 6.2L",
    "Philips Airfryer Combi XXL Connecté - 8.3L",
    "Ninja Foodi MAX Double Stack XL Air Fryer - 9.5L",
    "Ninja Foodi MAX Dual Zone AF400EU 9.5L"
  ],
  "robot-aspirateur-poils-animaux": [
    "Roborock S8 MaxV Ultra",
    "Dreame X40 Ultra",
    "iRobot Roomba j9+",
    "Roborock Saros Z70",
    "Ecovacs Deebot T30 Pro"
  ],
  "robot-cuiseur-connecte-comparatif": [
    "Moulinex i-Companion Touch XL",
    "Cecotec Mambo Touch",
    "Kenwood Cooking Chef XL KCL95.424SI",
    "Magimix Cook Expert Connect"
  ],
  "serrure-connectee-guide": [
    "Nuki Smart Lock Pro (5th generation)",
    "Nuki Smart Lock Go",
    "Aqara Smart Lock U200",
    "Tedee GO 2",
    "Yale Linus Smart Lock L2"
  ],
  "station-meteo-connectee-comparatif": [
    "Ecowitt HP2551",
    "Bresser Wi-Fi ClearView Weather Station 7-in-1",
    "Netatmo Smart Weather Station",
    "Davis Vantage Vue",
    "Ecowitt Wittboy Pro HP2564"
  ],
  "test-cosori-dual-blaze": [
    "Cosori Dual Blaze Smart Air Fryer - 6.4L",
    "Philips Airfryer Série 3000 XL - 6.2L",
    "Ninja Foodi MAX Double Stack XL Air Fryer - 9.5L",
    "Philips Airfryer Combi XXL Connecté - 8.3L"
  ],
  "test-moulinex-easy-fry-max": [
    "Moulinex Easy Fry Max 5L",
    "Cosori Dual Blaze Smart Air Fryer - 6.4L",
    "Philips Airfryer Série 3000 XL - 6.2L",
    "Xiaomi Smart Air Fryer Pro 4L"
  ],
  "test-ninja-foodi-flexdrawer": [
    "Ninja Foodi FlexDrawer 10.4L Double Zone",
    "Ninja Foodi MAX Double Stack XL Air Fryer - 9.5L",
    "Philips Airfryer Combi XXL Connecté - 8.3L",
    "Cosori Dual Blaze Smart Air Fryer - 6.4L"
  ],
  "test-ninja-foodi-max-dual-zone": [
    "Ninja Foodi MAX Double Stack XL Air Fryer - 9.5L",
    "Ninja Foodi FlexDrawer 10.4L Double Zone",
    "Philips Airfryer Combi XXL Connecté - 8.3L",
    "Cosori Dual Blaze Smart Air Fryer - 6.4L"
  ],
  "test-philips-airfryer-3000-xl": [
    "Philips Airfryer Série 3000 XL - 6.2L",
    "Cosori Dual Blaze Smart Air Fryer - 6.4L",
    "Ninja Foodi FlexDrawer 10.4L Double Zone",
    "Moulinex Easy Fry Max 5L",
    "Philips Airfryer Combi XXL Connecté - 8.3L"
  ],
  "test-xiaomi-smart-air-fryer-pro": [
    "Xiaomi Smart Air Fryer Pro 4L",
    "Philips Airfryer Série 3000 XL - 6.2L",
    "Moulinex Easy Fry Max 5L",
    "Cosori Dual Blaze Smart Air Fryer - 6.4L"
  ],
  "saugroboter-tierhaare-test": [
    "Roborock S8 MaxV Ultra",
    "Dreame X40 Ultra",
    "Ecovacs Deebot T30 Pro Omni",
    "iRobot Roomba Max 705 Vac",
    "Roborock Saros Z70"
  ],
  "deshumidificateur-connecte-guide": [
    "Meaco Arete Two 20L",
    "Comfee MDDF-16DEN7-WF",
    "Xiaomi Smart Dehumidifier Lite",
    "De'Longhi Tasciugo AriaDry Multi DDSX220WF",
    "Inventor EVA II PRO WiFi 20L"
  ],
  "guide-jardin-connecte-2026": [
    "Mammotion LUBA 3 AWD 5000",
    "Husqvarna Automower 450X NERA",
    "Gardena SILENO City 600",
    "Segway Navimow i208 AWD",
    "ECOVACS GOAT O600 RTK"
  ],
  "mejor-aire-acondicionado-bajo-consumo": [
    "Mitsubishi Electric MSZ-AY35VGK",
    "Haier Flexis Plus 3,5 kW",
    "Daikin Perfera FTXM35R",
    "LG DUALCOOL AI Air 3,5 kW",
    "Daikin Sensira FTXF35E"
  ],
  "robot-aspirador-piso-pequeno": [
    "eufy Auto-Empty C10",
    "Xiaomi Robot Vacuum E5",
    "Roborock Q7 M5",
    "Roborock Saros 10R"
  ],
  "eclairage-exterieur-solaire-connecte": [
    "eufy Solar Wall Light Cam S120",
    "Govee Outdoor Solar String Lights",
    "Philips Hue Lily Outdoor Spot Base Kit",
    "Philips Hue Calla Outdoor Pedestal",
    "Steinel XSolar L-S ONE"
  ],
  "sonnette-video-sans-abonnement": [
    "Eufy Video Doorbell E340",
    "TP-Link Tapo D235",
    "Aqara Video Doorbell G4",
    "Reolink Video Doorbell WiFi",
    "Reolink Battery Doorbell"
  ],
  "meilleur-airfryer-xxl-grande-famille": [
    "Ninja Foodi FlexDrawer 10.4L Double Zone",
    "Ninja Foodi MAX Double Stack XL Air Fryer - 9.5L",
    "Philips Airfryer Combi XXL Connecté - 8.3L",
    "Ninja Foodi MAX Dual Zone AF400EU 9.5L",
    "Tefal Dual Easy Fry EY9018 8.3L"
  ],
  "robot-aspirateur-vs-balai": [
    "Roborock Qrevo Curv",
    "Dyson V15 Detect",
    "Roborock Q7 M5+",
    "Rowenta X-Force Flex 15.60",
    "Dreame X50 Ultra Complete"
  ],
  "guide-securite-maison-connectee-2026": [
    "Ajax StarterKit 4G",
    "Eufy Video Doorbell E340",
    "Nuki Smart Lock Pro (5th generation)",
    "eufyCam S3 Pro",
    "Eufy Indoor Cam E220"
  ],
  "tendances-maison-connectee-2026": [
    "Aqara Hub M3",
    "Eve Thermo",
    "Reolink Argus 4 Pro",
    "eufyCam S3 Pro",
    "Home Assistant Green"
  ],
  "meilleur-aspirateur-laveur-2026": [
    "Dreame H15 Pro",
    "Dreame H14 Pro",
    "Dyson WashG1",
    "Tineco Floor One S7 Pro",
    "Roborock Flexi Pro"
  ],
  "maison-connectee-matter-thread-2026": [
    "Aqara Hub M3",
    "IKEA DIRIGERA",
    "Apple HomePod mini",
    "Amazon Echo Dot Max",
    "Google Nest Hub (2nd gen)"
  ],
  "piscine-connectee-guide": [
    "Ondilo ICO Pool V2",
    "iopool EcO",
    "Dolphin S300i",
    "Zodiac eXO iQ",
    "Beatbot AquaSense 2 Pro"
  ],
  "ventilador-silencioso-dormitorio": [
    "Duux Whisper Flex 2 Smart",
    "Xiaomi Smart Standing Fan 2 Pro",
    "Dyson Purifier Cool Formaldehyde TP09",
    "Cecotec EnergySilence 1040 SmartExtreme",
    "Rowenta Turbo Silence Extreme+"
  ],
  "test-philips-combi-xxl-connected": [
    "Philips Airfryer Combi XXL Connecté - 8.3L",
    "Ninja Foodi MAX Double Stack XL Air Fryer - 9.5L",
    "Cosori Dual Blaze Smart Air Fryer - 6.4L",
    "Ninja Foodi FlexDrawer 10.4L Double Zone"
  ],
  "thermostat-connecte-pompe-chaleur": [
    "tado Heat Pump Optimizer X",
    "Netatmo Thermostat Original",
    "Honeywell Home T6",
    "tado Smart Thermostat X"
  ],
  "tondeuse-robot-sans-fil-perimetrique": [
    "ECOVACS GOAT A1600 RTK",
    "Segway Navimow i105E",
    "Mammotion LUBA 2 AWD 3000X",
    "Husqvarna Automower 310E NERA",
    "Worx Landroid Vision M600"
  ],
  "waermepumpentrockner-vergleich": [
    "Bosch Serie 8 WRB247C40",
    "Beko B7T88209",
    "Miele TQ 1000 WP Nova Edition",
    "AEG 9000X TR9XW80890",
    "Samsung DV90F09F4SU2"
  ]
}

const MAX_MODELS = 5

const XIAOMI_LITE_EDITIONS: ReadonlySet<string> = new Set(['nl', 'de', 'it', 'es'])

export function getArticleModels(slug: string, lang?: string): readonly string[] {
  const cited = (ARTICLE_MODELS[slug] ?? []).slice(0, MAX_MODELS)
  if (slug === 'guide-purificateur-air-2026' && lang && XIAOMI_LITE_EDITIONS.has(lang)) {
    return [...cited, 'Xiaomi Smart Air Purifier 4 Lite']
  }
  return cited
}
