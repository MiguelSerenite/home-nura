import type { BlogArticle } from '../types'

export const article: BlogArticle = {
  slug: 'station-meteo-connectee-comparatif',
  category: 'comparatifs',
  pillar: 'confort-air',
  relatedSlugs: ['guide-jardin-connecte-2026', 'qualite-air-interieur-capteurs', 'arrosage-connecte-intelligent'],
  datePublished: '2026-04-16',
  dateModified: '2026-10-09',
  readingTime: 8,
  images: [
    {
      src: 'https://images.unsplash.com/photo-1598287504038-11135345fb14?w=800&q=80&auto=format&fit=crop',
      alt: {
        fr: 'Capteur météo extérieur tout-en-un fixé sur un mât dans un enclos herbeux',
        en: 'All-in-one outdoor weather sensor mounted on a mast in a grassy enclosure',
        de: 'All-in-one-Außensensor einer Wetterstation an einem Mast auf einer Wiese',
        es: 'Sensor meteorológico exterior todo en uno, fijado en un mástil en un recinto con césped',
        it: 'Sensore meteo esterno tutto in uno montato su un palo, in un prato recintato',
        nl: 'Alles-in-één buitensensor van een weerstation op een mast, in een omheind grasveld',
        pl: 'Zewnętrzny czujnik pogodowy typu „wszystko w jednym” zamontowany na maszcie na ogrodzonym, trawiastym terenie',
        sv: 'Väderstationens allt-i-ett-givare för utomhusbruk, monterad på en mast i en gräsbevuxen inhägnad',
        us: 'All-in-one outdoor weather sensor mounted on a pole in a grassy, fenced-in area',
        ca: 'All-in-one outdoor weather sensor mounted on a pole in a fenced grassy area',
      },
    },
  ],
  title: {
    fr: "Station météo connectée – Netatmo ou Ecowitt ?",
    en: "Home weather stations for rain and wind",
    de: "WLAN-Wetterstation mit Regen- und Windmesser",
    es: 'Estación meteorológica conectada 2026: comparativa Netatmo, Ecowitt, Davis y Bresser',
    it: "Stazione meteo Wi-Fi con pioggia e vento",
    nl: 'Slim weerstation 2026: Netatmo, Ecowitt, Davis en Bresser vergeleken',
    pl: 'Inteligentna stacja pogodowa 2026: porównanie Netatmo, Ecowitt, Davis i Bresser',
    sv: 'Smart väderstation 2026: Netatmo, Ecowitt, Davis och Bresser jämförda',
    us: 'Best Smart Weather Stations 2026: Netatmo vs. Ecowitt vs. Davis vs. Bresser',
    ca: 'Smart Weather Station 2026: Netatmo vs Ecowitt vs Davis vs Bresser Compared',
  },
  excerpt: {
    fr: "La HP2551 mesure pluie et vent dès l’achat. Chez Netatmo, vérifiez les deux modules du pack.",
    en: "Ecowitt includes rain and wind measurement with the HP2551. The standard Netatmo kit needs two extras.",
    de: "Die Ecowitt HP2551 erfasst Regen und Wind ab Werk. Bei Netatmo sind dafür zwei Zusatzmodule nötig.",
    es: '¿Qué estación meteorológica conectada elegir en 2026? Comparamos Ecowitt HP2551, Wittboy Pro, Netatmo, Bresser ClearView y Davis Vantage Vue: sensores, lluvia y viento, CO₂, apps y domótica.',
    it: "Ecowitt HP2551 include entrambi i sensori. Per Netatmo controlla se il kit comprende i due accessori.",
    nl: 'Welk slim weerstation kies je in 2026? Ecowitt HP2551, Wittboy Pro, Netatmo, Bresser ClearView en Davis Vantage Vue vergeleken op sensoren, regen en wind, CO2, apps en domotica.',
    pl: 'Jaką inteligentną stację pogodową wybrać w 2026 roku? Porównujemy Ecowitt HP2551, Wittboy Pro, Netatmo, Bresser ClearView i Davis Vantage Vue: czujniki, pomiar opadów i wiatru, CO2, aplikacje i integrację z inteligentnym domem.',
    sv: 'Vilken smart väderstation ska du välja 2026? Ecowitt HP2551, Wittboy Pro, Netatmo, Bresser ClearView och Davis Vantage Vue jämförda: givare, regn och vind, CO2, appar och smarta hem.',
    us: 'Which smart home weather station should you buy in 2026? The Ecowitt HP2551, Wittboy Pro, Netatmo, Bresser ClearView and Davis Vantage Vue compared on sensors, rain and wind, CO2, apps and smart home integration.',
    ca: 'Which smart weather station should you buy in 2026? Ecowitt HP2551, Wittboy Pro, Netatmo, Bresser ClearView and Davis Vantage Vue compared on sensors, rain and wind, CO2, apps and smart home.',
  },
  content: {
    fr: `<h2>Que faut-il acheter pour mesurer la pluie et le vent ?</h2>
<p>Pour savoir si le jardin a reçu assez de pluie, regardez le cumul en millimètres. Pour décider d’arroser une jardinière abritée, vérifiez aussi la terre dans le pot. Le pluviomètre installé dans la pelouse ne mesure pas ce que reçoit le balcon.</p>
<table>
<caption>Équipement à comparer pour obtenir les deux mesures</caption>
<thead><tr><th scope="col">Station</th><th scope="col">Pluie et vent</th><th scope="col">À vérifier dans le panier</th></tr></thead>
<tbody>
<tr><th scope="row"><a href="https://shop.ecowitt.com/collections/weather-station/products/hp2551">Ecowitt HP2551</a></th><td>Module extérieur WS69 inclus</td><td>Une seule installation pour les deux mesures. Prévoyez un emplacement dégagé.</td></tr>
<tr><th scope="row"><a href="https://shop.ecowitt.com/collections/starter-product/products/wittboy-pro-hp2564">Wittboy Pro HP2564</a></th><td>Capteur WS90 inclus</td><td>La pluie est détectée par les impacts des gouttes et le vent par ultrasons.</td></tr>
<tr><th scope="row"><a href="https://helpcenter.netatmo.com/hc/en-us/articles/360020909012-How-many-modules-can-be-added-to-a-Smart-Home-Weather-Station">Netatmo</a></th><td>Pluviomètre et anémomètre en option</td><td>Ajoutez les deux au prix du kit de base si vous voulez aussi le CO₂ intérieur.</td></tr>
</tbody>
</table>
<p>Pour 20 m² de potager, 5 mm de pluie représentent 100 litres tombés sur la parcelle avant ruissellement. Une <a href="/fr/blog/capteur-sol-humidite-jardin">sonde au niveau des racines</a> aide à savoir ce qui reste dans la terre.</p>
<p>Voir aussi · <a href="/fr/confort-air/stations-meteo">stations météo connectées</a></p>

<h2>À quoi sert une station météo connectée ?</h2>
<p>Une station météo connectée relève les conditions <strong>chez vous</strong>, et non à la station officielle la plus proche, parfois située à plusieurs kilomètres. Elle mesure au minimum la température, l'humidité et la pression ; les modèles plus complets ajoutent la pluviométrie, la vitesse et la direction du vent, l'indice UV et l'ensoleillement. Les données remontent sur votre smartphone, s'archivent sur plusieurs années et peuvent déclencher des automatisations.</p>
<p>Trois usages reviennent le plus souvent :</p>
<ul>
<li><strong>Le jardin :</strong> savoir combien il a plu cette semaine, anticiper une gelée ou suspendre l'arrosage automatique. Notre <a href="/fr/blog/guide-jardin-connecte-2026">guide du jardin connecté</a> détaille ces scénarios.</li>
<li><strong>La maison :</strong> fermer les volets ou rentrer le store banne quand le vent forcit, piloter le chauffage selon la température extérieure réelle.</li>
<li><strong>La passion :</strong> suivre l'évolution de la pression avant un orage, partager ses relevés sur des réseaux comme Weather Underground ou Weathercloud.</li>
</ul>

<h2>Les critères pour bien choisir</h2>
<h3>Les grandeurs mesurées</h3>
<p>C'est le premier tri. Un capteur « 7-en-1 » regroupe sur un même mât température, humidité, pluie, vitesse du vent, direction du vent, UV et luminosité. Un système modulaire comme Netatmo commence par la température, l'humidité et la pression, puis s'étend avec un pluviomètre et un anémomètre vendus séparément. Si la pluie et le vent vous intéressent, comparez donc le prix du kit complet, pas celui de la base.</p>
<h3>La qualité de l'air intérieur</h3>
<p>Seule la Netatmo de ce comparatif intègre un capteur de CO2 dans son module intérieur. Ecowitt propose des capteurs de particules fines et de CO2 en option. Pour aller plus loin sur ce sujet, consultez notre guide des <a href="/fr/blog/qualite-air-interieur-capteurs">capteurs de qualité de l'air intérieur</a>.</p>
<h3>La connectivité et la domotique</h3>
<p>Vérifiez l'application du fabricant, la compatibilité avec Apple Maison, Alexa ou Google, et surtout l'intégration à Home Assistant si vous l'utilisez. Une intégration <strong>locale</strong> (sans passer par le cloud) réagit plus vite et continue de fonctionner si Internet tombe.</p>
<h3>La portée radio et l'alimentation</h3>
<p>Le capteur extérieur communique avec la console intérieure par radio (868 MHz en Europe pour Ecowitt, Bresser et Davis). La portée annoncée est mesurée en champ libre : murs, haies et toitures la réduisent fortement. Côté alimentation, un capteur solaire avec piles de secours évite les changements de piles fréquents ; le module extérieur Netatmo fonctionne, lui, sur deux piles AAA.</p>
<h3>L'écran</h3>
<p>Ecowitt, Bresser et Davis fournissent une console avec écran, pratique pour consulter la météo d'un coup d'œil sans sortir son téléphone. Netatmo n'a pas d'écran : tout passe par l'application.</p>

<h2>Les 5 meilleures stations météo connectées en 2026</h2>

<h3>1. Ecowitt HP2551 : la plus complète pour son prix</h3>
<p>Le kit <strong>Ecowitt HP2551</strong> associe une console Wi-Fi HP2550 à grand écran couleur TFT, un capteur intérieur (température, humidité, pression) et le capteur extérieur 7-en-1 <strong>WS69</strong> : température, humidité, pluviomètre à auget, vitesse et direction du vent, luminosité et UV. Ce dernier fonctionne à l'énergie solaire, avec deux piles AA en secours.</p>
<ul>
<li><strong>Points forts :</strong> toutes les mesures essentielles dès la boîte, écran couleur lisible, envoi des données vers Ecowitt, Weather Underground, Weathercloud ou WOW, intégration Ecowitt officielle et locale dans Home Assistant, très large choix de capteurs additionnels (humidité du sol, piscine, particules fines, foudre, fuite d'eau).</li>
<li><strong>Limites :</strong> application fonctionnelle mais moins soignée que celle de Netatmo, pas de compatibilité Apple Maison native, pièces mobiles (coupelles, auget) à nettoyer de temps en temps.</li>
<li><strong>Pour qui :</strong> les jardiniers, les utilisateurs de Home Assistant et tous ceux qui veulent une station complète sans multiplier les achats.</li>
</ul>

<h3>2. Netatmo Smart Weather Station : la plus élégante, avec CO2</h3>
<p>La <strong>Netatmo Smart Weather Station</strong> se compose de deux cylindres en aluminium. Le module intérieur mesure la température, l'humidité, la pression, le niveau sonore et le <strong>CO2</strong> (de 0 à 5 000 ppm selon le fabricant) ; le module extérieur relève la température et l'humidité, avec une précision annoncée de ±0,3 °C. Les relevés sont mis à jour toutes les 5 minutes.</p>
<ul>
<li><strong>Points forts :</strong> design discret, application claire avec historiques et alertes, compatibilité <strong>Apple HomeKit</strong> et Amazon Alexa, intégration Netatmo officielle dans Home Assistant (via le cloud), modules intérieurs supplémentaires pour d'autres pièces, aucun abonnement.</li>
<li><strong>Limites :</strong> pas de pluie ni de vent sans le Netatmo Smart Rain Gauge et le Netatmo Smart Anemometer, vendus séparément ; pas d'UV ni de luminosité ; pas d'écran ; module extérieur sur piles (jusqu'à deux ans selon Netatmo).</li>
<li><strong>Pour qui :</strong> ceux qui veulent surtout surveiller l'air intérieur et la température extérieure, dans un foyer équipé d'Apple Maison.</li>
</ul>

<h3>3. Bresser Wi-Fi ClearView 7-en-1 : l'écran tout-en-un à prix doux</h3>
<p>La <strong>Bresser Wi-Fi ClearView</strong> avec capteur 7-en-1 réunit vitesse et direction du vent, humidité, température, pluie, UV et luminosité, transmis en 868 MHz jusqu'à 150 m en champ libre. Sa console à écran couleur de 21,3 cm affiche valeurs actuelles, historiques et une tendance météo locale à 12-24 heures.</p>
<ul>
<li><strong>Points forts :</strong> tout est lisible sur l'écran sans smartphone, alarmes min/max programmables et alerte gel, envoi des relevés vers Weather Underground, Weathercloud et AWEKAS, marque allemande bien implantée en Europe.</li>
<li><strong>Limites :</strong> pas d'intégration domotique officielle (Apple Maison, Home Assistant), écosystème de capteurs additionnels moins riche qu'Ecowitt.</li>
<li><strong>Pour qui :</strong> ceux qui veulent une belle station de salon complète, consultée surtout sur son écran.</li>
</ul>

<h3>4. Davis Vantage Vue : la robustesse des passionnés</h3>
<p>La <strong>Davis Vantage Vue</strong> est une référence de longue date chez les météorologues amateurs. Son bloc capteurs intégré mesure la température, l'humidité, la pluie, la vitesse et la direction du vent ; la console ajoute la pression. Davis annonce une portée radio jusqu'à 300 m en champ libre, une mise à jour toutes les 2,5 secondes et une précision de ±0,5 °C en température extérieure.</p>
<ul>
<li><strong>Points forts :</strong> construction robuste prévue pour durer, portée radio parmi les meilleures, alimentation solaire avec batterie de secours, large communauté et nombreux logiciels compatibles.</li>
<li><strong>Limites :</strong> la console de base n'est pas connectée : il faut une passerelle WeatherLink Live ou une WeatherLink Console (souvent proposées en pack) pour accéder aux données sur smartphone ; pas d'UV ni d'ensoleillement sur la Vue (ces capteurs relèvent de la gamme Vantage Pro2 Plus) ; gamme de prix nettement supérieure.</li>
<li><strong>Pour qui :</strong> les passionnés exigeants, les exploitations agricoles et les sites exposés où la durabilité prime.</li>
</ul>

<h3>5. Ecowitt Wittboy Pro HP2564 : sans pièces mobiles</h3>
<p>La <strong>Ecowitt Wittboy Pro HP2564</strong> associe la console Wi-Fi HP2560 au capteur extérieur <strong>WS90</strong>, qui mesure le vent par ultrasons et la pluie par un capteur piézoélectrique, en plus de la température, de l'humidité, de la luminosité et de l'UV. Sans coupelles ni auget, il n'y a ni pièce à gripper ni insecte pour bloquer le pluviomètre.</p>
<ul>
<li><strong>Points forts :</strong> entretien réduit, même écosystème de capteurs additionnels et même intégration Home Assistant que les autres Ecowitt, publication vers Weather Underground et Weathercloud.</li>
<li><strong>Limites :</strong> plus chère que la HP2551, console à alimenter en USB, et une mesure de pluie par impact généralement jugée moins fine qu'un pluviomètre à auget bien installé.</li>
<li><strong>Pour qui :</strong> ceux qui veulent installer leur capteur sur un toit et ne plus y toucher.</li>
</ul>

<h2>Tableau comparatif</h2>
<table>
<thead>
<tr><th>Modèle</th><th>Mesures extérieures</th><th>Connectivité</th><th>Atout principal</th><th>Idéal pour</th></tr>
</thead>
<tbody>
<tr><td><strong>Ecowitt HP2551</strong></td><td>Temp., humidité, pluie, vent, UV, lumière</td><td>Wi-Fi, appli Ecowitt, Home Assistant local</td><td>Complète et très extensible</td><td>Jardin, domotique</td></tr>
<tr><td><strong>Netatmo Smart Weather Station</strong></td><td>Temp., humidité (pluie et vent en option)</td><td>Wi-Fi, HomeKit, Alexa, Home Assistant</td><td>CO2 intérieur, design, appli</td><td>Air intérieur, Apple Maison</td></tr>
<tr><td><strong>Bresser Wi-Fi ClearView 7-en-1</strong></td><td>Temp., humidité, pluie, vent, UV, lumière</td><td>Wi-Fi, Weather Underground, AWEKAS</td><td>Grand écran couleur</td><td>Consultation au salon</td></tr>
<tr><td><strong>Davis Vantage Vue</strong></td><td>Temp., humidité, pluie, vent</td><td>Radio 300 m, Wi-Fi via WeatherLink</td><td>Robustesse, portée</td><td>Passionnés, exploitations</td></tr>
<tr><td><strong>Ecowitt Wittboy Pro HP2564</strong></td><td>Temp., humidité, pluie, vent, UV, lumière</td><td>Wi-Fi, appli Ecowitt, Home Assistant local</td><td>Sans pièces mobiles</td><td>Installation sur toit</td></tr>
</tbody>
</table>

<h2>Les erreurs à éviter</h2>
<ul>
<li><strong>Poser le capteur contre un mur ou au soleil :</strong> un mur exposé au sud restitue la chaleur et fausse la température de plusieurs degrés. Visez un emplacement dégagé, à l'ombre si possible, à environ 1,5 m du sol pour la température.</li>
<li><strong>Installer l'anémomètre trop bas :</strong> au ras de la haie, le vent est freiné. Plus le capteur est haut et dégagé, plus la mesure est représentative.</li>
<li><strong>Comparer seulement le prix de base :</strong> une station modulaire peut coûter bien plus cher une fois le pluviomètre et l'anémomètre ajoutés.</li>
<li><strong>Surestimer la portée radio :</strong> la portée annoncée est mesurée en champ libre. Un mur épais ou une toiture métallique peut la diviser fortement.</li>
<li><strong>Oublier l'entretien :</strong> feuilles et insectes bouchent les pluviomètres à auget. Un nettoyage au printemps et à l'automne suffit en général.</li>
</ul>

<h2>Installation et calibration</h2>
<p>Fixez le capteur extérieur sur un mât stable, bien d'aplomb, et orientez-le vers le nord si le fabricant le demande pour la direction du vent. Pour une installation en hauteur, sur un toit ou une cheminée, sécurisez votre intervention et faites appel à un professionnel si l'accès est délicat. Une fois la station en place, réglez la pression relative sur votre altitude ou sur la valeur d'une station officielle proche : sans cette étape, la pression affichée sera décalée. Enfin, placez la console intérieure loin d'une source de chaleur et à portée de votre réseau Wi-Fi 2,4 GHz.</p>

<h2>Notre verdict</h2>
<p>Pour la majorité des foyers, l'<strong>Ecowitt HP2551</strong> offre le meilleur équilibre : toutes les mesures utiles dès l'achat, un écran lisible et une intégration domotique locale. La <strong>Bresser Wi-Fi ClearView 7-en-1</strong> est l'alternative la plus accessible pour qui consulte surtout l'écran. La <strong>Netatmo Smart Weather Station</strong> s'impose si le CO2 intérieur et Apple Maison comptent davantage que la pluie et le vent. Les passionnés exigeants se tourneront vers la <strong>Davis Vantage Vue</strong>, et ceux qui veulent un capteur sans entretien vers l'<strong>Ecowitt Wittboy Pro HP2564</strong>. Toute la sélection est disponible sur notre page <a href="/fr/confort-air/stations-meteo">stations météo connectées</a>.</p>`,

    en: `<h2>Can one outdoor sensor cover your whole garden?</h2>
<p>A rain gauge needs a clear view of the sky. A wind sensor tucked behind a shed may record sheltered conditions. Walk around the garden before deciding whether both readings should come from the same spot.</p>
<table>
<caption>Rain and wind equipment listed by each manufacturer</caption>
<thead><tr><th scope="col">Station</th><th scope="col">In the box</th><th scope="col">Where it makes sense</th></tr></thead>
<tbody>
<tr><th scope="row"><a href="https://shop.ecowitt.com/collections/weather-station/products/hp2551">Ecowitt HP2551</a></th><td>WS69 outdoor array</td><td>One open mounting point serves the rain collector and wind cups.</td></tr>
<tr><th scope="row"><a href="https://shop.ecowitt.com/collections/starter-product/products/wittboy-pro-hp2564">Wittboy Pro HP2564</a></th><td>WS90 sensor</td><td>Ultrasonic wind and a rain sensor that detects droplet impacts share one unit.</td></tr>
<tr><th scope="row"><a href="https://helpcenter.netatmo.com/hc/en-us/articles/360020909012-How-many-modules-can-be-added-to-a-Smart-Home-Weather-Station">Netatmo</a></th><td>Rain and wind gauges sold as add-ons to the base kit</td><td>You can position each gauge independently and keep the indoor CO₂ reading.</td></tr>
</tbody>
</table>
<p>One millimetre of rain on a square metre is one litre. A reading of 8 mm over a 12 m² bed represents 96 litres before run-off. For a covered bed, check the soil itself before skipping irrigation.</p>
<p>Browse the full selection of <a href="/en/confort-air/stations-meteo">weather stations</a>.</p>

<h2>What does a Wi-Fi weather station do?</h2>
<p>A Wi-Fi weather station records conditions <strong>where you live</strong>, rather than at the nearest official station, which may be several kilometres away. At the very least it measures temperature, humidity and pressure; more complete models add rainfall, wind speed and direction, UV index and sunlight. Readings are sent to your phone, stored for years and can trigger automations.</p>
<p>People mostly use one for three things:</p>
<ul>
<li><strong>The garden:</strong> seeing how much rain has fallen this week, getting advance warning of frost or pausing automatic watering. Our <a href="/en/blog/guide-jardin-connecte-2026">smart garden guide</a> covers these set-ups in detail.</li>
<li><strong>The home:</strong> closing the shutters or retracting the awning when the wind picks up, and running the heating according to the actual outdoor temperature.</li>
<li><strong>The hobby:</strong> watching how the pressure changes before a storm and sharing your readings with networks such as Weather Underground or Weathercloud.</li>
</ul>

<h2>How to choose</h2>
<h3>What it measures</h3>
<p>This is where to start. A “7-in-1” sensor combines temperature, humidity, rain, wind speed, wind direction, UV and light on a single mast. A modular system such as Netatmo starts with temperature, humidity and pressure, and you then add a rain gauge and an anemometer, sold separately. If rain and wind matter to you, compare the price of the complete kit, not the base unit.</p>
<h3>Indoor air quality</h3>
<p>Only the Netatmo in this comparison has a CO2 sensor in its indoor module. Ecowitt sells particulate and CO2 sensors as optional extras. For more on this topic, see our guide to <a href="/en/blog/qualite-air-interieur-capteurs">indoor air quality monitors</a>.</p>
<h3>Connectivity and smart home</h3>
<p>Check the manufacturer's app, whether the station works with Apple Home, Alexa or Google and, above all, how well it integrates with Home Assistant if you use it. A <strong>local</strong> integration (one that doesn't go through the cloud) responds faster and keeps working if the internet goes down.</p>
<h3>Radio range and power</h3>
<p>The outdoor sensor talks to the indoor console by radio (868 MHz in Europe for Ecowitt, Bresser and Davis). The quoted range assumes a clear line of sight: walls, hedges and roofs cut it considerably. As for power, a solar sensor with backup batteries saves you frequent battery changes; the Netatmo outdoor module, by contrast, runs on two AAA batteries.</p>
<h3>The display</h3>
<p>Ecowitt, Bresser and Davis supply a console with a screen, handy for checking the weather at a glance without reaching for your phone. Netatmo has no screen: everything goes through the app.</p>

<h2>The 5 best weather stations in 2026</h2>

<h3>1. Ecowitt HP2551: the most complete for the money</h3>
<p>The <strong>Ecowitt HP2551</strong> kit pairs an HP2550 Wi-Fi console with a large colour TFT screen, an indoor sensor (temperature, humidity, pressure) and the <strong>WS69</strong> 7-in-1 outdoor sensor: temperature, humidity, tipping-bucket rain gauge, wind speed and direction, light and UV. The outdoor unit runs on solar power, with two AA batteries as backup.</p>
<ul>
<li><strong>Pros:</strong> all the essential readings out of the box, an easy-to-read colour screen, uploads to Ecowitt, Weather Underground, Weathercloud or WOW, an official Ecowitt integration for Home Assistant that runs locally, and a very wide choice of add-on sensors (soil moisture, pool, particulates, lightning, water leak).</li>
<li><strong>Cons:</strong> the app does the job but is less polished than Netatmo's, no native Apple Home support, and moving parts (wind cups, tipping bucket) that need cleaning now and then.</li>
<li><strong>Best for:</strong> gardeners, Home Assistant users and anyone who wants a complete station without buying extras.</li>
</ul>

<h3>2. Netatmo Smart Weather Station: the most elegant, with CO2</h3>
<p>The <strong>Netatmo Smart Weather Station</strong> is made up of two aluminium cylinders. The indoor module measures temperature, humidity, pressure, noise level and <strong>CO2</strong> (0 to 5,000 ppm according to the manufacturer); the outdoor module records temperature and humidity, with a claimed accuracy of ±0.3°C. Readings update every 5 minutes.</p>
<ul>
<li><strong>Pros:</strong> understated design, a clear app with history and alerts, <strong>Apple HomeKit</strong> and Amazon Alexa compatibility, official Netatmo integration in Home Assistant (via the cloud), extra indoor modules for other rooms, no subscription.</li>
<li><strong>Cons:</strong> no rain or wind readings without the Netatmo Smart Rain Gauge and Netatmo Smart Anemometer, sold separately; no UV or light sensor; no screen; battery-powered outdoor module (up to two years according to Netatmo).</li>
<li><strong>Best for:</strong> Apple Home households that mainly want to keep an eye on indoor air and the outdoor temperature.</li>
</ul>

<h3>3. Bresser Wi-Fi ClearView 7-in-1: the affordable all-in-one display</h3>
<p>The <strong>Bresser Wi-Fi ClearView</strong> with 7-in-1 sensor covers wind speed and direction, humidity, temperature, rain, UV and light, sent over 868 MHz up to 150 m with a clear line of sight. Its 21.3 cm colour console shows current readings, history and a local weather trend for the next 12–24 hours.</p>
<ul>
<li><strong>Pros:</strong> everything can be read on the screen without a phone, programmable min/max alarms and frost alert, uploads to Weather Underground, Weathercloud and AWEKAS, a German brand with a strong European presence.</li>
<li><strong>Cons:</strong> no official smart home integration (Apple Home, Home Assistant), and a smaller range of add-on sensors than Ecowitt.</li>
<li><strong>Best for:</strong> anyone who wants a complete station for the living room and will mostly read it on the screen.</li>
</ul>

<h3>4. Davis Vantage Vue: the rugged choice for enthusiasts</h3>
<p>The <strong>Davis Vantage Vue</strong> has long been a benchmark among amateur meteorologists. Its integrated sensor suite measures temperature, humidity, rain, wind speed and direction; the console adds pressure. Davis quotes a radio range of up to 300 m with a clear line of sight, updates every 2.5 seconds and outdoor temperature accuracy of ±0.5°C.</p>
<ul>
<li><strong>Pros:</strong> a rugged build designed to last, one of the best radio ranges around, solar power with battery backup, a large user community and plenty of compatible software.</li>
<li><strong>Cons:</strong> the standard console has no internet connection: you need a WeatherLink Live gateway or a WeatherLink Console (often sold as a bundle) to see data on your phone; no UV or solar radiation on the Vue (those sensors come with the Vantage Pro2 Plus range); and it costs considerably more.</li>
<li><strong>Best for:</strong> serious enthusiasts, farms and exposed sites where durability comes first.</li>
</ul>

<h3>5. Ecowitt Wittboy Pro HP2564: no moving parts</h3>
<p>The <strong>Ecowitt Wittboy Pro HP2564</strong> pairs the HP2560 Wi-Fi console with the <strong>WS90</strong> outdoor sensor, which measures wind ultrasonically and rain with a piezoelectric sensor, plus temperature, humidity, light and UV. With no wind cups or tipping bucket, nothing can seize up and no insects can block the rain gauge.</p>
<ul>
<li><strong>Pros:</strong> little maintenance, the same add-on sensors and Home Assistant integration as other Ecowitt stations, and uploads to Weather Underground and Weathercloud.</li>
<li><strong>Cons:</strong> more expensive than the HP2551, the console needs USB power, and impact-based rain measurement is generally considered less accurate than a well-installed tipping bucket.</li>
<li><strong>Best for:</strong> people who want to mount the sensor on a roof and forget about it.</li>
</ul>

<h2>Comparison table</h2>
<table>
<thead>
<tr><th>Model</th><th>Outdoor readings</th><th>Connectivity</th><th>Key strength</th><th>Best for</th></tr>
</thead>
<tbody>
<tr><td><strong>Ecowitt HP2551</strong></td><td>Temp., humidity, rain, wind, UV, light</td><td>Wi-Fi, Ecowitt app, local Home Assistant</td><td>Complete and highly expandable</td><td>Garden, smart home</td></tr>
<tr><td><strong>Netatmo Smart Weather Station</strong></td><td>Temp., humidity (rain and wind optional)</td><td>Wi-Fi, HomeKit, Alexa, Home Assistant</td><td>Indoor CO2, design, app</td><td>Indoor air, Apple Home</td></tr>
<tr><td><strong>Bresser Wi-Fi ClearView 7-in-1</strong></td><td>Temp., humidity, rain, wind, UV, light</td><td>Wi-Fi, Weather Underground, AWEKAS</td><td>Large colour screen</td><td>Living-room display</td></tr>
<tr><td><strong>Davis Vantage Vue</strong></td><td>Temp., humidity, rain, wind</td><td>300 m radio, Wi-Fi via WeatherLink</td><td>Durability, range</td><td>Enthusiasts, farms</td></tr>
<tr><td><strong>Ecowitt Wittboy Pro HP2564</strong></td><td>Temp., humidity, rain, wind, UV, light</td><td>Wi-Fi, Ecowitt app, local Home Assistant</td><td>No moving parts</td><td>Roof mounting</td></tr>
</tbody>
</table>

<h2>Mistakes to avoid</h2>
<ul>
<li><strong>Mounting the sensor against a wall or in direct sun:</strong> a south-facing wall gives off stored heat and can throw the temperature reading out by several degrees. Aim for an open spot, shaded if possible, about 1.5 m above the ground for the temperature reading.</li>
<li><strong>Fitting the anemometer too low:</strong> at hedge height, the wind is slowed down. The higher and more open the position, the more representative the reading.</li>
<li><strong>Comparing only the base price:</strong> a modular station can cost far more once the rain gauge and anemometer are added.</li>
<li><strong>Overestimating the radio range:</strong> the quoted range assumes a clear line of sight. A thick wall or a metal roof can cut it sharply.</li>
<li><strong>Forgetting maintenance:</strong> leaves and insects clog tipping-bucket rain gauges. A clean in spring and autumn is usually enough.</li>
</ul>

<h2>Installation and calibration</h2>
<p>Fix the outdoor sensor to a sturdy mast, make sure it is level, and point it north if the manufacturer asks you to, so that wind direction reads correctly. If you're mounting it high up, on a roof or chimney, take proper safety precautions and call in a professional if access is tricky. Once the station is up and running, set the relative pressure using your altitude or the reading from a nearby official station: skip this step and the pressure shown will be wrong. Finally, put the indoor console away from heat sources and within range of your 2.4 GHz Wi-Fi.</p>

<h2>Our verdict</h2>
<p>For most households, the <strong>Ecowitt HP2551</strong> strikes the best balance: every useful reading from day one, a readable screen and local smart home integration. The <strong>Bresser Wi-Fi ClearView 7-in-1</strong> is the most affordable alternative if you'll mostly read the screen. The <strong>Netatmo Smart Weather Station</strong> is the one to choose if indoor CO2 and Apple Home matter more to you than rain and wind. Serious enthusiasts should look at the <strong>Davis Vantage Vue</strong>, while the <strong>Ecowitt Wittboy Pro HP2564</strong> suits anyone who wants a maintenance-free sensor. You'll find the full selection on our <a href="/en/confort-air/stations-meteo">weather stations</a> page.</p>`,

    de: `<h2>Wann lohnen sich getrennte Regen- und Windmesser?</h2>
<p>Unter dem Dachvorsprung erreicht zu wenig Regen den Auffangbehälter. Hinter einer Mauer kann der Wind deutlich schwächer sein. Prüfen Sie deshalb vor dem Kauf, ob ein einziger Standort beide Messungen zulässt.</p>
<table>
<caption>Regen und Wind nach Herstellerangaben</caption>
<thead><tr><th scope="col">Station</th><th scope="col">Messung</th><th scope="col">Geeigneter Standort</th></tr></thead>
<tbody>
<tr><th scope="row"><a href="https://shop.ecowitt.com/collections/weather-station/products/hp2551">Ecowitt HP2551</a></th><td>Außeneinheit WS69 im Lieferumfang</td><td>Freier Platz für Regenmesser und Windschalen am selben Mast.</td></tr>
<tr><th scope="row"><a href="https://shop.ecowitt.com/collections/starter-product/products/wittboy-pro-hp2564">Wittboy Pro HP2564</a></th><td>WS90 mit Ultraschall und piezoelektrischer Regenmessung</td><td>Ein Standort für beide Messungen. Der Sensor erfasst die Tropfen beim Aufprall.</td></tr>
<tr><th scope="row"><a href="https://helpcenter.netatmo.com/hc/en-us/articles/360020909012-How-many-modules-can-be-added-to-a-Smart-Home-Weather-Station">Netatmo</a></th><td>Regenmesser und Windmesser als Zubehör</td><td>Beide Geräte lassen sich getrennt aufstellen. Das Basismodul misst auch den CO₂-Gehalt im Haus.</td></tr>
</tbody>
</table>
<p>Wenn Sie nur den Niederschlag für die Gartenbewässerung erfassen möchten, reicht bei einer vorhandenen kompatiblen Netatmo-Station der Regenmesser. Rechnen Sie den Windmesser nur ein, wenn Sie auch Winddaten benötigen.</p>
<p>Weitere Modelle · <a href="/de/confort-air/stations-meteo">smarte Wetterstationen</a></p>

<h2>Was bringt eine smarte Wetterstation?</h2>
<p>Eine smarte Wetterstation erfasst das Wetter <strong>bei Ihnen vor Ort</strong> und nicht an der nächsten offiziellen Messstation, die oft mehrere Kilometer entfernt liegt. Sie misst mindestens Temperatur, Luftfeuchtigkeit und Luftdruck; umfangreichere Modelle ergänzen Niederschlag, Windgeschwindigkeit und -richtung, UV-Index und Sonneneinstrahlung. Die Daten landen auf dem Smartphone, werden über Jahre archiviert und können Automationen auslösen.</p>
<p>Drei Einsatzzwecke sind besonders verbreitet:</p>
<ul>
<li><strong>Der Garten:</strong> wissen, wie viel es diese Woche geregnet hat, sich rechtzeitig auf Frost einstellen oder die automatische Bewässerung pausieren. Unser <a href="/de/blog/guide-jardin-connecte-2026">Ratgeber zum smarten Garten</a> beschreibt diese Szenarien.</li>
<li><strong>Das Haus:</strong> Rollläden schließen oder die Markise einfahren, wenn der Wind auffrischt, und die Heizung nach der tatsächlichen Außentemperatur steuern.</li>
<li><strong>Das Hobby:</strong> den Luftdruckverlauf vor einem Gewitter verfolgen und Messwerte auf Plattformen wie Weather Underground oder Weathercloud teilen.</li>
</ul>

<h2>Worauf Sie beim Kauf achten sollten</h2>
<h3>Die Messgrößen</h3>
<p>Das ist das erste Auswahlkriterium. Ein „7-in-1“-Sensor vereint Temperatur, Luftfeuchtigkeit, Regen, Windgeschwindigkeit, Windrichtung, UV und Helligkeit an einem Mast. Ein modulares System wie Netatmo beginnt mit Temperatur, Feuchte und Luftdruck und wird dann um separat erhältliche Regen- und Windmesser erweitert. Wenn Ihnen Regen und Wind wichtig sind, vergleichen Sie also den Preis des Komplettsets, nicht den der Basisstation.</p>
<h3>Die Raumluftqualität</h3>
<p>Nur die Netatmo in diesem Vergleich besitzt einen CO2-Sensor im Innenmodul. Ecowitt bietet Feinstaub- und CO2-Sensoren als Zubehör an. Mehr dazu lesen Sie in unserem Ratgeber zu <a href="/de/blog/qualite-air-interieur-capteurs">CO2-Messgeräten und Luftqualitätssensoren</a>.</p>
<h3>Konnektivität und Smart Home</h3>
<p>Prüfen Sie die Hersteller-App, die Kompatibilität mit Apple Home, Alexa oder Google und vor allem die Einbindung in Home Assistant, falls Sie es nutzen. Eine <strong>lokale</strong> Integration (ohne Umweg über die Cloud) reagiert schneller und funktioniert auch bei Internetausfall weiter.</p>
<h3>Funkreichweite und Stromversorgung</h3>
<p>Der Außensensor funkt zur Innenkonsole (in Europa auf 868 MHz bei Ecowitt, Bresser und Davis). Die angegebene Reichweite gilt im Freifeld: Wände, Hecken und Dächer verringern sie deutlich. Bei der Stromversorgung erspart ein Solarsensor mit Pufferbatterien häufige Batteriewechsel; das Netatmo-Außenmodul läuft dagegen mit zwei AAA-Batterien.</p>
<h3>Das Display</h3>
<p>Ecowitt, Bresser und Davis liefern eine Konsole mit Bildschirm mit, praktisch für einen schnellen Blick ohne Smartphone. Netatmo hat kein Display: Alles läuft über die App.</p>

<h2>Die 5 besten smarten Wetterstationen 2026</h2>

<h3>1. Ecowitt HP2551: die umfassendste in ihrer Preisklasse</h3>
<p>Das Set <strong>Ecowitt HP2551</strong> kombiniert eine WLAN-Konsole HP2550 mit großem TFT-Farbdisplay, einen Innensensor (Temperatur, Feuchte, Luftdruck) und den 7-in-1-Außensensor <strong>WS69</strong>: Temperatur, Feuchte, Wippen-Regenmesser, Windgeschwindigkeit und -richtung, Helligkeit und UV. Der Außensensor arbeitet mit Solarstrom und zwei AA-Batterien als Reserve.</p>
<ul>
<li><strong>Stärken:</strong> alle wichtigen Messwerte im Lieferumfang, gut lesbares Farbdisplay, Datenupload zu Ecowitt, Weather Underground, Weathercloud oder WOW, offizielle lokale Ecowitt-Integration in Home Assistant, sehr große Auswahl an Zusatzsensoren (Bodenfeuchte, Pool, Feinstaub, Blitz, Wasserlecks).</li>
<li><strong>Schwächen:</strong> funktionale, aber weniger ausgefeilte App als bei Netatmo, keine native Apple-Home-Unterstützung, bewegliche Teile (Schalen, Wippe), die gelegentlich gereinigt werden müssen.</li>
<li><strong>Für wen:</strong> Gärtner, Home-Assistant-Nutzer und alle, die eine komplette Station ohne Zukäufe möchten.</li>
</ul>

<h3>2. Netatmo Smart Weather Station: die eleganteste, mit CO2</h3>
<p>Die <strong>Netatmo Smart Weather Station</strong> besteht aus zwei Aluminiumzylindern. Das Innenmodul misst Temperatur, Luftfeuchtigkeit, Luftdruck, Geräuschpegel und <strong>CO2</strong> (laut Hersteller 0 bis 5.000 ppm); das Außenmodul erfasst Temperatur und Feuchte mit einer angegebenen Genauigkeit von ±0,3 °C. Die Messwerte werden alle 5 Minuten aktualisiert.</p>
<ul>
<li><strong>Stärken:</strong> dezentes Design, übersichtliche App mit Verlauf und Warnungen, kompatibel mit <strong>Apple HomeKit</strong> und Amazon Alexa, offizielle Netatmo-Integration in Home Assistant (über die Cloud), zusätzliche Innenmodule für weitere Räume, kein Abo.</li>
<li><strong>Schwächen:</strong> Regen und Wind nur mit dem separat erhältlichen Netatmo Smart Rain Gauge und Netatmo Smart Anemometer; kein UV und keine Helligkeit; kein Display; Außenmodul batteriebetrieben (laut Netatmo bis zu zwei Jahre).</li>
<li><strong>Für wen:</strong> alle, die Apple Home nutzen und vor allem Raumluft und Außentemperatur im Blick behalten wollen.</li>
</ul>

<h3>3. Bresser Wi-Fi ClearView 7-in-1: Display-Komplettstation zum fairen Preis</h3>
<p>Die <strong>Bresser Wi-Fi ClearView</strong> mit 7-in-1-Sensor erfasst Windgeschwindigkeit und -richtung, Feuchte, Temperatur, Regen, UV und Helligkeit und überträgt die Daten per 868 MHz bis zu 150 m weit (im Freifeld). Die Konsole mit 21,3-cm-Farbdisplay zeigt aktuelle Werte, Verläufe und eine lokale Wettertendenz für 12 bis 24 Stunden.</p>
<ul>
<li><strong>Stärken:</strong> alles ist ohne Smartphone auf dem Display ablesbar, programmierbare Min/Max-Alarme und Frostwarnung, Datenupload zu Weather Underground, Weathercloud und AWEKAS, in Europa gut etablierte deutsche Marke.</li>
<li><strong>Schwächen:</strong> keine offizielle Smart-Home-Integration (Apple Home, Home Assistant), kleineres Zubehör-Ökosystem als Ecowitt.</li>
<li><strong>Für wen:</strong> alle, die eine schöne, vollständige Station fürs Wohnzimmer möchten und vor allem auf das Display schauen.</li>
</ul>

<h3>4. Davis Vantage Vue: die robuste Station für Enthusiasten</h3>
<p>Die <strong>Davis Vantage Vue</strong> gilt unter Hobbymeteorologen seit Langem als Referenz. Ihre integrierte Sensoreinheit misst Temperatur, Feuchte, Regen, Windgeschwindigkeit und -richtung; die Konsole ergänzt den Luftdruck. Davis gibt bis zu 300 m Funkreichweite im Freifeld, Aktualisierungen alle 2,5 Sekunden und ±0,5 °C Genauigkeit bei der Außentemperatur an.</p>
<ul>
<li><strong>Stärken:</strong> robuste, langlebige Bauweise, eine der besten Funkreichweiten, Solarbetrieb mit Pufferbatterie, große Community und viel kompatible Software.</li>
<li><strong>Schwächen:</strong> Die Basiskonsole ist nicht vernetzt: Für Daten auf dem Smartphone braucht es ein WeatherLink Live Gateway oder eine WeatherLink Console (oft im Set erhältlich); kein UV und keine Sonnenstrahlung bei der Vue (diese Sensoren gehören zur Vantage-Pro2-Plus-Serie); deutlich höhere Preisklasse.</li>
<li><strong>Für wen:</strong> anspruchsvolle Enthusiasten, landwirtschaftliche Betriebe und exponierte Standorte, an denen Haltbarkeit zählt.</li>
</ul>

<h3>5. Ecowitt Wittboy Pro HP2564: ohne bewegliche Teile</h3>
<p>Die <strong>Ecowitt Wittboy Pro HP2564</strong> kombiniert die WLAN-Konsole HP2560 mit dem Außensensor <strong>WS90</strong>, der Wind per Ultraschall und Regen mit einem piezoelektrischen Sensor misst, dazu Temperatur, Feuchte, Helligkeit und UV. Ohne Schalen und Wippe kann nichts klemmen, und keine Insekten verstopfen den Regenmesser.</p>
<ul>
<li><strong>Stärken:</strong> geringer Wartungsaufwand, gleiches Zubehör-Ökosystem und gleiche Home-Assistant-Integration wie die übrigen Ecowitt-Stationen, Upload zu Weather Underground und Weathercloud.</li>
<li><strong>Schwächen:</strong> teurer als die HP2551, Konsole benötigt USB-Strom, und die Regenmessung per Aufprall gilt allgemein als weniger genau als ein gut installierter Wippen-Regenmesser.</li>
<li><strong>Für wen:</strong> alle, die den Sensor auf dem Dach montieren und dann vergessen möchten.</li>
</ul>

<h2>Vergleichstabelle</h2>
<table>
<thead>
<tr><th>Modell</th><th>Außenmesswerte</th><th>Konnektivität</th><th>Hauptvorteil</th><th>Ideal für</th></tr>
</thead>
<tbody>
<tr><td><strong>Ecowitt HP2551</strong></td><td>Temp., Feuchte, Regen, Wind, UV, Licht</td><td>WLAN, Ecowitt-App, Home Assistant lokal</td><td>Komplett und sehr erweiterbar</td><td>Garten, Smart Home</td></tr>
<tr><td><strong>Netatmo Smart Weather Station</strong></td><td>Temp., Feuchte (Regen und Wind optional)</td><td>WLAN, HomeKit, Alexa, Home Assistant</td><td>CO2 innen, Design, App</td><td>Raumluft, Apple Home</td></tr>
<tr><td><strong>Bresser Wi-Fi ClearView 7-in-1</strong></td><td>Temp., Feuchte, Regen, Wind, UV, Licht</td><td>WLAN, Weather Underground, AWEKAS</td><td>Großes Farbdisplay</td><td>Anzeige im Wohnzimmer</td></tr>
<tr><td><strong>Davis Vantage Vue</strong></td><td>Temp., Feuchte, Regen, Wind</td><td>Funk 300 m, WLAN über WeatherLink</td><td>Robustheit, Reichweite</td><td>Enthusiasten, Betriebe</td></tr>
<tr><td><strong>Ecowitt Wittboy Pro HP2564</strong></td><td>Temp., Feuchte, Regen, Wind, UV, Licht</td><td>WLAN, Ecowitt-App, Home Assistant lokal</td><td>Keine beweglichen Teile</td><td>Dachmontage</td></tr>
</tbody>
</table>

<h2>Fehler, die Sie vermeiden sollten</h2>
<ul>
<li><strong>Sensor an einer Wand oder in praller Sonne montieren:</strong> Eine Südwand strahlt Wärme ab und verfälscht die Temperatur um mehrere Grad. Wählen Sie einen freien, möglichst schattigen Platz, für die Temperatur etwa 1,5 m über dem Boden.</li>
<li><strong>Windmesser zu niedrig anbringen:</strong> Auf Heckenhöhe wird der Wind gebremst. Je höher und freier der Sensor, desto repräsentativer die Messung.</li>
<li><strong>Nur den Basispreis vergleichen:</strong> Eine modulare Station kann mit Regen- und Windmesser deutlich teurer werden.</li>
<li><strong>Funkreichweite überschätzen:</strong> Die Herstellerangabe gilt im Freifeld. Eine dicke Wand oder ein Metalldach kann sie stark verringern.</li>
<li><strong>Wartung vergessen:</strong> Laub und Insekten verstopfen Wippen-Regenmesser. Eine Reinigung im Frühjahr und Herbst genügt meist.</li>
</ul>

<h2>Installation und Kalibrierung</h2>
<p>Befestigen Sie den Außensensor an einem stabilen, lotrechten Mast und richten Sie ihn nach Norden aus, wenn der Hersteller dies für die Windrichtung verlangt. Bei Montagen auf Dach oder Schornstein sichern Sie sich ab und beauftragen bei schwierigem Zugang einen Fachbetrieb. Stellen Sie danach den relativen Luftdruck auf Ihre Höhe oder auf den Wert einer nahen offiziellen Station ein, sonst zeigt die Station einen falschen Luftdruck an. Platzieren Sie die Innenkonsole schließlich fern von Wärmequellen und in Reichweite Ihres 2,4-GHz-WLANs.</p>

<h2>Unser Fazit</h2>
<p>Für die meisten Haushalte bietet die <strong>Ecowitt HP2551</strong> das beste Gesamtpaket: alle nützlichen Messwerte ab dem ersten Tag, ein gut lesbares Display und eine lokale Smart-Home-Integration. Die <strong>Bresser Wi-Fi ClearView 7-in-1</strong> ist die günstigere Alternative für alle, die vor allem aufs Display schauen. Die <strong>Netatmo Smart Weather Station</strong> überzeugt, wenn CO2 in Innenräumen und Apple Home wichtiger sind als Regen und Wind. Anspruchsvolle Enthusiasten greifen zur <strong>Davis Vantage Vue</strong>, wer einen wartungsarmen Sensor sucht, zur <strong>Ecowitt Wittboy Pro HP2564</strong>. Die gesamte Auswahl finden Sie auf unserer Seite <a href="/de/confort-air/stations-meteo">smarte Wetterstationen</a>.</p>`,

    es: `<p>La mejor estación meteorológica conectada para la mayoría de los hogares en 2026 es la <strong>Ecowitt HP2551</strong>: su sensor exterior 7 en 1 mide de serie la lluvia, el viento, el índice UV y la luminosidad, y se integra en local con Home Assistant. Si prefieres un aparato bonito que además vigile el CO₂ del salón y funcione con la app Casa de Apple, la <strong>Netatmo Smart Weather Station</strong> sigue siendo la referencia, aunque para medir la lluvia y el viento necesitas módulos opcionales.</p>
<p>Esta comparativa se basa en las fichas técnicas de los fabricantes, en análisis independientes publicados por la prensa especializada y en opiniones de compradores verificados. Encontrarás todos los modelos de la categoría en nuestra página de <a href="/es/confort-air/stations-meteo">estaciones meteorológicas conectadas</a>.</p>

<h2>¿Para qué sirve una estación meteorológica conectada?</h2>
<p>Una estación meteorológica conectada registra las condiciones <strong>en tu casa</strong>, no en la estación oficial más cercana, que puede estar a varios kilómetros. Como mínimo mide temperatura, humedad y presión; los modelos más completos añaden precipitación, velocidad y dirección del viento, índice UV e insolación. Los datos llegan al móvil, se archivan durante años y pueden activar automatizaciones.</p>
<p>Estos son los tres usos más habituales:</p>
<ul>
<li><strong>El jardín:</strong> saber cuánto ha llovido esta semana, anticipar una helada o pausar el riego automático. Nuestra <a href="/es/blog/guide-jardin-connecte-2026">guía del jardín conectado</a> explica estos casos en detalle.</li>
<li><strong>La casa:</strong> bajar las persianas o recoger el toldo cuando sube el viento, ajustar la calefacción a la temperatura exterior real.</li>
<li><strong>La afición:</strong> seguir cómo evoluciona la presión antes de una tormenta y compartir tus datos en redes como Weather Underground o Weathercloud.</li>
</ul>

<h2>Criterios para elegir bien</h2>
<h3>Qué mide</h3>
<p>Es lo primero que hay que mirar. Un sensor «7 en 1» reúne en un mismo mástil temperatura, humedad, lluvia, velocidad del viento, dirección del viento, UV y luminosidad. Un sistema modular como Netatmo empieza por temperatura, humedad y presión, y se amplía con un pluviómetro y un anemómetro que se venden aparte. Si te interesan la lluvia y el viento, compara el precio del kit completo, no solo el de la estación base.</p>
<h3>La calidad del aire interior</h3>
<p>De los modelos de esta comparativa, solo la Netatmo lleva un sensor de CO₂ en el módulo interior. Ecowitt vende aparte sensores de partículas finas y de CO₂. Si quieres saber más, consulta nuestra guía de <a href="/es/blog/qualite-air-interieur-capteurs">medidores de calidad del aire interior</a>.</p>
<h3>Conectividad y domótica</h3>
<p>Mira cómo es la app del fabricante, si es compatible con la app Casa de Apple, Alexa o Google y, sobre todo, si se integra con Home Assistant, en caso de que lo uses. Una integración <strong>local</strong> (sin pasar por la nube) responde más rápido y sigue funcionando aunque se caiga internet.</p>
<h3>Alcance de radio y alimentación</h3>
<p>El sensor exterior se comunica con la consola interior por radio (868 MHz en Europa para Ecowitt, Bresser y Davis). El alcance anunciado se mide en campo abierto: paredes, setos y tejados lo reducen mucho. En cuanto a la alimentación, un sensor solar con pilas de reserva te ahorra cambiar pilas cada dos por tres; el módulo exterior de Netatmo, en cambio, funciona con dos pilas AAA.</p>
<h3>La pantalla</h3>
<p>Ecowitt, Bresser y Davis incluyen una consola con pantalla, práctica para ver el tiempo de un vistazo sin sacar el móvil. Netatmo no tiene pantalla: todo pasa por la app.</p>

<h2>Las 5 mejores estaciones meteorológicas conectadas en 2026</h2>

<h3>1. Ecowitt HP2551: la más completa en su rango de precio</h3>
<p>El kit <strong>Ecowitt HP2551</strong> combina una consola wifi HP2550 con una gran pantalla TFT en color, un sensor interior (temperatura, humedad, presión) y el sensor exterior 7 en 1 <strong>WS69</strong>: temperatura, humedad, pluviómetro de balancín, velocidad y dirección del viento, luminosidad y UV. Este último funciona con energía solar y lleva dos pilas AA de reserva.</p>
<ul>
<li><strong>Puntos fuertes:</strong> todas las mediciones esenciales de serie, pantalla en color fácil de leer, envío de datos a Ecowitt, Weather Underground, Weathercloud o WOW, integración oficial y local de Ecowitt en Home Assistant, muchísimos sensores adicionales disponibles (humedad del suelo, piscina, partículas finas, rayos, fugas de agua).</li>
<li><strong>Puntos débiles:</strong> app funcional pero menos cuidada que la de Netatmo, no es compatible de forma nativa con la app Casa de Apple, piezas móviles (cazoletas, balancín) que conviene limpiar de vez en cuando.</li>
<li><strong>Para quién:</strong> aficionados a la jardinería, usuarios de Home Assistant y cualquiera que quiera una estación completa sin tener que ir comprando accesorios.</li>
</ul>

<h3>2. Netatmo Smart Weather Station: la más elegante, con CO₂</h3>
<p>La <strong>Netatmo Smart Weather Station</strong> se compone de dos cilindros de aluminio. El módulo interior mide temperatura, humedad, presión, nivel sonoro y <strong>CO₂</strong> (de 0 a 5.000 ppm según el fabricante); el módulo exterior registra temperatura y humedad, con una precisión anunciada de ±0,3 °C. Los datos se actualizan cada 5 minutos.</p>
<ul>
<li><strong>Puntos fuertes:</strong> diseño discreto, app clara con historial y alertas, compatibilidad con <strong>Apple HomeKit</strong> y Amazon Alexa, integración oficial de Netatmo en Home Assistant (a través de la nube), módulos interiores adicionales para otras estancias, sin suscripción.</li>
<li><strong>Puntos débiles:</strong> para medir lluvia y viento hacen falta el Netatmo Smart Rain Gauge y el Netatmo Smart Anemometer, que se venden aparte; no mide UV ni luminosidad; no tiene pantalla; el módulo exterior va a pilas (duran hasta dos años, según Netatmo).</li>
<li><strong>Para quién:</strong> quien quiera vigilar sobre todo el aire de casa y la temperatura exterior, y ya use la app Casa de Apple.</li>
</ul>

<h3>3. Bresser Wi-Fi ClearView 7 en 1: todo en pantalla y a buen precio</h3>
<p>La <strong>Bresser Wi-Fi ClearView</strong> con sensor 7 en 1 mide velocidad y dirección del viento, humedad, temperatura, lluvia, UV y luminosidad, y transmite en 868 MHz hasta 150 m en campo abierto. Su consola, con pantalla en color de 21,3 cm, muestra los valores actuales, el historial y una previsión local para las próximas 12-24 horas.</p>
<ul>
<li><strong>Puntos fuertes:</strong> todo se consulta en la pantalla sin necesidad del móvil, alarmas mín./máx. programables y alerta de heladas, envío de datos a Weather Underground, Weathercloud y AWEKAS, marca alemana bien implantada en Europa.</li>
<li><strong>Puntos débiles:</strong> sin integración domótica oficial (app Casa de Apple, Home Assistant), menos sensores adicionales disponibles que Ecowitt.</li>
<li><strong>Para quién:</strong> quien quiera una estación bonita y completa para el salón y la vaya a consultar sobre todo en su pantalla.</li>
</ul>

<h3>4. Davis Vantage Vue: la robustez que buscan los aficionados</h3>
<p>La <strong>Davis Vantage Vue</strong> es desde hace años una referencia entre los meteorólogos aficionados. Su conjunto de sensores integrado mide temperatura, humedad, lluvia, velocidad y dirección del viento; la consola añade la presión. Davis anuncia un alcance de radio de hasta 300 m en campo abierto, actualizaciones cada 2,5 segundos y una precisión de ±0,5 °C en temperatura exterior.</p>
<ul>
<li><strong>Puntos fuertes:</strong> construcción robusta pensada para durar, uno de los mejores alcances de radio, alimentación solar con batería de respaldo, gran comunidad y mucho software compatible.</li>
<li><strong>Puntos débiles:</strong> la consola de serie no se conecta a internet: para ver los datos en el móvil hace falta una pasarela WeatherLink Live o una WeatherLink Console (a menudo se venden en pack); la Vue no mide UV ni radiación solar (esos sensores son de la gama Vantage Pro2 Plus); su precio es claramente más alto.</li>
<li><strong>Para quién:</strong> aficionados exigentes, explotaciones agrícolas y lugares expuestos donde prima la durabilidad.</li>
</ul>

<h3>5. Ecowitt Wittboy Pro HP2564: sin piezas móviles</h3>
<p>La <strong>Ecowitt Wittboy Pro HP2564</strong> combina la consola wifi HP2560 con el sensor exterior <strong>WS90</strong>, que mide el viento por ultrasonidos y la lluvia con un sensor piezoeléctrico, además de temperatura, humedad, luminosidad y UV. Al no tener cazoletas ni balancín, no hay piezas que se atasquen ni insectos que bloqueen el pluviómetro.</p>
<ul>
<li><strong>Puntos fuertes:</strong> mantenimiento mínimo, los mismos sensores adicionales y la misma integración con Home Assistant que el resto de modelos de Ecowitt, envío de datos a Weather Underground y Weathercloud.</li>
<li><strong>Puntos débiles:</strong> más cara que la HP2551, la consola tiene que ir enchufada por USB y la medición de lluvia por impacto se considera, en general, menos precisa que la de un pluviómetro de balancín bien instalado.</li>
<li><strong>Para quién:</strong> quien quiera instalar el sensor en el tejado y olvidarse.</li>
</ul>

<h2>Tabla comparativa</h2>
<table>
<thead>
<tr><th>Modelo</th><th>Mediciones exteriores</th><th>Conectividad</th><th>Punto fuerte</th><th>Ideal para</th></tr>
</thead>
<tbody>
<tr><td><strong>Ecowitt HP2551</strong></td><td>Temp., humedad, lluvia, viento, UV, luz</td><td>Wifi, app Ecowitt, Home Assistant local</td><td>Completa y muy ampliable</td><td>Jardín, domótica</td></tr>
<tr><td><strong>Netatmo Smart Weather Station</strong></td><td>Temp., humedad (lluvia y viento opcionales)</td><td>Wifi, HomeKit, Alexa, Home Assistant</td><td>CO₂ interior, diseño, app</td><td>Aire interior, usuarios de Apple</td></tr>
<tr><td><strong>Bresser Wi-Fi ClearView 7 en 1</strong></td><td>Temp., humedad, lluvia, viento, UV, luz</td><td>Wifi, Weather Underground, AWEKAS</td><td>Gran pantalla en color</td><td>Consulta en el salón</td></tr>
<tr><td><strong>Davis Vantage Vue</strong></td><td>Temp., humedad, lluvia, viento</td><td>Radio 300 m, wifi con WeatherLink</td><td>Robustez, alcance</td><td>Aficionados, explotaciones</td></tr>
<tr><td><strong>Ecowitt Wittboy Pro HP2564</strong></td><td>Temp., humedad, lluvia, viento, UV, luz</td><td>Wifi, app Ecowitt, Home Assistant local</td><td>Sin piezas móviles</td><td>Instalación en tejado</td></tr>
</tbody>
</table>

<h2>Errores que debes evitar</h2>
<ul>
<li><strong>Colocar el sensor contra una pared o a pleno sol:</strong> una pared orientada al sur desprende calor y falsea la temperatura varios grados. Busca un sitio despejado, a la sombra si es posible y, para la temperatura, a 1,5 m del suelo más o menos.</li>
<li><strong>Instalar el anemómetro demasiado bajo:</strong> a la altura del seto el viento se frena. Cuanto más alto y despejado esté el sensor, más representativa será la medida.</li>
<li><strong>Comparar solo el precio de base:</strong> una estación modular puede salir mucho más cara al añadir pluviómetro y anemómetro.</li>
<li><strong>Sobrestimar el alcance de radio:</strong> el alcance anunciado se mide en campo abierto. Un muro grueso o un tejado metálico pueden reducirlo mucho.</li>
<li><strong>Olvidar el mantenimiento:</strong> las hojas y los insectos atascan los pluviómetros de balancín. Una limpieza en primavera y otra en otoño suelen bastar.</li>
</ul>

<h2>Instalación y calibración</h2>
<p>Fija el sensor exterior en un mástil estable y bien nivelado, y oriéntalo al norte si el fabricante lo exige para la dirección del viento. Si vas a instalarlo en altura, en un tejado o una chimenea, toma todas las precauciones y llama a un profesional si el acceso es complicado. Una vez instalada la estación, ajusta la presión relativa a tu altitud o al valor de una estación oficial cercana: si te saltas este paso, la presión que muestre no será la correcta. Por último, coloca la consola interior lejos de fuentes de calor y dentro del alcance de tu red wifi de 2,4 GHz.</p>

<h2>Nuestro veredicto</h2>
<p>Para la mayoría de los hogares, la <strong>Ecowitt HP2551</strong> ofrece el mejor equilibrio: todas las mediciones útiles desde el primer día, una pantalla legible y una integración domótica local. La <strong>Bresser Wi-Fi ClearView 7 en 1</strong> es la alternativa más asequible para quien consulta sobre todo la pantalla. La <strong>Netatmo Smart Weather Station</strong> es la mejor elección si te importan más el CO₂ de casa y la app Casa de Apple que la lluvia y el viento. Los aficionados exigentes apostarán por la <strong>Davis Vantage Vue</strong>, y quien busque un sensor sin mantenimiento, por la <strong>Ecowitt Wittboy Pro HP2564</strong>. Toda la selección está en nuestra página de <a href="/es/confort-air/stations-meteo">estaciones meteorológicas conectadas</a>.</p>`,

    it: `<h2>Quale stazione misura la pioggia sul terrazzo?</h2>
<p>Su un terrazzo coperto il pluviometro raccoglie solo una parte della pioggia. Prima di scegliere la centralina, cerca un punto a cielo aperto e valuta se nello stesso punto il vento incontra ostacoli.</p>
<table>
<caption>Cosa comprende il kit secondo il produttore</caption>
<thead><tr><th scope="col">Stazione</th><th scope="col">Pioggia e vento</th><th scope="col">Scelta pratica</th></tr></thead>
<tbody>
<tr><th scope="row"><a href="https://shop.ecowitt.com/collections/weather-station/products/hp2551">Ecowitt HP2551</a></th><td>Gruppo esterno WS69 incluso</td><td>Adatta a un giardino con un punto libero sia per la pioggia sia per il vento.</td></tr>
<tr><th scope="row"><a href="https://shop.ecowitt.com/collections/starter-product/products/wittboy-pro-hp2564">Wittboy Pro HP2564</a></th><td>Sensore WS90 incluso</td><td>Misura il vento con ultrasuoni e rileva gli impatti delle gocce.</td></tr>
<tr><th scope="row"><a href="https://helpcenter.netatmo.com/hc/en-us/articles/360020909012-How-many-modules-can-be-added-to-a-Smart-Home-Weather-Station">Netatmo</a></th><td>Pluviometro e anemometro opzionali</td><td>Puoi collocarli in due punti diversi. Aggiungili al preventivo se mancano nel kit.</td></tr>
</tbody>
</table>
<p>Se hai già una stazione Netatmo e vuoi sapere solo quanta pioggia è caduta, verifica la compatibilità del pluviometro. Per questa misura puoi fare a meno dell’anemometro.</p>
<p>Guarda anche · <a href="/it/confort-air/stations-meteo">stazioni meteo Wi-Fi</a></p>

<h2>A cosa serve una stazione meteo Wi-Fi?</h2>
<p>Una stazione meteo Wi-Fi rileva le condizioni <strong>a casa tua</strong>, non presso la stazione ufficiale più vicina, che può trovarsi a diversi chilometri. Misura almeno temperatura, umidità e pressione; i modelli più completi aggiungono precipitazioni, velocità e direzione del vento, indice UV e irraggiamento solare. I dati arrivano sullo smartphone, restano archiviati per anni e possono avviare automazioni.</p>
<p>Gli usi più comuni sono tre:</p>
<ul>
<li><strong>Il giardino:</strong> sapere quanto ha piovuto in settimana, prevedere una gelata o sospendere l'irrigazione automatica. La nostra <a href="/it/blog/guide-jardin-connecte-2026">guida al giardino smart</a> descrive questi scenari.</li>
<li><strong>La casa:</strong> abbassare le tapparelle o ritirare la tenda da sole quando il vento rinforza, regolare il riscaldamento in base alla temperatura esterna reale.</li>
<li><strong>La passione per la meteorologia:</strong> seguire il calo di pressione prima di un temporale e condividere i propri dati su reti come Weather Underground o Weathercloud.</li>
</ul>

<h2>I criteri per scegliere bene</h2>
<h3>Le grandezze misurate</h3>
<p>È il primo filtro. Un sensore «7-in-1» riunisce su un unico palo temperatura, umidità, pioggia, velocità del vento, direzione del vento, UV e luminosità. Un sistema modulare come Netatmo parte da temperatura, umidità e pressione, poi si amplia con pluviometro e anemometro venduti a parte. Se ti interessano pioggia e vento, confronta quindi il prezzo del kit completo, non quello della sola base.</p>
<h3>La qualità dell'aria interna</h3>
<p>In questo confronto solo la Netatmo integra un sensore di CO2 nel modulo interno. Ecowitt propone come accessori opzionali sensori di polveri sottili e di CO2. Per approfondire, leggi la nostra guida ai <a href="/it/blog/qualite-air-interieur-capteurs">rilevatori della qualità dell'aria interna</a>.</p>
<h3>Connettività e domotica</h3>
<p>Controlla l'app del produttore, la compatibilità con Apple Casa, Alexa o Google e soprattutto l'integrazione con Home Assistant, se lo usi. Un'integrazione <strong>locale</strong> (che non passa dal cloud) risponde più in fretta e continua a funzionare anche se cade Internet.</p>
<h3>Portata radio e alimentazione</h3>
<p>Il sensore esterno comunica con la console interna via radio (868 MHz in Europa per Ecowitt, Bresser e Davis). La portata dichiarata è misurata in campo aperto: muri, siepi e tetti la riducono parecchio. Quanto all'alimentazione, un sensore solare con batterie di riserva ti evita di cambiare spesso le pile; il modulo esterno Netatmo funziona invece con due pile AAA.</p>
<h3>Lo schermo</h3>
<p>Ecowitt, Bresser e Davis forniscono una console con schermo, comoda per controllare il meteo con un colpo d'occhio, senza prendere il telefono. Netatmo non ha schermo: tutto passa dall'app.</p>

<h2>Le 5 migliori stazioni meteo Wi-Fi del 2026</h2>

<h3>1. Ecowitt HP2551: la più completa per il suo prezzo</h3>
<p>Il kit <strong>Ecowitt HP2551</strong> abbina una console Wi-Fi HP2550 con ampio schermo TFT a colori, un sensore interno (temperatura, umidità, pressione) e il sensore esterno 7-in-1 <strong>WS69</strong>: temperatura, umidità, pluviometro a bascula, velocità e direzione del vento, luminosità e UV. Il sensore esterno funziona a energia solare, con due pile AA di riserva.</p>
<ul>
<li><strong>Punti di forza:</strong> tutte le misure essenziali già nella confezione, schermo a colori ben leggibile, invio dei dati a Ecowitt, Weather Underground, Weathercloud o WOW, integrazione Ecowitt ufficiale e locale in Home Assistant, vastissima scelta di sensori aggiuntivi (umidità del terreno, piscina, polveri sottili, fulmini, perdite d'acqua).</li>
<li><strong>Limiti:</strong> app funzionale ma meno curata di quella Netatmo, nessuna compatibilità nativa con Apple Casa, parti mobili (coppette, bascula) da pulire ogni tanto.</li>
<li><strong>Per chi:</strong> gli appassionati di giardinaggio, chi usa Home Assistant e chi vuole una stazione completa senza dover comprare altro.</li>
</ul>

<h3>2. Netatmo Smart Weather Station: la più elegante, con CO2</h3>
<p>La <strong>Netatmo Smart Weather Station</strong> è composta da due cilindri in alluminio. Il modulo interno misura temperatura, umidità, pressione, livello sonoro e <strong>CO2</strong> (da 0 a 5.000 ppm secondo il produttore); il modulo esterno rileva temperatura e umidità, con una precisione dichiarata di ±0,3 °C. I dati si aggiornano ogni 5 minuti.</p>
<ul>
<li><strong>Punti di forza:</strong> design discreto, app chiara con storico e avvisi, compatibilità con <strong>Apple HomeKit</strong> e Amazon Alexa, integrazione Netatmo ufficiale in Home Assistant (tramite cloud), moduli interni aggiuntivi per altre stanze, nessun abbonamento.</li>
<li><strong>Limiti:</strong> niente pioggia né vento senza Netatmo Smart Rain Gauge e Netatmo Smart Anemometer, venduti a parte; niente UV né luminosità; nessuno schermo; modulo esterno a pile (fino a due anni secondo Netatmo).</li>
<li><strong>Per chi:</strong> chi vuole tenere d'occhio soprattutto l'aria di casa e la temperatura esterna, in una casa già gestita con Apple Casa.</li>
</ul>

<h3>3. Bresser Wi-Fi ClearView 7-in-1: tutto sullo schermo, a un prezzo contenuto</h3>
<p>La <strong>Bresser Wi-Fi ClearView</strong> con sensore 7-in-1 misura velocità e direzione del vento, umidità, temperatura, pioggia, UV e luminosità, e trasmette a 868 MHz fino a 150 m in campo aperto. La console, con schermo a colori da 21,3 cm, mostra i valori attuali, lo storico e una tendenza meteo locale a 12-24 ore.</p>
<ul>
<li><strong>Punti di forza:</strong> tutto si legge sullo schermo senza smartphone, allarmi min/max programmabili e avviso di gelo, invio dei dati a Weather Underground, Weathercloud e AWEKAS, marchio tedesco ben radicato in Europa.</li>
<li><strong>Limiti:</strong> nessuna integrazione domotica ufficiale (Apple Casa, Home Assistant), scelta di sensori aggiuntivi più ridotta rispetto a Ecowitt.</li>
<li><strong>Per chi:</strong> chi vuole una bella stazione completa da tenere in soggiorno e da consultare soprattutto sullo schermo.</li>
</ul>

<h3>4. Davis Vantage Vue: la robustezza per gli appassionati</h3>
<p>La <strong>Davis Vantage Vue</strong> è da tempo un punto di riferimento per i meteoamatori. Il suo gruppo sensori integrato misura temperatura, umidità, pioggia, velocità e direzione del vento; la console aggiunge la pressione. Davis dichiara una portata radio fino a 300 m in campo aperto, un aggiornamento ogni 2,5 secondi e una precisione di ±0,5 °C sulla temperatura esterna.</p>
<ul>
<li><strong>Punti di forza:</strong> costruzione robusta pensata per durare, portata radio tra le migliori, alimentazione solare con batteria di riserva, ampia comunità di utenti e molti software compatibili.</li>
<li><strong>Limiti:</strong> la console di base non si collega a Internet: per vedere i dati sullo smartphone serve un gateway WeatherLink Live o una WeatherLink Console (spesso in bundle); niente UV né radiazione solare sulla Vue (quei sensori fanno parte della gamma Vantage Pro2 Plus); fascia di prezzo nettamente superiore.</li>
<li><strong>Per chi:</strong> appassionati esigenti, aziende agricole e luoghi esposti, dove conta la resistenza nel tempo.</li>
</ul>

<h3>5. Ecowitt Wittboy Pro HP2564: senza parti mobili</h3>
<p>La <strong>Ecowitt Wittboy Pro HP2564</strong> abbina la console Wi-Fi HP2560 al sensore esterno <strong>WS90</strong>, che misura il vento a ultrasuoni e la pioggia con un sensore piezoelettrico, oltre a temperatura, umidità, luminosità e UV. Senza coppette né bascula, non c'è nulla che si inceppi e nessun insetto può bloccare il pluviometro.</p>
<ul>
<li><strong>Punti di forza:</strong> manutenzione ridotta, stessi sensori aggiuntivi e stessa integrazione con Home Assistant degli altri Ecowitt, invio dei dati a Weather Underground e Weathercloud.</li>
<li><strong>Limiti:</strong> più cara della HP2551, console da alimentare via USB e misura della pioggia a impatto considerata in genere meno precisa di un pluviometro a bascula ben installato.</li>
<li><strong>Per chi:</strong> chi vuole installare il sensore sul tetto e non pensarci più.</li>
</ul>

<h2>Tabella comparativa</h2>
<table>
<thead>
<tr><th>Modello</th><th>Misure esterne</th><th>Connettività</th><th>Punto di forza</th><th>Ideale per</th></tr>
</thead>
<tbody>
<tr><td><strong>Ecowitt HP2551</strong></td><td>Temp., umidità, pioggia, vento, UV, luce</td><td>Wi-Fi, app Ecowitt, Home Assistant locale</td><td>Completa e molto espandibile</td><td>Giardino, domotica</td></tr>
<tr><td><strong>Netatmo Smart Weather Station</strong></td><td>Temp., umidità (pioggia e vento opzionali)</td><td>Wi-Fi, HomeKit, Alexa, Home Assistant</td><td>CO2 interna, design, app</td><td>Aria di casa, Apple Casa</td></tr>
<tr><td><strong>Bresser Wi-Fi ClearView 7-in-1</strong></td><td>Temp., umidità, pioggia, vento, UV, luce</td><td>Wi-Fi, Weather Underground, AWEKAS</td><td>Grande schermo a colori</td><td>Consultazione in soggiorno</td></tr>
<tr><td><strong>Davis Vantage Vue</strong></td><td>Temp., umidità, pioggia, vento</td><td>Radio 300 m, Wi-Fi tramite WeatherLink</td><td>Robustezza, portata</td><td>Appassionati, aziende agricole</td></tr>
<tr><td><strong>Ecowitt Wittboy Pro HP2564</strong></td><td>Temp., umidità, pioggia, vento, UV, luce</td><td>Wi-Fi, app Ecowitt, Home Assistant locale</td><td>Senza parti mobili</td><td>Installazione sul tetto</td></tr>
</tbody>
</table>

<h2>Errori da evitare</h2>
<ul>
<li><strong>Montare il sensore contro un muro o in pieno sole:</strong> un muro esposto a sud rilascia calore e falsa la temperatura di diversi gradi. Scegli un punto libero, possibilmente all'ombra, a circa 1,5 m da terra per la temperatura.</li>
<li><strong>Installare l'anemometro troppo in basso:</strong> all'altezza della siepe il vento è frenato. Più il sensore è alto e libero, più la misura è rappresentativa.</li>
<li><strong>Confrontare solo il prezzo base:</strong> una stazione modulare può costare molto di più una volta aggiunti pluviometro e anemometro.</li>
<li><strong>Sovrastimare la portata radio:</strong> il dato del produttore si riferisce al campo aperto. Un muro spesso o un tetto metallico possono ridurla molto.</li>
<li><strong>Dimenticare la manutenzione:</strong> foglie e insetti ostruiscono i pluviometri a bascula. Di solito basta una pulizia in primavera e una in autunno.</li>
</ul>

<h2>Installazione e calibrazione</h2>
<p>Fissa il sensore esterno su un palo stabile e ben in bolla, e orientalo a nord se il produttore lo richiede per la direzione del vento. Per installazioni in alto, su un tetto o un comignolo, lavora in sicurezza e rivolgiti a un professionista se l'accesso è difficile. Una volta installata la stazione, imposta la pressione relativa in base alla tua altitudine o al valore di una stazione ufficiale vicina: senza questo passaggio la pressione mostrata sarà sfalsata. Infine, sistema la console interna lontano da fonti di calore e nel raggio del tuo Wi-Fi a 2,4 GHz.</p>

<h2>Il nostro verdetto</h2>
<p>Per la maggior parte delle famiglie la <strong>Ecowitt HP2551</strong> offre il miglior equilibrio: tutte le misure utili dal primo giorno, uno schermo ben leggibile e un'integrazione domotica locale. La <strong>Bresser Wi-Fi ClearView 7-in-1</strong> è l'alternativa più accessibile per chi guarda soprattutto lo schermo. La <strong>Netatmo Smart Weather Station</strong> è la scelta giusta se la CO2 in casa e Apple Casa contano più di pioggia e vento. Gli appassionati esigenti sceglieranno la <strong>Davis Vantage Vue</strong>, chi cerca un sensore senza manutenzione la <strong>Ecowitt Wittboy Pro HP2564</strong>. Trovi tutta la selezione nella nostra pagina dedicata alle <a href="/it/confort-air/stations-meteo">stazioni meteo Wi-Fi</a>.</p>`,

    nl: `<p>Het beste slimme weerstation voor de meeste huishoudens in 2026 is de <strong>Ecowitt HP2551</strong>: de 7-in-1-buitensensor meet direct regen, wind, uv en lichtsterkte, en het station werkt lokaal samen met Home Assistant. Wil je liever een stijlvol apparaat dat ook het CO2-gehalte in de woonkamer bewaakt en met Apple Woning werkt, dan blijft het <strong>Netatmo Smart Weather Station</strong> de maatstaf, al heb je voor regen en wind extra modules nodig.</p>
<p>Deze vergelijking is gebaseerd op specificaties van fabrikanten, onafhankelijke reviews uit de vakpers en beoordelingen van geverifieerde kopers. Alle modellen uit deze categorie vind je op onze pagina <a href="/nl/confort-air/stations-meteo">slimme weerstations</a>.</p>

<h2>Wat heb je aan een slim weerstation?</h2>
<p>Een slim weerstation (een draadloos weerstation met app) meet het weer <strong>bij jou thuis</strong>, niet bij het dichtstbijzijnde officiële meetpunt dat soms kilometers verderop ligt. Het meet minstens temperatuur, luchtvochtigheid en luchtdruk; uitgebreidere modellen voegen neerslag, windsnelheid en -richting, uv-index en zonneschijn toe. De gegevens verschijnen op je smartphone, worden jarenlang bewaard en kunnen automatiseringen in gang zetten.</p>
<p>De drie meest voorkomende toepassingen:</p>
<ul>
<li><strong>De tuin:</strong> weten hoeveel het deze week heeft geregend, nachtvorst zien aankomen of de automatische beregening pauzeren. Onze <a href="/nl/blog/guide-jardin-connecte-2026">gids voor de slimme tuin</a> beschrijft deze scenario’s.</li>
<li><strong>Het huis:</strong> rolluiken sluiten of het zonnescherm inrollen als de wind aantrekt, de verwarming afstemmen op de werkelijke buitentemperatuur.</li>
<li><strong>De hobby:</strong> de luchtdruk zien dalen voor een onweersbui en je metingen delen op netwerken als Weather Underground of Weathercloud.</li>
</ul>

<h2>Waar let je op bij een slim weerstation?</h2>
<h3>De meetwaarden</h3>
<p>Hierop maak je de eerste selectie. Een 7-in-1-sensor combineert temperatuur, luchtvochtigheid, regen, windsnelheid, windrichting, uv en lichtsterkte op één mast. Een modulair systeem zoals Netatmo begint met temperatuur, vochtigheid en luchtdruk en is uit te breiden met een regenmeter en een windmeter die apart te koop zijn. Vind je regen en wind belangrijk, vergelijk dan de prijs van de complete set en niet die van het basisstation.</p>
<h3>Binnenluchtkwaliteit</h3>
<p>Alleen de Netatmo in deze vergelijking heeft een CO2-sensor in de binnenmodule. Bij Ecowitt zijn fijnstof- en CO2-sensoren los verkrijgbaar. Meer hierover lees je in onze gids over <a href="/nl/blog/qualite-air-interieur-capteurs">luchtkwaliteitsmeters</a>.</p>
<h3>App en domotica</h3>
<p>Bekijk de app van de fabrikant, controleer of het station werkt met Apple Woning, Alexa of Google en kijk vooral of er een koppeling met Home Assistant is, als je dat gebruikt. Een <strong>lokale</strong> integratie (zonder omweg via de cloud) reageert sneller en blijft werken als het internet uitvalt.</p>
<h3>Radiobereik en voeding</h3>
<p>De buitensensor communiceert via radio met de binnenconsole (868 MHz in Europa bij Ecowitt, Bresser en Davis). Het opgegeven bereik geldt in het vrije veld: muren, hagen en daken verkleinen het flink. Een buitensensor op zonne-energie met reservebatterijen scheelt je veel batterijwissels; de buitenmodule van Netatmo werkt op twee AAA-batterijen.</p>
<h3>Het scherm</h3>
<p>Ecowitt, Bresser en Davis leveren een console met scherm, handig om in één oogopslag het weer te zien zonder je telefoon te pakken. Netatmo heeft geen scherm: alles loopt via de app.</p>

<h2>De 5 beste slimme weerstations van 2026</h2>

<h3>1. Ecowitt HP2551: het meest complete station voor de prijs</h3>
<p>De set <strong>Ecowitt HP2551</strong> bestaat uit een console HP2550 met wifi en een groot TFT-kleurenscherm, een binnensensor (temperatuur, vochtigheid, luchtdruk) en de 7-in-1-buitensensor <strong>WS69</strong>: temperatuur, vochtigheid, regenmeter met kantelbakje, windsnelheid en -richting, lichtsterkte en uv. De buitensensor werkt op zonne-energie, met twee AA-batterijen als reserve.</p>
<ul>
<li><strong>Sterke punten:</strong> alle belangrijke metingen meteen inbegrepen, goed leesbaar kleurenscherm, gegevens doorsturen naar Ecowitt, Weather Underground, Weathercloud of WOW, officiële lokale Ecowitt-integratie in Home Assistant, zeer ruime keuze aan extra sensoren (bodemvocht, zwembad, fijnstof, bliksem, waterlekkage).</li>
<li><strong>Minpunten:</strong> de app werkt, maar is minder verzorgd dan die van Netatmo, geen ingebouwde ondersteuning voor Apple Woning, bewegende delen (windbekers, kantelbakje) die je af en toe moet schoonmaken.</li>
<li><strong>Voor wie:</strong> tuinliefhebbers, Home Assistant-gebruikers en iedereen die een compleet station wil zonder extra aankopen.</li>
</ul>

<h3>2. Netatmo Smart Weather Station: het mooiste ontwerp, met CO2-meting</h3>
<p>Het <strong>Netatmo Smart Weather Station</strong> bestaat uit twee aluminium cilinders. De binnenmodule meet temperatuur, luchtvochtigheid, luchtdruk, geluidsniveau en <strong>CO2</strong> (0 tot 5.000 ppm volgens de fabrikant); de buitenmodule meet temperatuur en vochtigheid met een opgegeven nauwkeurigheid van ±0,3 °C. De metingen worden elke 5 minuten bijgewerkt.</p>
<ul>
<li><strong>Sterke punten:</strong> onopvallend design, overzichtelijke app met historische gegevens en meldingen, compatibel met <strong>Apple HomeKit</strong> en Amazon Alexa, officiële Netatmo-integratie in Home Assistant (via de cloud), extra binnenmodules voor andere kamers, geen abonnement.</li>
<li><strong>Minpunten:</strong> regen en wind alleen met de apart verkochte Netatmo Smart Rain Gauge en Netatmo Smart Anemometer; geen uv of lichtsterkte; geen scherm; buitenmodule op batterijen (tot twee jaar volgens Netatmo).</li>
<li><strong>Voor wie:</strong> wie in een huis met Apple Woning vooral de binnenlucht en de buitentemperatuur wil bijhouden.</li>
</ul>

<h3>3. Bresser Wi-Fi ClearView 7-in-1: alles-in-één met scherm voor een schappelijke prijs</h3>
<p>De <strong>Bresser Wi-Fi ClearView</strong> met 7-in-1-sensor meet windsnelheid en -richting, vochtigheid, temperatuur, regen, uv en lichtsterkte en stuurt de gegevens op 868 MHz door, tot 150 m ver in het vrije veld. De console met kleurenscherm van 21,3 cm toont actuele waarden, eerdere metingen en een lokale weertrend voor de komende 12 tot 24 uur.</p>
<ul>
<li><strong>Sterke punten:</strong> alles is zonder smartphone op het scherm af te lezen, programmeerbare min/max-alarmen en vorstwaarschuwing, metingen doorsturen naar Weather Underground, Weathercloud en AWEKAS, Duits merk met een sterke positie in Europa.</li>
<li><strong>Minpunten:</strong> geen officiële koppeling met Apple Woning of Home Assistant, minder extra sensoren beschikbaar dan bij Ecowitt.</li>
<li><strong>Voor wie:</strong> wie een mooi, compleet station in de woonkamer wil en vooral op het scherm kijkt.</li>
</ul>

<h3>4. Davis Vantage Vue: de robuuste keuze van liefhebbers</h3>
<p>De <strong>Davis Vantage Vue</strong> is al jaren een vaste waarde onder hobbymeteorologen. De geïntegreerde sensorunit meet temperatuur, vochtigheid, regen, windsnelheid en -richting; de console meet daarnaast de luchtdruk. Davis noemt een radiobereik tot 300 m in het vrije veld, updates elke 2,5 seconden en een nauwkeurigheid van ±0,5 °C voor de buitentemperatuur.</p>
<ul>
<li><strong>Sterke punten:</strong> robuuste bouw die lang meegaat, een van de beste radiobereiken, zonne-energie met reservebatterij, grote gebruikersgemeenschap en veel compatibele software.</li>
<li><strong>Minpunten:</strong> de basisconsole heeft geen internetverbinding: je hebt een WeatherLink Live-gateway of een WeatherLink Console nodig (vaak in een bundel verkocht) om de gegevens op je telefoon te zien; geen uv of zonneschijn op de Vue (die sensoren vind je bij de Vantage Pro2 Plus); duidelijk hogere prijsklasse.</li>
<li><strong>Voor wie:</strong> veeleisende liefhebbers, agrarische bedrijven en plekken die veel wind en weer vangen, waar een lange levensduur voorop staat.</li>
</ul>

<h3>5. Ecowitt Wittboy Pro HP2564: zonder bewegende delen</h3>
<p>De <strong>Ecowitt Wittboy Pro HP2564</strong> combineert de console HP2560 met wifi en de buitensensor <strong>WS90</strong>, die de wind met ultrasone techniek en de regen met een piëzo-elektrische sensor meet, naast temperatuur, vochtigheid, lichtsterkte en uv. Zonder windbekers of kantelbakje kan er niets vastlopen en kunnen geen insecten de regenmeter verstoppen.</p>
<ul>
<li><strong>Sterke punten:</strong> weinig onderhoud, hetzelfde ecosysteem van extra sensoren en dezelfde Home Assistant-integratie als de andere Ecowitt-stations, metingen doorsturen naar Weather Underground en Weathercloud.</li>
<li><strong>Minpunten:</strong> duurder dan de HP2551, de console moet via USB worden gevoed, en regenmeting op basis van inslag geldt doorgaans als minder nauwkeurig dan een goed geplaatste regenmeter met kantelbakje.</li>
<li><strong>Voor wie:</strong> wie de sensor op het dak wil monteren en er daarna niet meer naar wil omkijken.</li>
</ul>

<h2>Vergelijkingstabel</h2>
<table>
<thead>
<tr><th>Model</th><th>Buitenmetingen</th><th>Connectiviteit</th><th>Belangrijkste troef</th><th>Ideaal voor</th></tr>
</thead>
<tbody>
<tr><td><strong>Ecowitt HP2551</strong></td><td>Temp., vochtigheid, regen, wind, uv, licht</td><td>Wifi, Ecowitt-app, Home Assistant lokaal</td><td>Compleet en zeer uitbreidbaar</td><td>Tuin, domotica</td></tr>
<tr><td><strong>Netatmo Smart Weather Station</strong></td><td>Temp., vochtigheid (regen en wind optioneel)</td><td>Wifi, HomeKit, Alexa, Home Assistant</td><td>CO2 binnen, design, app</td><td>Binnenlucht, Apple Woning</td></tr>
<tr><td><strong>Bresser Wi-Fi ClearView 7-in-1</strong></td><td>Temp., vochtigheid, regen, wind, uv, licht</td><td>Wifi, Weather Underground, AWEKAS</td><td>Groot kleurenscherm</td><td>Aflezen in de woonkamer</td></tr>
<tr><td><strong>Davis Vantage Vue</strong></td><td>Temp., vochtigheid, regen, wind</td><td>Radio 300 m, wifi via WeatherLink</td><td>Robuustheid, bereik</td><td>Liefhebbers, agrarische bedrijven</td></tr>
<tr><td><strong>Ecowitt Wittboy Pro HP2564</strong></td><td>Temp., vochtigheid, regen, wind, uv, licht</td><td>Wifi, Ecowitt-app, Home Assistant lokaal</td><td>Geen bewegende delen</td><td>Montage op het dak</td></tr>
</tbody>
</table>

<h2>Veelgemaakte fouten</h2>
<ul>
<li><strong>De sensor tegen een muur of in de volle zon hangen:</strong> een muur op het zuiden straalt warmte uit en vertekent de temperatuur met enkele graden. Kies een open plek, liefst in de schaduw; voor de temperatuur hoort de sensor op ongeveer 1,5 m boven de grond.</li>
<li><strong>De windmeter te laag plaatsen:</strong> op haaghoogte wordt de wind afgeremd. Hoe hoger en vrijer de sensor staat, hoe betrouwbaarder de meting.</li>
<li><strong>Alleen de basisprijs vergelijken:</strong> een modulair station kan veel duurder uitvallen zodra regen- en windmeter erbij komen.</li>
<li><strong>Het radiobereik overschatten:</strong> de opgave van de fabrikant geldt in het vrije veld. Een dikke muur of een metalen dak kan het sterk verkleinen.</li>
<li><strong>Onderhoud vergeten:</strong> bladeren en insecten verstoppen regenmeters met een kantelbakje. Een schoonmaakbeurt in het voorjaar en in het najaar volstaat meestal.</li>
</ul>

<h2>Installatie en kalibratie</h2>
<p>Bevestig de buitensensor op een stevige mast die kaarsrecht staat en richt hem naar het noorden als de fabrikant dat voor de windrichting vraagt. Werk veilig bij montage op een dak of schoorsteen en schakel een vakman in als de plek moeilijk bereikbaar is. Stel na de installatie de relatieve luchtdruk in op de hoogte van je woning of op de waarde van een nabijgelegen officieel station, anders wijkt de getoonde luchtdruk af. Zet de binnenconsole ten slotte uit de buurt van warmtebronnen en binnen bereik van je wifinetwerk op 2,4 GHz.</p>

<h2>Ons oordeel</h2>
<p>Voor de meeste huishoudens biedt de <strong>Ecowitt HP2551</strong> de beste balans: alle nuttige metingen vanaf dag één, een goed leesbaar scherm en een lokale koppeling met je domotica. De <strong>Bresser Wi-Fi ClearView 7-in-1</strong> is een voordeliger alternatief voor wie vooral naar het scherm kijkt. Het <strong>Netatmo Smart Weather Station</strong> is de beste keuze als CO2-meting binnen en Apple Woning voor jou zwaarder wegen dan regen en wind. Veeleisende liefhebbers kiezen voor de <strong>Davis Vantage Vue</strong>; wie een onderhoudsvrije sensor zoekt, neemt de <strong>Ecowitt Wittboy Pro HP2564</strong>. De volledige selectie staat op onze pagina <a href="/nl/confort-air/stations-meteo">slimme weerstations</a>.</p>`,
    pl: `<p>Dla większości domów najlepszą inteligentną stacją pogodową w 2026 roku jest <strong>Ecowitt HP2551</strong>: jej czujnik zewnętrzny 7 w 1 od razu po wyjęciu z pudełka mierzy opady, wiatr, promieniowanie UV i natężenie światła, a sama stacja integruje się lokalnie z Home Assistant. Jeśli wolisz ładne urządzenie, które przy okazji monitoruje stężenie CO2 w salonie i współpracuje z Apple Home, najlepszym wyborem pozostaje <strong>Netatmo Smart Weather Station</strong>, choć do pomiaru opadów i wiatru potrzebuje dodatkowych modułów.</p>
<p>Porównanie opiera się na kartach katalogowych producentów, niezależnych recenzjach publikowanych przez prasę branżową i opiniach zweryfikowanych kupujących. Wszystkie modele znajdziesz w kategorii <a href="/pl/confort-air/stations-meteo">inteligentne stacje pogodowe</a>.</p>

<h2>Do czego służy inteligentna stacja pogodowa?</h2>
<p>Inteligentna stacja pogodowa pokazuje warunki panujące <strong>u Ciebie</strong>, a nie na najbliższej stacji oficjalnej, która bywa oddalona o kilka kilometrów. Mierzy co najmniej temperaturę, wilgotność i ciśnienie; bardziej rozbudowane modele dodają opady, prędkość i kierunek wiatru, indeks UV oraz nasłonecznienie. Dane trafiają na smartfon, są przechowywane przez kilka lat i mogą uruchamiać automatyzacje.</p>
<p>Najczęściej stacja przydaje się w trzech obszarach:</p>
<ul>
<li><strong>Ogród:</strong> sprawdzanie, ile padało w tym tygodniu, przewidywanie przymrozków i wstrzymywanie automatycznego podlewania. Takie scenariusze opisujemy w <a href="/pl/blog/guide-jardin-connecte-2026">poradniku o inteligentnym ogrodzie</a>.</li>
<li><strong>Dom:</strong> zamykanie rolet albo zwijanie markizy, gdy wiatr przybiera na sile, oraz sterowanie ogrzewaniem według rzeczywistej temperatury na zewnątrz.</li>
<li><strong>Hobby:</strong> śledzenie zmian ciśnienia przed burzą i udostępnianie pomiarów w serwisach takich jak Weather Underground czy Weathercloud.</li>
</ul>

<h2>Kryteria wyboru</h2>
<h3>Mierzone parametry</h3>
<p>To pierwsze kryterium, które zawęża wybór. Czujnik „7 w 1” mierzy na jednym maszcie temperaturę, wilgotność, opady, prędkość i kierunek wiatru, promieniowanie UV i natężenie światła. System modułowy, taki jak Netatmo, zaczyna od temperatury, wilgotności i ciśnienia, a potem można go rozbudować o deszczomierz i anemometr sprzedawane osobno. Jeśli zależy Ci na pomiarze opadów i wiatru, porównuj więc cenę kompletnego zestawu, a nie samej stacji bazowej.</p>
<h3>Jakość powietrza w domu</h3>
<p>Spośród stacji w tym porównaniu tylko Netatmo ma czujnik CO2 w module wewnętrznym. Ecowitt oferuje opcjonalne czujniki pyłu zawieszonego i CO2. Więcej na ten temat znajdziesz w naszym poradniku o <a href="/pl/blog/qualite-air-interieur-capteurs">czujnikach jakości powietrza w domu</a>.</p>
<h3>Łączność i inteligentny dom</h3>
<p>Sprawdź aplikację producenta, zgodność z Apple Home, Alexą lub Google, a przede wszystkim integrację z Home Assistant, jeśli z niego korzystasz. Integracja <strong>lokalna</strong> (bez pośrednictwa chmury) reaguje szybciej i działa dalej nawet przy awarii internetu.</p>
<h3>Zasięg radiowy i zasilanie</h3>
<p>Czujnik zewnętrzny komunikuje się z konsolą w domu drogą radiową (w Europie Ecowitt, Bresser i Davis korzystają z pasma 868 MHz). Deklarowany zasięg mierzy się w otwartym terenie: ściany, żywopłoty i dachy wyraźnie go skracają. Jeśli chodzi o zasilanie, czujnik solarny z bateriami zapasowymi oszczędza Ci częstej wymiany baterii; zewnętrzny moduł Netatmo działa natomiast na dwóch bateriach AAA.</p>
<h3>Ekran</h3>
<p>Ecowitt, Bresser i Davis dołączają konsolę z ekranem, na którym pogodę sprawdzisz jednym spojrzeniem, bez sięgania po telefon. Netatmo nie ma ekranu: wszystko obsługuje się w aplikacji.</p>

<h2>5 najlepszych inteligentnych stacji pogodowych w 2026 roku</h2>

<h3>1. Ecowitt HP2551: najbardziej kompletna w swojej cenie</h3>
<p>Zestaw <strong>Ecowitt HP2551</strong> składa się z konsoli Wi-Fi HP2550 z dużym kolorowym ekranem TFT, czujnika wewnętrznego (temperatura, wilgotność, ciśnienie) i zewnętrznego czujnika 7 w 1 <strong>WS69</strong>, który mierzy temperaturę, wilgotność, opady (deszczomierz korytkowy), prędkość i kierunek wiatru, natężenie światła i UV. Czujnik zewnętrzny jest zasilany energią słoneczną, a awaryjnie dwiema bateriami AA.</p>
<ul>
<li><strong>Mocne strony:</strong> wszystkie najważniejsze pomiary od razu po wyjęciu z pudełka, czytelny kolorowy ekran, wysyłanie danych do Ecowitt, Weather Underground, Weathercloud lub WOW, oficjalna lokalna integracja Ecowitt z Home Assistant, bardzo szeroki wybór dodatkowych czujników (wilgotność gleby, basen, pył zawieszony, wyładowania atmosferyczne, wyciek wody).</li>
<li><strong>Ograniczenia:</strong> aplikacja funkcjonalna, ale mniej dopracowana niż aplikacja Netatmo, brak natywnej obsługi Apple Home, ruchome elementy (czasze anemometru, korytko deszczomierza) trzeba od czasu do czasu czyścić.</li>
<li><strong>Dla kogo:</strong> miłośnicy ogrodów, użytkownicy Home Assistant oraz wszyscy, którzy chcą mieć kompletną stację bez dokupowania kolejnych modułów.</li>
</ul>

<h3>2. Netatmo Smart Weather Station: najbardziej elegancka, z pomiarem CO2</h3>
<p><strong>Netatmo Smart Weather Station</strong> składa się z dwóch aluminiowych walców. Moduł wewnętrzny mierzy temperaturę, wilgotność, ciśnienie, poziom hałasu i stężenie <strong>CO2</strong> (według producenta w zakresie 0–5000 ppm), a moduł zewnętrzny – temperaturę i wilgotność, z deklarowaną dokładnością ±0,3 °C. Odczyty są aktualizowane co 5 minut.</p>
<ul>
<li><strong>Mocne strony:</strong> dyskretny wygląd, przejrzysta aplikacja z historią pomiarów i alertami, zgodność z <strong>Apple HomeKit</strong> i Amazon Alexa, oficjalna integracja Netatmo z Home Assistant (przez chmurę), dodatkowe moduły wewnętrzne do kolejnych pomieszczeń, brak abonamentu.</li>
<li><strong>Ograniczenia:</strong> bez dokupionych osobno modułów Netatmo Smart Rain Gauge i Netatmo Smart Anemometer nie mierzy opadów ani wiatru; brak pomiaru UV i natężenia światła; brak ekranu; moduł zewnętrzny na baterie (według Netatmo wystarczają do dwóch lat).</li>
<li><strong>Dla kogo:</strong> osoby, które korzystają z Apple Home i chcą przede wszystkim kontrolować jakość powietrza w pomieszczeniach oraz temperaturę na zewnątrz.</li>
</ul>

<h3>3. Bresser Wi-Fi ClearView 7 w 1: wszystko na jednym ekranie w przystępnej cenie</h3>
<p><strong>Bresser Wi-Fi ClearView</strong> z czujnikiem 7 w 1 mierzy prędkość i kierunek wiatru, wilgotność, temperaturę, opady, UV i natężenie światła, a dane przesyła w paśmie 868 MHz na odległość do 150 m w otwartym terenie. Konsola z kolorowym ekranem o przekątnej 21,3 cm pokazuje bieżące wartości, historię pomiarów i lokalną prognozę pogody na 12–24 godziny.</p>
<ul>
<li><strong>Mocne strony:</strong> wszystkie dane czytelne na ekranie bez użycia smartfona, programowalne alarmy min./maks. i ostrzeżenie przed przymrozkiem, wysyłanie odczytów do Weather Underground, Weathercloud i AWEKAS, niemiecka marka dobrze znana w Europie.</li>
<li><strong>Ograniczenia:</strong> brak oficjalnej integracji z systemami inteligentnego domu (Apple Home, Home Assistant), mniejszy wybór dodatkowych czujników niż w przypadku Ecowitt.</li>
<li><strong>Dla kogo:</strong> osoby, które chcą mieć w salonie ładną i kompletną stację, a pogodę sprawdzają głównie na jej ekranie.</li>
</ul>

<h3>4. Davis Vantage Vue: solidność dla pasjonatów</h3>
<p><strong>Davis Vantage Vue</strong> od lat cieszy się uznaniem wśród meteorologów amatorów. Zintegrowany zestaw czujników mierzy temperaturę, wilgotność, opady oraz prędkość i kierunek wiatru, a konsola dodatkowo ciśnienie. Davis deklaruje zasięg radiowy do 300 m w otwartym terenie, aktualizację danych co 2,5 sekundy i dokładność pomiaru temperatury zewnętrznej ±0,5 °C.</p>
<ul>
<li><strong>Mocne strony:</strong> solidna konstrukcja zaprojektowana na lata, jeden z najlepszych zasięgów radiowych, zasilanie solarne z baterią zapasową, duża społeczność użytkowników i wiele zgodnych programów.</li>
<li><strong>Ograniczenia:</strong> podstawowa konsola nie łączy się z internetem: aby mieć dostęp do danych na smartfonie, potrzebna jest bramka WeatherLink Live lub konsola WeatherLink (często sprzedawane w zestawie); model Vue nie mierzy UV ani nasłonecznienia (te czujniki są dostępne w serii Vantage Pro2 Plus); wyraźnie wyższa półka cenowa.</li>
<li><strong>Dla kogo:</strong> wymagający pasjonaci, gospodarstwa rolne i miejsca narażone na trudne warunki pogodowe, w których liczy się trwałość.</li>
</ul>

<h3>5. Ecowitt Wittboy Pro HP2564: bez ruchomych części</h3>
<p><strong>Ecowitt Wittboy Pro HP2564</strong> łączy konsolę Wi-Fi HP2560 z czujnikiem zewnętrznym <strong>WS90</strong>, który oprócz temperatury, wilgotności, natężenia światła i UV mierzy wiatr ultradźwiękowo, a opady – czujnikiem piezoelektrycznym. Nie ma tu czasz ani korytka, więc nic się nie zatnie, a owady nie zablokują deszczomierza.</p>
<ul>
<li><strong>Mocne strony:</strong> niewielkie wymagania konserwacyjne, ten sam wybór dodatkowych czujników i ta sama integracja z Home Assistant co w pozostałych stacjach Ecowitt, publikowanie danych w Weather Underground i Weathercloud.</li>
<li><strong>Ograniczenia:</strong> droższa niż HP2551, konsolę trzeba zasilać przez USB, a pomiar opadów na podstawie uderzeń kropel uchodzi zwykle za mniej dokładny niż dobrze zamontowany deszczomierz korytkowy.</li>
<li><strong>Dla kogo:</strong> osoby, które chcą zamontować czujnik na dachu i więcej się nim nie zajmować.</li>
</ul>

<h2>Tabela porównawcza</h2>
<table>
<thead>
<tr><th>Model</th><th>Pomiary na zewnątrz</th><th>Łączność</th><th>Główna zaleta</th><th>Zastosowanie</th></tr>
</thead>
<tbody>
<tr><td><strong>Ecowitt HP2551</strong></td><td>Temp., wilgotność, opady, wiatr, UV, światło</td><td>Wi-Fi, aplikacja Ecowitt, lokalnie z Home Assistant</td><td>Kompletna, łatwa do rozbudowy</td><td>Ogród, inteligentny dom</td></tr>
<tr><td><strong>Netatmo Smart Weather Station</strong></td><td>Temp., wilgotność (opady i wiatr opcjonalnie)</td><td>Wi-Fi, HomeKit, Alexa, Home Assistant</td><td>CO2 w domu, wygląd, aplikacja</td><td>Powietrze w domu, Apple Home</td></tr>
<tr><td><strong>Bresser Wi-Fi ClearView 7 w 1</strong></td><td>Temp., wilgotność, opady, wiatr, UV, światło</td><td>Wi-Fi, Weather Underground, AWEKAS</td><td>Duży kolorowy ekran</td><td>Odczyt w salonie</td></tr>
<tr><td><strong>Davis Vantage Vue</strong></td><td>Temp., wilgotność, opady, wiatr</td><td>Radio 300 m, Wi-Fi przez WeatherLink</td><td>Solidność, zasięg</td><td>Pasjonaci, gospodarstwa rolne</td></tr>
<tr><td><strong>Ecowitt Wittboy Pro HP2564</strong></td><td>Temp., wilgotność, opady, wiatr, UV, światło</td><td>Wi-Fi, aplikacja Ecowitt, lokalnie z Home Assistant</td><td>Bez ruchomych części</td><td>Montaż na dachu</td></tr>
</tbody>
</table>

<h2>Błędy, których warto unikać</h2>
<ul>
<li><strong>Montowanie czujnika przy ścianie lub w pełnym słońcu:</strong> nasłoneczniona ściana od strony południowej oddaje ciepło i zawyża odczyt temperatury o kilka stopni. Do pomiaru temperatury wybierz otwarte miejsce, w miarę możliwości zacienione, na wysokości około 1,5 m nad ziemią.</li>
<li><strong>Umieszczanie anemometru zbyt nisko:</strong> tuż przy żywopłocie wiatr słabnie. Im wyżej i swobodniej stoi czujnik, tym bardziej miarodajny pomiar.</li>
<li><strong>Porównywanie tylko ceny zestawu podstawowego:</strong> po dokupieniu deszczomierza i anemometru stacja modułowa może kosztować znacznie więcej.</li>
<li><strong>Przecenianie zasięgu radiowego:</strong> deklarowany zasięg mierzy się w otwartym terenie. Gruba ściana albo metalowy dach mogą go znacznie skrócić.</li>
<li><strong>Zapominanie o konserwacji:</strong> liście i owady zatykają deszczomierze korytkowe. Zwykle wystarczy czyszczenie wiosną i jesienią.</li>
</ul>

<h2>Montaż i kalibracja</h2>
<p>Zamocuj czujnik zewnętrzny na stabilnym maszcie, dokładnie w pionie, i jeśli producent tego wymaga, skieruj go na północ, aby kierunek wiatru był mierzony poprawnie. Przy montażu na wysokości, na dachu lub kominie, zadbaj o swoje bezpieczeństwo, a jeśli dostęp jest utrudniony, zleć montaż fachowcowi. Gdy stacja już działa, ustaw ciśnienie względne na podstawie wysokości nad poziomem morza albo wartości z pobliskiej stacji oficjalnej: bez tego wyświetlane ciśnienie będzie odbiegać od prawidłowej wartości. Na koniec umieść konsolę z dala od źródeł ciepła i w zasięgu sieci Wi-Fi 2,4 GHz.</p>

<h2>Nasz werdykt</h2>
<p>Dla większości gospodarstw domowych najlepiej wyważonym wyborem jest <strong>Ecowitt HP2551</strong>: od razu po zakupie mierzy wszystko, co potrzebne, ma czytelny ekran i lokalną integrację z systemami inteligentnego domu. <strong>Bresser Wi-Fi ClearView 7 w 1</strong> to najbardziej przystępna cenowo alternatywa dla osób, które korzystają głównie z ekranu. <strong>Netatmo Smart Weather Station</strong> wygrywa, jeśli CO2 w domu i Apple Home są dla Ciebie ważniejsze niż pomiar opadów i wiatru. Wymagający pasjonaci powinni wybrać <strong>Davis Vantage Vue</strong>, a osoby, które chcą czujnika niewymagającego konserwacji, <strong>Ecowitt Wittboy Pro HP2564</strong>. Wszystkie modele z zestawienia znajdziesz w kategorii <a href="/pl/confort-air/stations-meteo">inteligentne stacje pogodowe</a>.</p>`,
    sv: `<p>Den bästa smarta väderstationen för de flesta hem 2026 är <strong>Ecowitt HP2551</strong>: utomhusgivaren 7-i-1 mäter regn, vind, UV och ljus direkt ur kartongen, och stationen integreras lokalt med Home Assistant. Vill du hellre ha en snygg pryl som också håller koll på koldioxidhalten (CO2) i vardagsrummet och fungerar med Apple Home är <strong>Netatmo Smart Weather Station</strong> fortfarande måttstocken, även om regn och vind kräver tillvalsmoduler.</p>
<p>Jämförelsen bygger på tillverkarnas produktblad, oberoende recensioner i fackpressen och verifierade köparomdömen. Alla modeller i kategorin hittar du på vår sida om <a href="/sv/confort-air/stations-meteo">smarta väderstationer</a>.</p>

<h2>Vad har man en smart väderstation till?</h2>
<p>En smart väderstation mäter förhållandena <strong>hemma hos dig</strong>, inte vid närmaste officiella väderstation, som kan ligga flera kilometer bort. Den mäter åtminstone temperatur, luftfuktighet och lufttryck; mer kompletta modeller lägger till nederbörd, vindhastighet och vindriktning, UV-index och solinstrålning. Mätvärdena hamnar i mobilen, sparas i flera år och kan sätta igång automationer.</p>
<p>Tre användningsområden är vanligast:</p>
<ul>
<li><strong>Trädgården:</strong> att veta hur mycket det har regnat i veckan, förutse frost eller pausa den automatiska bevattningen. Vår <a href="/sv/blog/guide-jardin-connecte-2026">guide till den smarta trädgården</a> går igenom de scenarierna.</li>
<li><strong>Hemmet:</strong> att dra ner rulljalusierna eller fälla in markisen när det blåser upp, och styra värmen efter den verkliga utomhustemperaturen.</li>
<li><strong>Hobbyn:</strong> att följa hur lufttrycket faller inför ett åskväder och dela sina mätvärden i nätverk som Weather Underground eller Weathercloud.</li>
</ul>

<h2>Så väljer du rätt</h2>
<h3>Vad den mäter</h3>
<p>Här gör du den första gallringen. En så kallad 7-i-1-givare samlar temperatur, luftfuktighet, regn, vindhastighet, vindriktning, UV och ljus på en och samma mast. Ett modulsystem som Netatmo börjar med temperatur, luftfuktighet och lufttryck och byggs sedan ut med en regnmätare och en vindmätare som säljs separat. Är regn och vind viktiga för dig ska du alltså jämföra priset för hela paketet, inte bara för grundenheten.</p>
<h3>Luftkvaliteten inomhus</h3>
<p>Bara Netatmo i den här jämförelsen har en koldioxidgivare i inomhusmodulen. Ecowitt erbjuder givare för fina partiklar och CO2 som tillval. Vill du fördjupa dig i ämnet kan du läsa vår guide om <a href="/sv/blog/qualite-air-interieur-capteurs">luftkvalitetsmätare för inomhusbruk</a>.</p>
<h3>Uppkoppling och smarta hem</h3>
<p>Kontrollera tillverkarens app, kompatibiliteten med Apple Home, Alexa eller Google och framför allt integrationen med Home Assistant om du använder det. En <strong>lokal</strong> integration (utan omvägen via molnet) reagerar snabbare och fortsätter att fungera om internet går ner.</p>
<h3>Radioräckvidd och strömförsörjning</h3>
<p>Utomhusgivaren kommunicerar med inomhuskonsolen via radio (868 MHz i Europa för Ecowitt, Bresser och Davis). Den angivna räckvidden är uppmätt i fri sikt: väggar, häckar och tak minskar den kraftigt. När det gäller strömmen slipper du täta batteribyten med en solcellsdriven givare med reservbatterier; Netatmos utomhusmodul går däremot på två AAA-batterier.</p>
<h3>Skärmen</h3>
<p>Ecowitt, Bresser och Davis har en konsol med skärm, vilket är praktiskt när du vill se vädret med en snabb blick utan att ta fram mobilen. Netatmo har ingen skärm: allt sköts i appen.</p>

<h2>De 5 bästa smarta väderstationerna 2026</h2>

<h3>1. Ecowitt HP2551: mest komplett för pengarna</h3>
<p>Paketet <strong>Ecowitt HP2551</strong> består av wifi-konsolen HP2550 med stor TFT-färgskärm, en inomhusgivare (temperatur, luftfuktighet, lufttryck) och utomhusgivaren 7-i-1 <strong>WS69</strong>: temperatur, luftfuktighet, regnmätare med vippskål, vindhastighet och vindriktning, ljus och UV. Utomhusgivaren drivs med solenergi och har två AA-batterier i reserv.</p>
<ul>
<li><strong>Styrkor:</strong> alla viktiga mätvärden direkt ur kartongen, lättläst färgskärm, skickar data till Ecowitt, Weather Underground, Weathercloud eller WOW, officiell och lokal Ecowitt-integration i Home Assistant, mycket stort utbud av extra givare (markfukt, pool, fina partiklar, åska, vattenläckage).</li>
<li><strong>Svagheter:</strong> appen fungerar men är mindre genomarbetad än Netatmos, inget inbyggt stöd för Apple Home, rörliga delar (vindskålar, vippskål) som behöver rengöras då och då.</li>
<li><strong>Passar för:</strong> trädgårdsodlare, Home Assistant-användare och alla som vill ha en komplett station utan att behöva köpa till det ena efter det andra.</li>
</ul>

<h3>2. Netatmo Smart Weather Station: elegantast, med CO2</h3>
<p><strong>Netatmo Smart Weather Station</strong> består av två aluminiumcylindrar. Inomhusmodulen mäter temperatur, luftfuktighet, lufttryck, ljudnivå och <strong>CO2</strong> (0–5 000 ppm enligt tillverkaren); utomhusmodulen mäter temperatur och luftfuktighet, med en angiven noggrannhet på ±0,3 °C. Mätvärdena uppdateras var femte minut.</p>
<ul>
<li><strong>Styrkor:</strong> diskret design, tydlig app med historik och varningar, fungerar med <strong>Apple HomeKit</strong> och Amazon Alexa, officiell Netatmo-integration i Home Assistant (via molnet), extra inomhusmoduler för fler rum, inget abonnemang.</li>
<li><strong>Svagheter:</strong> varken regn eller vind utan Netatmo Smart Rain Gauge och Netatmo Smart Anemometer, som säljs separat; varken UV eller ljus; ingen skärm; batteridriven utomhusmodul (upp till två år enligt Netatmo).</li>
<li><strong>Passar för:</strong> dig som framför allt vill hålla koll på inomhusluften och utomhustemperaturen i ett hem med Apple Home.</li>
</ul>

<h3>3. Bresser Wi-Fi ClearView 7-i-1: allt på skärmen till ett hyggligt pris</h3>
<p><strong>Bresser Wi-Fi ClearView</strong> med givare 7-i-1 mäter vindhastighet och vindriktning, luftfuktighet, temperatur, regn, UV och ljus och skickar värdena på 868 MHz upp till 150 m i fri sikt. Konsolen med färgskärm på 21,3 cm visar aktuella värden, historik och en lokal vädertrend för de kommande 12–24 timmarna.</p>
<ul>
<li><strong>Styrkor:</strong> allt går att läsa på skärmen utan mobil, programmerbara min/max-larm och frostvarning, skickar mätvärden till Weather Underground, Weathercloud och AWEKAS, tyskt märke med stark närvaro i Europa.</li>
<li><strong>Svagheter:</strong> ingen officiell integration med smarta hem (Apple Home, Home Assistant), mindre utbud av extra givare än Ecowitt.</li>
<li><strong>Passar för:</strong> dig som vill ha en snygg och komplett station i vardagsrummet och mest läser av den på skärmen.</li>
</ul>

<h3>4. Davis Vantage Vue: den robusta favoriten bland entusiaster</h3>
<p><strong>Davis Vantage Vue</strong> har länge varit ett riktmärke bland amatörmeteorologer. Den integrerade givarenheten mäter temperatur, luftfuktighet, regn, vindhastighet och vindriktning; konsolen lägger till lufttrycket. Davis anger en radioräckvidd på upp till 300 m i fri sikt, ett uppdateringsintervall på 2,5 sekunder och en noggrannhet på ±0,5 °C för utomhustemperaturen.</p>
<ul>
<li><strong>Styrkor:</strong> robust konstruktion byggd för att hålla länge, en av de bästa radioräckvidderna, solcellsdrift med reservbatteri, stor användargemenskap och många kompatibla program.</li>
<li><strong>Svagheter:</strong> grundkonsolen är inte uppkopplad: du behöver en WeatherLink Live-gateway eller en WeatherLink Console (säljs ofta i paket) för att se mätvärdena i mobilen; varken UV eller solinstrålning på Vue (de givarna hör till serien Vantage Pro2 Plus); en klart högre prisklass.</li>
<li><strong>Passar för:</strong> krävande entusiaster, lantbruk och utsatta platser där hållbarheten går först.</li>
</ul>

<h3>5. Ecowitt Wittboy Pro HP2564: inga rörliga delar</h3>
<p><strong>Ecowitt Wittboy Pro HP2564</strong> kombinerar wifi-konsolen HP2560 med utomhusgivaren <strong>WS90</strong>, som mäter vinden med ultraljud och regnet med en piezoelektrisk givare, utöver temperatur, luftfuktighet, ljus och UV. Utan vindskålar och vippskål finns det inget som kan kärva och inga insekter som kan täppa till regnmätaren.</p>
<ul>
<li><strong>Styrkor:</strong> kräver lite skötsel, samma utbud av extra givare och samma Home Assistant-integration som övriga Ecowitt-stationer, publicering till Weather Underground och Weathercloud.</li>
<li><strong>Svagheter:</strong> dyrare än HP2551, konsolen behöver ström via USB, och en regnmätning som bygger på droppnedslag anses i regel mindre exakt än en välinstallerad regnmätare med vippskål.</li>
<li><strong>Passar för:</strong> dig som vill montera givaren på taket och sedan glömma den.</li>
</ul>

<h2>Jämförelsetabell</h2>
<table>
<thead>
<tr><th>Modell</th><th>Mätvärden utomhus</th><th>Uppkoppling</th><th>Största styrka</th><th>Bäst för</th></tr>
</thead>
<tbody>
<tr><td><strong>Ecowitt HP2551</strong></td><td>Temp., luftfuktighet, regn, vind, UV, ljus</td><td>Wifi, Ecowitt-appen, Home Assistant lokalt</td><td>Komplett och mycket utbyggbar</td><td>Trädgård, smarta hem</td></tr>
<tr><td><strong>Netatmo Smart Weather Station</strong></td><td>Temp., luftfuktighet (regn och vind som tillval)</td><td>Wifi, HomeKit, Alexa, Home Assistant</td><td>CO2 inomhus, design, app</td><td>Inomhusluft, Apple Home</td></tr>
<tr><td><strong>Bresser Wi-Fi ClearView 7-i-1</strong></td><td>Temp., luftfuktighet, regn, vind, UV, ljus</td><td>Wifi, Weather Underground, AWEKAS</td><td>Stor färgskärm</td><td>Avläsning i vardagsrummet</td></tr>
<tr><td><strong>Davis Vantage Vue</strong></td><td>Temp., luftfuktighet, regn, vind</td><td>Radio 300 m, wifi via WeatherLink</td><td>Robusthet, räckvidd</td><td>Entusiaster, lantbruk</td></tr>
<tr><td><strong>Ecowitt Wittboy Pro HP2564</strong></td><td>Temp., luftfuktighet, regn, vind, UV, ljus</td><td>Wifi, Ecowitt-appen, Home Assistant lokalt</td><td>Inga rörliga delar</td><td>Takmontering</td></tr>
</tbody>
</table>

<h2>Misstag att undvika</h2>
<ul>
<li><strong>Att sätta givaren mot en vägg eller i solen:</strong> en vägg i söderläge strålar ut värme och ger flera graders fel på temperaturen. Välj en öppen plats, helst i skugga, ungefär 1,5 m över marken för temperaturen.</li>
<li><strong>Att montera vindmätaren för lågt:</strong> i höjd med häcken bromsas vinden. Ju högre och friare givaren sitter, desto mer rättvisande blir mätningen.</li>
<li><strong>Att bara jämföra grundpriset:</strong> en modulbaserad station kan bli betydligt dyrare när regnmätaren och vindmätaren läggs till.</li>
<li><strong>Att överskatta räckvidden:</strong> den angivna räckvidden är uppmätt i fri sikt. En tjock vägg eller ett plåttak kan minska den kraftigt.</li>
<li><strong>Att glömma skötseln:</strong> löv och insekter täpper till regnmätare med vippskål. Det brukar räcka med en rengöring på våren och en på hösten.</li>
</ul>

<h2>Installation och kalibrering</h2>
<p>Fäst utomhusgivaren på en stabil mast som står i lod, och rikta den mot norr om tillverkaren kräver det för vindriktningen. Ska den sitta högt, på ett tak eller en skorsten, behöver du arbeta säkert och anlita ett proffs om det är svårt att komma åt. När stationen är på plats ställer du in det relativa lufttrycket efter din höjd över havet eller efter värdet från en närliggande officiell väderstation: utan det steget visar stationen fel lufttryck. Placera till sist inomhuskonsolen en bit från värmekällor och inom räckhåll för ditt wifi på 2,4 GHz.</p>

<h2>Vårt omdöme</h2>
<p>För de flesta hushåll har <strong>Ecowitt HP2551</strong> den bästa balansen: alla användbara mätvärden från första dagen, en lättläst skärm och lokal integration med smarta hem. <strong>Bresser Wi-Fi ClearView 7-i-1</strong> är det mest budgetvänliga alternativet för dig som mest läser av skärmen. <strong>Netatmo Smart Weather Station</strong> är rätt val om koldioxiden inomhus och Apple Home betyder mer än regn och vind. Krävande entusiaster vänder sig till <strong>Davis Vantage Vue</strong>, och den som vill ha en givare utan skötsel till <strong>Ecowitt Wittboy Pro HP2564</strong>. Hela urvalet finns på vår sida om <a href="/sv/confort-air/stations-meteo">smarta väderstationer</a>.</p>`,
    us: `<p>The best smart weather station for most homes in 2026 is the <strong>Ecowitt HP2551</strong>. Its 7-in-1 outdoor sensor measures rain, wind, UV and light right out of the box, and it connects locally to Home Assistant. If you'd rather have a sleek device that also tracks CO2 levels in your living room and works with Apple Home, the <strong>Netatmo Smart Weather Station</strong> is still the one to beat, though you'll need optional add-on modules for rain and wind.</p>
<p>This comparison draws on manufacturer specs, independent reviews from the specialist press and verified owner feedback. You'll find every model in the category on our <a href="/us/confort-air/stations-meteo">smart weather stations</a> page.</p>

<h2>What does a smart weather station do?</h2>
<p>A smart weather station records conditions <strong>right where you live</strong>, not at the nearest official station, which can be several miles away. At minimum, it measures temperature, humidity and barometric pressure; more complete models add rainfall, wind speed and direction, UV index and sunlight. The data shows up on your phone, gets archived for years and can trigger automations.</p>
<p>Most people buy one for one of three reasons:</p>
<ul>
<li><strong>The yard and garden:</strong> knowing how much rain fell this week, getting ahead of a frost or pausing your sprinklers. Our <a href="/us/blog/guide-jardin-connecte-2026">smart yard and garden guide</a> covers these setups.</li>
<li><strong>The house:</strong> lowering the shades or retracting the awning when the wind picks up, and adjusting the heat to the actual outdoor temperature.</li>
<li><strong>The hobby:</strong> watching the pressure drop ahead of a storm and sharing your readings on networks such as Weather Underground or Weathercloud.</li>
</ul>

<h2>How to choose</h2>
<h3>What it measures</h3>
<p>This is the first thing to narrow down. A "7-in-1" sensor puts temperature, humidity, rain, wind speed, wind direction, UV and light on a single mast. A modular system like Netatmo starts with temperature, humidity and pressure, then grows with a rain gauge and an anemometer sold separately. If rain and wind matter to you, compare the cost of the complete kit, not just the base unit.</p>
<h3>Indoor air quality</h3>
<p>Only the Netatmo in this roundup has a CO2 sensor built into its indoor module. Ecowitt sells particulate and CO2 sensors as add-ons. To dig deeper, see our guide to <a href="/us/blog/qualite-air-interieur-capteurs">indoor air quality monitors</a>.</p>
<h3>Connectivity and smart home support</h3>
<p>Look at the manufacturer's app, compatibility with Apple Home, Alexa or Google, and above all Home Assistant integration if that's your platform. A <strong>local</strong> integration (no round trip to the cloud) responds faster and keeps working when your internet goes down.</p>
<h3>Wireless range and power</h3>
<p>The outdoor sensor talks to the indoor console over radio (868 MHz on the European versions of Ecowitt, Bresser and Davis; other regions use a different band). Advertised range is measured in open air, and walls, hedges and roofs cut it down significantly. On the power side, a solar sensor with backup batteries means fewer battery swaps; the Netatmo outdoor module runs on two AAA batteries.</p>
<h3>The display</h3>
<p>Ecowitt, Bresser and Davis include a console with a screen, so you can check the weather at a glance without reaching for your phone. Netatmo has no screen: everything happens in the app.</p>

<h2>The 5 best smart weather stations of 2026</h2>

<h3>1. Ecowitt HP2551: the most complete for the money</h3>
<p>The <strong>Ecowitt HP2551</strong> kit pairs an HP2550 Wi-Fi console with a large color TFT screen, an indoor sensor (temperature, humidity, pressure) and the <strong>WS69</strong> 7-in-1 outdoor sensor: temperature, humidity, tipping-bucket rain gauge, wind speed and direction, light and UV. The outdoor array runs on solar power, with two AA batteries as backup.</p>
<ul>
<li><strong>Pros:</strong> every essential reading in the box, an easy-to-read color screen, uploads to Ecowitt, Weather Underground, Weathercloud or WOW, an official local Ecowitt integration in Home Assistant, and a huge range of add-on sensors (soil moisture, pool, particulates, lightning, water leak).</li>
<li><strong>Cons:</strong> the app works but is less polished than Netatmo's, there's no native Apple Home support, and the moving parts (wind cups, rain bucket) need a cleaning now and then.</li>
<li><strong>Best for:</strong> gardeners, Home Assistant users and anyone who wants a complete station without buying extras.</li>
</ul>

<h3>2. Netatmo Smart Weather Station: the sleekest, with CO2</h3>
<p>The <strong>Netatmo Smart Weather Station</strong> consists of two aluminum cylinders. The indoor module measures temperature, humidity, pressure, noise level and <strong>CO2</strong> (0 to 5,000 ppm, according to the manufacturer); the outdoor module records temperature and humidity, with a stated accuracy of ±0.5°F (±0.3°C). Readings refresh every 5 minutes.</p>
<ul>
<li><strong>Pros:</strong> low-key design, a clear app with history and alerts, <strong>Apple HomeKit</strong> and Amazon Alexa support, an official Netatmo integration in Home Assistant (via the cloud), extra indoor modules for other rooms, and no subscription.</li>
<li><strong>Cons:</strong> no rain or wind data without the Netatmo Smart Rain Gauge and Netatmo Smart Anemometer, sold separately; no UV or light sensor; no screen; a battery-powered outdoor module (up to two years, according to Netatmo).</li>
<li><strong>Best for:</strong> people who mostly want to track indoor air and outdoor temperature in an Apple Home household.</li>
</ul>

<h3>3. Bresser Wi-Fi ClearView 7-in-1: an all-in-one display at a fair price</h3>
<p>The <strong>Bresser Wi-Fi ClearView</strong> with its 7-in-1 sensor covers wind speed and direction, humidity, temperature, rain, UV and light, transmitted at 868 MHz up to 490 ft (150 m) in open air. Its 8.4-inch (21.3 cm) color console shows current conditions, history and a local 12- to 24-hour weather trend.</p>
<ul>
<li><strong>Pros:</strong> everything is readable on the screen without a phone, programmable high/low alarms and a frost alert, uploads to Weather Underground, Weathercloud and AWEKAS, and a German brand with a strong presence across Europe.</li>
<li><strong>Cons:</strong> no official smart home integration (Apple Home, Home Assistant) and a smaller lineup of add-on sensors than Ecowitt.</li>
<li><strong>Best for:</strong> people who want a complete station for the living room and mostly read it on its screen.</li>
</ul>

<h3>4. Davis Vantage Vue: built to last, for enthusiasts</h3>
<p>The <strong>Davis Vantage Vue</strong> has long been a go-to for amateur weather watchers. Its integrated sensor suite measures temperature, humidity, rain, and wind speed and direction; the console adds barometric pressure. Davis rates its wireless range at up to about 1,000 ft (300 m) in open air, with updates every 2.5 seconds and outdoor temperature accuracy of ±0.9°F (±0.5°C).</p>
<ul>
<li><strong>Pros:</strong> rugged construction designed for the long haul, some of the best wireless range in the category, solar power with battery backup, and a large community with plenty of compatible software.</li>
<li><strong>Cons:</strong> the basic console isn't connected, so you need a WeatherLink Live gateway or a WeatherLink Console (often sold as a bundle) to see your data on your phone; no UV or solar radiation sensor on the Vue (those belong to the Vantage Pro2 Plus line); and a noticeably higher price tier.</li>
<li><strong>Best for:</strong> serious hobbyists, farms and exposed sites where durability comes first.</li>
</ul>

<h3>5. Ecowitt Wittboy Pro HP2564: no moving parts</h3>
<p>The <strong>Ecowitt Wittboy Pro HP2564</strong> pairs the HP2560 Wi-Fi console with the <strong>WS90</strong> outdoor sensor, which measures wind ultrasonically and rain with a piezoelectric sensor, plus temperature, humidity, light and UV. With no wind cups or tipping bucket, there's nothing to seize up and no bugs to clog the rain gauge.</p>
<ul>
<li><strong>Pros:</strong> low maintenance, plus the same add-on sensor lineup and Home Assistant integration as other Ecowitt stations, and uploads to Weather Underground and Weathercloud.</li>
<li><strong>Cons:</strong> pricier than the HP2551, the console needs USB power, and impact-based rain measurement is generally considered less accurate than a well-installed tipping bucket.</li>
<li><strong>Best for:</strong> people who want to mount the sensor on the roof and forget about it.</li>
</ul>

<h2>Comparison table</h2>
<table>
<thead>
<tr><th>Model</th><th>Outdoor readings</th><th>Connectivity</th><th>Key strength</th><th>Best for</th></tr>
</thead>
<tbody>
<tr><td><strong>Ecowitt HP2551</strong></td><td>Temp., humidity, rain, wind, UV, light</td><td>Wi-Fi, Ecowitt app, local Home Assistant</td><td>Complete and highly expandable</td><td>Yard and garden, smart home</td></tr>
<tr><td><strong>Netatmo Smart Weather Station</strong></td><td>Temp., humidity (rain and wind optional)</td><td>Wi-Fi, HomeKit, Alexa, Home Assistant</td><td>Indoor CO2, design, app</td><td>Indoor air, Apple Home</td></tr>
<tr><td><strong>Bresser Wi-Fi ClearView 7-in-1</strong></td><td>Temp., humidity, rain, wind, UV, light</td><td>Wi-Fi, Weather Underground, AWEKAS</td><td>Large color screen</td><td>Living room display</td></tr>
<tr><td><strong>Davis Vantage Vue</strong></td><td>Temp., humidity, rain, wind</td><td>1,000 ft (300 m) radio, Wi-Fi via WeatherLink</td><td>Durability, range</td><td>Enthusiasts, farms</td></tr>
<tr><td><strong>Ecowitt Wittboy Pro HP2564</strong></td><td>Temp., humidity, rain, wind, UV, light</td><td>Wi-Fi, Ecowitt app, local Home Assistant</td><td>No moving parts</td><td>Roof mounting</td></tr>
</tbody>
</table>

<h2>Mistakes to avoid</h2>
<ul>
<li><strong>Mounting the sensor against a wall or in direct sun:</strong> a south-facing wall radiates heat and can throw off the temperature by several degrees. Pick an open spot, shaded if possible, about 5 ft (1.5 m) off the ground for temperature.</li>
<li><strong>Setting the anemometer too low:</strong> at hedge height, the wind is slowed down. The higher and more open the sensor, the more accurate the reading.</li>
<li><strong>Comparing only the base price:</strong> a modular station can cost far more once you add the rain gauge and anemometer.</li>
<li><strong>Overestimating wireless range:</strong> advertised range is measured in open air. A thick wall or a metal roof can cut it sharply.</li>
<li><strong>Skipping maintenance:</strong> leaves and bugs clog tipping-bucket rain gauges. A cleaning in spring and fall is usually enough.</li>
</ul>

<h2>Installation and calibration</h2>
<p>Mount the outdoor sensor on a sturdy, level pole and point it north if the manufacturer requires it for wind direction. For high installs on a roof or chimney, work safely and hire a pro if access is tricky. Once the station is up, set the relative pressure to your elevation or to the reading from a nearby official station: skip this step and the displayed pressure will be off. Finally, put the indoor console away from heat sources and within range of your 2.4 GHz Wi-Fi.</p>

<h2>The bottom line</h2>
<p>For most homes, the <strong>Ecowitt HP2551</strong> strikes the best balance: every useful reading from day one, an easy-to-read screen and local smart home integration. The <strong>Bresser Wi-Fi ClearView 7-in-1</strong> is the most affordable alternative if you mainly read the screen. The <strong>Netatmo Smart Weather Station</strong> wins if indoor CO2 and Apple Home matter more to you than rain and wind. Serious hobbyists will want the <strong>Davis Vantage Vue</strong>, and anyone after a maintenance-free sensor should look at the <strong>Ecowitt Wittboy Pro HP2564</strong>. The full lineup is on our <a href="/us/confort-air/stations-meteo">smart weather stations</a> page.</p>`,
    ca: `<p>The best smart weather station for most homes in 2026 is the <strong>Ecowitt HP2551</strong>: its 7-in-1 outdoor sensor measures rain, wind, UV and light right out of the box, and it connects locally to Home Assistant. If you'd rather have a stylish device that also tracks the CO2 level in your living room and works with Apple Home, the <strong>Netatmo Smart Weather Station</strong> is still the benchmark, although rain and wind readings require optional modules.</p>
<p>This comparison is based on manufacturer specifications, independent reviews from the specialist press and verified buyer reviews. You'll find every model in the category on our <a href="/ca/confort-air/stations-meteo">smart weather stations</a> page.</p>

<h2>What does a smart weather station do?</h2>
<p>A smart weather station records conditions <strong>at your home</strong>, not at the nearest official station, which may be several kilometres away. At a minimum it measures temperature, humidity and pressure; more complete models add rainfall, wind speed and direction, UV index and sunlight. Readings go to your phone, are archived for years and can trigger automations.</p>
<p>Three uses come up most often:</p>
<ul>
<li><strong>The yard and garden:</strong> knowing how much rain fell this week, seeing frost coming or pausing automatic watering. Our <a href="/ca/blog/guide-jardin-connecte-2026">smart backyard guide</a> covers these scenarios.</li>
<li><strong>The home:</strong> closing motorized shutters or retracting the awning when the wind picks up, and adjusting the heating to the actual outdoor temperature.</li>
<li><strong>The hobby:</strong> watching the pressure drop before a storm and sharing your readings on networks such as Weather Underground or Weathercloud.</li>
</ul>

<h2>How to choose</h2>
<h3>What it measures</h3>
<p>This is the first filter. A "7-in-1" sensor combines temperature, humidity, rain, wind speed, wind direction, UV and light on a single mast. A modular system like Netatmo starts with temperature, humidity and pressure, then expands with a rain gauge and an anemometer sold separately. If rain and wind matter to you, compare the price of the complete kit, not just the base unit.</p>
<h3>Indoor air quality</h3>
<p>Only the Netatmo in this comparison has a CO2 sensor in its indoor module. Ecowitt offers particulate and CO2 sensors as add-ons. To dig deeper, see our guide to <a href="/ca/blog/qualite-air-interieur-capteurs">indoor air quality monitors</a>.</p>
<h3>Connectivity and smart home</h3>
<p>Check the manufacturer's app, compatibility with Apple Home, Alexa or Google, and above all Home Assistant integration if you use it. A <strong>local</strong> integration (no round trip to the cloud) responds faster and keeps working if your internet goes down.</p>
<h3>Radio range and power</h3>
<p>The outdoor sensor talks to the indoor console by radio (868 MHz on the European versions of Ecowitt, Bresser and Davis stations). Advertised range is measured in open air: walls, hedges and roofs cut it significantly. For power, a solar sensor with backup batteries saves you frequent battery changes; the Netatmo outdoor module runs on two AAA batteries.</p>
<h3>The display</h3>
<p>Ecowitt, Bresser and Davis supply a console with a screen, handy for checking the weather at a glance without reaching for your phone. Netatmo has no screen: everything goes through the app.</p>

<h2>The 5 best smart weather stations in 2026</h2>

<h3>1. Ecowitt HP2551: the most complete for the money</h3>
<p>The <strong>Ecowitt HP2551</strong> kit pairs an HP2550 Wi-Fi console with a large colour TFT screen, an indoor sensor (temperature, humidity, pressure) and the <strong>WS69</strong> 7-in-1 outdoor sensor: temperature, humidity, tipping-bucket rain gauge, wind speed and direction, light and UV. The outdoor array is solar powered, with two AA batteries as backup.</p>
<ul>
<li><strong>Strengths:</strong> all the essential readings in the box, an easy-to-read colour screen, uploads to Ecowitt, Weather Underground, Weathercloud or WOW, an official local Ecowitt integration in Home Assistant and a very wide range of add-on sensors (soil moisture, pool, particulates, lightning, water leak).</li>
<li><strong>Limitations:</strong> a functional app that's less polished than Netatmo's, no native Apple Home support, and moving parts (wind cups, rain bucket) that need occasional cleaning.</li>
<li><strong>Best for:</strong> gardeners, Home Assistant users and anyone who wants a complete station without buying extras.</li>
</ul>

<h3>2. Netatmo Smart Weather Station: the most elegant, with CO2</h3>
<p>The <strong>Netatmo Smart Weather Station</strong> consists of two aluminum cylinders. The indoor module measures temperature, humidity, pressure, noise level and <strong>CO2</strong> (0 to 5,000 ppm according to the manufacturer); the outdoor module records temperature and humidity, with a stated accuracy of ±0.3°C. Readings update every 5 minutes.</p>
<ul>
<li><strong>Strengths:</strong> discreet design, a clear app with history and alerts, <strong>Apple HomeKit</strong> and Amazon Alexa compatibility, an official Netatmo integration in Home Assistant (via the cloud), extra indoor modules for other rooms and no subscription.</li>
<li><strong>Limitations:</strong> no rain or wind readings without the Netatmo Smart Rain Gauge and Netatmo Smart Anemometer, sold separately; no UV or light; no screen; a battery-powered outdoor module (up to two years according to Netatmo).</li>
<li><strong>Best for:</strong> people who mainly want to monitor indoor air and the outdoor temperature in an Apple Home household.</li>
</ul>

<h3>3. Bresser Wi-Fi ClearView 7-in-1: an all-in-one display at a fair price</h3>
<p>The <strong>Bresser Wi-Fi ClearView</strong> with its 7-in-1 sensor covers wind speed and direction, humidity, temperature, rain, UV and light, transmitted at 868 MHz up to 150 m in open air. Its 21.3 cm (8.4 in.) colour console shows current values, history and a local 12- to 24-hour weather trend.</p>
<ul>
<li><strong>Strengths:</strong> everything is readable on the screen without a phone, programmable min/max alarms and a frost alert, uploads to Weather Underground, Weathercloud and AWEKAS, and a German brand with a strong presence in Europe.</li>
<li><strong>Limitations:</strong> no official smart home integration (Apple Home, Home Assistant) and a smaller add-on sensor ecosystem than Ecowitt's.</li>
<li><strong>Best for:</strong> people who want a complete station for the living room and will mostly read it on its screen.</li>
</ul>

<h3>4. Davis Vantage Vue: built to last, for enthusiasts</h3>
<p>The <strong>Davis Vantage Vue</strong> has long been a reference among amateur meteorologists. Its integrated sensor suite measures temperature, humidity, rain, wind speed and direction; the console adds pressure. Davis states a radio range of up to 300 m in open air, updates every 2.5 seconds and ±0.5°C accuracy for outdoor temperature.</p>
<ul>
<li><strong>Strengths:</strong> rugged construction designed for the long haul, one of the best radio ranges, solar power with battery backup, and a large community with plenty of compatible software.</li>
<li><strong>Limitations:</strong> the basic console has no internet connection, so you need a WeatherLink Live gateway or a WeatherLink Console (often sold as a bundle) to see your data on your phone; no UV or solar radiation sensors on the Vue (those belong to the Vantage Pro2 Plus line); a noticeably higher price bracket.</li>
<li><strong>Best for:</strong> demanding enthusiasts, farms and exposed sites where durability comes first.</li>
</ul>

<h3>5. Ecowitt Wittboy Pro HP2564: no moving parts</h3>
<p>The <strong>Ecowitt Wittboy Pro HP2564</strong> pairs the HP2560 Wi-Fi console with the <strong>WS90</strong> outdoor sensor, which measures wind ultrasonically and rain with a piezoelectric sensor, plus temperature, humidity, light and UV. With no wind cups or tipping bucket, there's nothing to seize up and no insects to clog the rain gauge.</p>
<ul>
<li><strong>Strengths:</strong> low maintenance, the same add-on sensor ecosystem and Home Assistant integration as other Ecowitt stations, and uploads to Weather Underground and Weathercloud.</li>
<li><strong>Limitations:</strong> more expensive than the HP2551, a console that needs USB power, and impact-based rain measurement that's generally considered less precise than a well-installed tipping bucket.</li>
<li><strong>Best for:</strong> people who want to mount the sensor on a roof and forget about it.</li>
</ul>

<h2>Comparison table</h2>
<table>
<thead>
<tr><th>Model</th><th>Outdoor readings</th><th>Connectivity</th><th>Key strength</th><th>Best for</th></tr>
</thead>
<tbody>
<tr><td><strong>Ecowitt HP2551</strong></td><td>Temp., humidity, rain, wind, UV, light</td><td>Wi-Fi, Ecowitt app, local Home Assistant</td><td>Complete and highly expandable</td><td>Yard and garden, smart home</td></tr>
<tr><td><strong>Netatmo Smart Weather Station</strong></td><td>Temp., humidity (rain and wind optional)</td><td>Wi-Fi, HomeKit, Alexa, Home Assistant</td><td>Indoor CO2, design, app</td><td>Indoor air, Apple Home</td></tr>
<tr><td><strong>Bresser Wi-Fi ClearView 7-in-1</strong></td><td>Temp., humidity, rain, wind, UV, light</td><td>Wi-Fi, Weather Underground, AWEKAS</td><td>Large colour screen</td><td>Living-room display</td></tr>
<tr><td><strong>Davis Vantage Vue</strong></td><td>Temp., humidity, rain, wind</td><td>300 m radio, Wi-Fi via WeatherLink</td><td>Durability, range</td><td>Enthusiasts, farms</td></tr>
<tr><td><strong>Ecowitt Wittboy Pro HP2564</strong></td><td>Temp., humidity, rain, wind, UV, light</td><td>Wi-Fi, Ecowitt app, local Home Assistant</td><td>No moving parts</td><td>Roof mounting</td></tr>
</tbody>
</table>

<h2>Mistakes to avoid</h2>
<ul>
<li><strong>Mounting the sensor against a wall or in direct sun:</strong> a south-facing wall gives off heat and can throw the temperature off by several degrees. Aim for an open spot, shaded if possible, about 1.5 m (5 ft) above the ground for temperature.</li>
<li><strong>Placing the anemometer too low:</strong> at hedge height the wind is slowed down. The higher and more open the spot, the more representative the reading.</li>
<li><strong>Comparing only the base price:</strong> a modular station can cost far more once the rain gauge and anemometer are added.</li>
<li><strong>Overestimating radio range:</strong> advertised range is measured in open air. A thick wall or a metal roof can cut it sharply.</li>
<li><strong>Forgetting maintenance:</strong> leaves and insects clog tipping-bucket rain gauges. A cleaning in spring and fall is usually enough.</li>
</ul>

<h2>Installation and calibration</h2>
<p>Mount the outdoor sensor on a sturdy, level mast and point it north if the manufacturer requires it for wind direction. For high installations on a roof or chimney, work safely and hire a professional if access is tricky. Once the station is up, set the relative pressure to your altitude or to the reading of a nearby official station: skip this step and the displayed pressure will be off. Finally, place the indoor console away from heat sources and within range of your 2.4 GHz Wi-Fi.</p>

<h2>Our verdict</h2>
<p>For most households, the <strong>Ecowitt HP2551</strong> strikes the best balance: every useful reading from day one, an easy-to-read screen and local smart home integration. The <strong>Bresser Wi-Fi ClearView 7-in-1</strong> is the most affordable alternative for people who mainly read the screen. The <strong>Netatmo Smart Weather Station</strong> wins if indoor CO2 and Apple Home matter more than rain and wind. Demanding enthusiasts will look to the <strong>Davis Vantage Vue</strong>, and anyone who wants a maintenance-free sensor to the <strong>Ecowitt Wittboy Pro HP2564</strong>. The full selection is on our <a href="/ca/confort-air/stations-meteo">smart weather stations</a> page.</p>`,
  },
  faq: [
    {
      question: {
        fr: 'Quelle station météo connectée choisir pour le jardin ?',
        en: 'Which weather station should I choose for my garden?',
        de: 'Welche smarte Wetterstation eignet sich für den Garten?',
        es: '¿Qué estación meteorológica conectada elegir para el jardín?',
        it: 'Quale stazione meteo Wi-Fi scegliere per il giardino?',
        nl: 'Welk slim weerstation kies je voor de tuin?',
        pl: 'Jaką inteligentną stację pogodową wybrać do ogrodu?',
        sv: 'Vilken smart väderstation passar bäst i trädgården?',
        us: 'Which smart weather station is best for gardening?',
        ca: 'Which smart weather station is best for your yard and garden?',
      },
      answer: {
        fr: 'Une station avec pluviomètre intégré et capteurs additionnels, comme l\'Ecowitt HP2551 : elle mesure la pluie dès l\'achat et accepte des sondes d\'humidité du sol. Couplée à Home Assistant ou à un programmateur compatible, elle permet de suspendre l\'arrosage après une averse.',
        en: 'Go for a station with a built-in rain gauge and support for extra sensors, such as the Ecowitt HP2551: it measures rainfall out of the box and works with soil moisture probes. Linked to Home Assistant or a compatible watering timer, it can pause your watering after it rains.',
        de: 'Eine Station mit integriertem Regenmesser und Zusatzsensoren wie die Ecowitt HP2551: Sie misst Niederschlag ohne Zubehör und lässt sich um Bodenfeuchtesensoren erweitern. In Kombination mit Home Assistant oder einem kompatiblen Bewässerungscomputer lässt sich die Bewässerung nach einem Schauer aussetzen.',
        es: 'Una estación con pluviómetro integrado y sensores adicionales, como la Ecowitt HP2551: mide la lluvia de serie y admite sondas de humedad del suelo. Conectada a Home Assistant o a un programador de riego compatible, te permite pausar el riego después de un chaparrón.',
        it: 'Una stazione con pluviometro integrato e sensori aggiuntivi, come la Ecowitt HP2551: misura la pioggia fin dal primo giorno e accetta sensori di umidità del terreno. Abbinata a Home Assistant o a una centralina per irrigazione compatibile, ti permette di sospendere l\'irrigazione dopo un acquazzone.',
        nl: 'Een station met ingebouwde regenmeter en extra sensoren, zoals de Ecowitt HP2551: het meet de neerslag meteen, zonder extra module, en ondersteunt bodemvochtsensoren. Samen met Home Assistant of een compatibele beregeningscomputer kun je de beregening na een bui pauzeren.',
        pl: 'Najlepiej taką, która ma wbudowany deszczomierz i obsługuje dodatkowe czujniki, np. Ecowitt HP2551: mierzy opady od razu po zakupie i współpracuje z czujnikami wilgotności gleby. W połączeniu z Home Assistant lub zgodnym sterownikiem nawadniania pozwala wstrzymać podlewanie po deszczu.',
        sv: 'En station med inbyggd regnmätare och möjlighet till extra givare, som Ecowitt HP2551: den mäter regn direkt ur kartongen och kan kompletteras med givare för markfukt. Ihop med Home Assistant eller en kompatibel bevattningsdator kan den pausa bevattningen efter en regnskur.',
        us: 'Go for a station with a built-in rain gauge and room for add-on sensors, such as the Ecowitt HP2551: it measures rainfall out of the box and accepts soil moisture probes. Paired with Home Assistant or a compatible controller, it can pause your sprinklers after a shower.',
        ca: 'A station with a built-in rain gauge and add-on sensors, such as the Ecowitt HP2551: it measures rain out of the box and accepts soil moisture probes. Paired with Home Assistant or a compatible sprinkler controller, it lets you pause watering after it rains.',
      },
    },
    {
      question: {
        fr: 'Faut-il un abonnement pour une station météo connectée ?',
        en: 'Do I need a subscription for a Wi-Fi weather station?',
        de: 'Braucht man für eine smarte Wetterstation ein Abo?',
        es: '¿Hace falta una suscripción para una estación meteorológica conectada?',
        it: 'Serve un abbonamento per una stazione meteo Wi-Fi?',
        nl: 'Heb je een abonnement nodig voor een slim weerstation?',
        pl: 'Czy inteligentna stacja pogodowa wymaga abonamentu?',
        sv: 'Behöver man ett abonnemang för en smart väderstation?',
        us: 'Do you need a subscription for a smart weather station?',
        ca: 'Do smart weather stations require a subscription?',
      },
      answer: {
        fr: 'Non pour les fonctions de base. Netatmo, Ecowitt et Bresser donnent accès gratuitement aux relevés en direct et à l\'historique. Davis propose une version gratuite de WeatherLink et des formules payantes pour des fonctions avancées, comme un historique plus détaillé.',
        en: 'Not for the basics. Netatmo, Ecowitt and Bresser let you see live readings and history for free. Davis offers a free version of WeatherLink, plus paid plans for advanced features such as more detailed history.',
        de: 'Für die Grundfunktionen nicht. Netatmo, Ecowitt und Bresser bieten Live-Werte und Verlauf kostenlos. Davis bietet eine kostenlose WeatherLink-Version sowie kostenpflichtige Abos für erweiterte Funktionen wie einen detaillierteren Verlauf.',
        es: 'No para las funciones básicas. Netatmo, Ecowitt y Bresser dan acceso gratuito a los datos en directo y al historial. Davis ofrece una versión gratuita de WeatherLink y planes de pago para funciones avanzadas, como un historial más detallado.',
        it: 'No, non per le funzioni di base. Netatmo, Ecowitt e Bresser danno accesso gratuito ai dati in tempo reale e allo storico. Davis offre una versione gratuita di WeatherLink e piani a pagamento per funzioni avanzate, come uno storico più dettagliato.',
        nl: 'Nee, niet voor de basisfuncties. Netatmo, Ecowitt en Bresser geven gratis toegang tot live metingen en historische gegevens. Davis heeft een gratis versie van WeatherLink en betaalde abonnementen voor geavanceerde functies, zoals uitgebreidere historische gegevens.',
        pl: 'Do podstawowych funkcji – nie. Netatmo, Ecowitt i Bresser dają bezpłatny dostęp do bieżących odczytów i historii pomiarów. Davis oferuje darmową wersję WeatherLink oraz płatne plany z funkcjami zaawansowanymi, np. bardziej szczegółową historią.',
        sv: 'Inte för grundfunktionerna. Netatmo, Ecowitt och Bresser ger gratis tillgång till aktuella mätvärden och historik. Davis har en gratisversion av WeatherLink och betalabonnemang för avancerade funktioner, till exempel mer detaljerad historik.',
        us: 'Not for the basics. Netatmo, Ecowitt and Bresser give you free access to live readings and history. Davis offers a free version of WeatherLink plus paid plans for advanced features, such as more detailed history.',
        ca: 'Not for the basics. Netatmo, Ecowitt and Bresser give free access to live readings and history. Davis offers a free version of WeatherLink plus paid plans for advanced features such as more detailed history.',
      },
    },
    {
      question: {
        fr: 'Peut-on intégrer une station météo à Home Assistant ?',
        en: 'Can I connect a weather station to Home Assistant?',
        de: 'Lässt sich eine Wetterstation in Home Assistant einbinden?',
        es: '¿Se puede integrar una estación meteorológica en Home Assistant?',
        it: 'Si può integrare una stazione meteo in Home Assistant?',
        nl: 'Kun je een weerstation koppelen aan Home Assistant?',
        pl: 'Czy stację pogodową można zintegrować z Home Assistant?',
        sv: 'Går det att koppla en väderstation till Home Assistant?',
        us: 'Can you connect a weather station to Home Assistant?',
        ca: 'Can a weather station be integrated with Home Assistant?',
      },
      answer: {
        fr: 'Oui. Ecowitt dispose d\'une intégration officielle qui reçoit les données en local, sans cloud. Netatmo a aussi une intégration officielle, mais elle passe par le cloud. Vous pouvez ensuite automatiser : fermer les volets si le vent forcit, couper l\'arrosage après une pluie, alerter en cas de gel.',
        en: 'Yes. Ecowitt has an official integration that receives data locally, without the cloud. Netatmo also has an official integration, but it goes through the cloud. You can then set up automations: close the shutters when the wind picks up, stop watering after rain or send an alert when there\'s a risk of frost.',
        de: 'Ja. Ecowitt hat eine offizielle Integration, die Daten lokal ohne Cloud empfängt. Auch Netatmo ist offiziell integriert, allerdings über die Cloud. Damit können Sie automatisieren: Rollläden bei starkem Wind schließen, Bewässerung nach Regen stoppen, bei Frost warnen.',
        es: 'Sí. Ecowitt tiene una integración oficial que recibe los datos en local, sin pasar por la nube. Netatmo también tiene integración oficial, pero a través de la nube. A partir de ahí puedes crear automatizaciones: bajar las persianas si sube el viento, cortar el riego tras la lluvia o avisar de heladas.',
        it: 'Sì. Ecowitt ha un\'integrazione ufficiale che riceve i dati in locale, senza cloud. Anche Netatmo ha un\'integrazione ufficiale, ma passa dal cloud. Puoi poi creare automazioni: abbassare le tapparelle quando il vento rinforza, fermare l\'irrigazione dopo la pioggia, ricevere un avviso in caso di gelo.',
        nl: 'Ja. Ecowitt heeft een officiële integratie die de gegevens lokaal ontvangt, zonder cloud. Netatmo heeft ook een officiële integratie, maar die loopt via de cloud. Daarna kun je automatiseringen instellen: rolluiken sluiten als de wind aantrekt, de beregening stoppen na een bui of een melding sturen bij vorst.',
        pl: 'Tak. Ecowitt ma oficjalną integrację, która odbiera dane lokalnie, bez udziału chmury. Netatmo również ma oficjalną integrację, ale działa ona przez chmurę. Potem możesz tworzyć automatyzacje: zamykać rolety, gdy wiatr przybiera na sile, wyłączać nawadnianie po deszczu albo dostawać powiadomienia o przymrozku.',
        sv: 'Ja. Ecowitt har en officiell integration som tar emot data lokalt, utan molnet. Netatmo har också en officiell integration, men den går via molnet. Sedan kan du automatisera: dra ner rulljalusierna när det blåser upp, stänga av bevattningen efter regn och få en varning vid frost.',
        us: 'Yes. Ecowitt has an official integration that receives data locally, with no cloud involved. Netatmo also has an official integration, but it runs through the cloud. From there you can automate: lower the shades when the wind picks up, stop watering after rain, or get an alert when frost is on the way.',
        ca: 'Yes. Ecowitt has an official integration that receives data locally, without the cloud. Netatmo also has an official integration, but it goes through the cloud. You can then automate: close motorized shutters when the wind picks up, stop watering after rain, get a frost alert.',
      },
    },
    {
      question: {
        fr: 'Où installer le capteur extérieur d\'une station météo ?',
        en: 'Where should I put my weather station\'s outdoor sensor?',
        de: 'Wo montiert man den Außensensor einer Wetterstation am besten?',
        es: '¿Dónde instalar el sensor exterior de una estación meteorológica?',
        it: 'Dove installare il sensore esterno di una stazione meteo?',
        nl: 'Waar plaats je de buitensensor van een weerstation?',
        pl: 'Gdzie zamontować czujnik zewnętrzny stacji pogodowej?',
        sv: 'Var ska väderstationens utomhusgivare sitta?',
        us: 'Where should you put the outdoor sensor?',
        ca: 'Where should the outdoor sensor be installed?',
      },
      answer: {
        fr: 'Dans un endroit dégagé, loin des murs et des surfaces qui chauffent au soleil, idéalement à l\'ombre et à environ 1,5 m du sol pour la température. L\'anémomètre doit être le plus haut et le plus dégagé possible. Vérifiez aussi que la distance avec la console reste dans la portée radio.',
        en: 'Somewhere open, away from walls and surfaces that heat up in the sun, ideally in the shade and about 1.5 m off the ground for temperature readings. The anemometer should be as high and unobstructed as possible. Also make sure the sensor is within radio range of the console.',
        de: 'An einer freien Stelle, weg von Wänden und Flächen, die sich in der Sonne aufheizen. Für die Temperaturmessung idealerweise im Schatten und etwa 1,5 m über dem Boden. Der Windmesser sollte so hoch und frei wie möglich sitzen. Prüfen Sie außerdem, ob die Konsole noch in Funkreichweite liegt.',
        es: 'En un lugar despejado, lejos de paredes y superficies que se calientan al sol, a ser posible a la sombra y, para la temperatura, a 1,5 m del suelo más o menos. El anemómetro debe quedar lo más alto y despejado posible. Comprueba también que la consola quede dentro del alcance de radio del sensor.',
        it: 'In un punto libero, lontano da muri e superfici che si scaldano al sole, possibilmente all\'ombra e a circa 1,5 m da terra per la temperatura. L\'anemometro va messo il più in alto possibile, senza ostacoli intorno. Controlla anche che la console resti entro la portata radio del sensore.',
        nl: 'Op een open plek, uit de buurt van muren en oppervlakken die in de zon opwarmen, bij voorkeur in de schaduw en voor de temperatuur op ongeveer 1,5 m boven de grond. De windmeter hoort zo hoog en vrij mogelijk. Controleer ook of de afstand tot de console binnen het radiobereik blijft.',
        pl: 'W otwartym miejscu, z dala od ścian i powierzchni, które nagrzewają się w słońcu. Do pomiaru temperatury najlepsze jest miejsce zacienione, na wysokości około 1,5 m nad ziemią. Anemometr powinien stać jak najwyżej, bez przeszkód wokół. Sprawdź też, czy konsola znajdzie się w zasięgu sygnału radiowego czujnika.',
        sv: 'På en öppen plats, en bit från väggar och ytor som blir varma i solen, helst i skugga och ungefär 1,5 m över marken för temperaturen. Vindmätaren ska sitta så högt och fritt som möjligt. Kontrollera också att avståndet till konsolen ligger inom radioräckvidden.',
        us: 'In an open spot, away from walls and surfaces that heat up in the sun, ideally in the shade and about 5 ft (1.5 m) off the ground for temperature. The anemometer should be as high and unobstructed as possible. Also make sure the distance to the console stays within wireless range.',
        ca: 'In an open spot, away from walls and surfaces that heat up in the sun, ideally in the shade and about 1.5 m (5 ft) above the ground for temperature. The anemometer should be as high and unobstructed as possible. Also check that the distance to the console stays within radio range.',
      },
    },
    {
      question: {
        fr: 'Combien de temps durent les piles du capteur extérieur ?',
        en: 'How long do the batteries in the outdoor sensor last?',
        de: 'Wie lange halten die Batterien des Außensensors?',
        es: '¿Cuánto duran las pilas del sensor exterior?',
        it: 'Quanto durano le batterie del sensore esterno?',
        nl: 'Hoe lang gaan de batterijen van de buitensensor mee?',
        pl: 'Jak długo wytrzymują baterie w czujniku zewnętrznym?',
        sv: 'Hur länge räcker batterierna i utomhusgivaren?',
        us: 'How long do outdoor sensor batteries last?',
        ca: 'How long do outdoor sensor batteries last?',
      },
      answer: {
        fr: 'Le module extérieur Netatmo fonctionne avec deux piles AAA, annoncées pour durer jusqu\'à deux ans. Les capteurs Ecowitt, Bresser et Davis sont alimentés par panneau solaire avec piles ou batterie de secours : les remplacements sont donc rares, surtout dans les régions ensoleillées.',
        en: 'The Netatmo outdoor module runs on two AAA batteries, rated to last up to two years. Ecowitt, Bresser and Davis sensors are solar powered with backup batteries, so you\'ll rarely need to replace them, especially in sunny areas.',
        de: 'Das Netatmo-Außenmodul läuft mit zwei AAA-Batterien, die laut Hersteller bis zu zwei Jahre halten. Die Sensoren von Ecowitt, Bresser und Davis werden solar betrieben und haben Pufferbatterien; ein Batteriewechsel ist daher selten nötig, besonders in sonnigen Regionen.',
        es: 'El módulo exterior de Netatmo funciona con dos pilas AAA que duran hasta dos años según el fabricante. Los sensores de Ecowitt, Bresser y Davis se alimentan con panel solar y pilas o batería de respaldo, así que apenas hay que cambiarlas, sobre todo en zonas soleadas.',
        it: 'Il modulo esterno Netatmo funziona con due pile AAA che, secondo il produttore, durano fino a due anni. I sensori Ecowitt, Bresser e Davis sono alimentati da un pannello solare con pile o batteria di riserva: le sostituzioni sono quindi rare, soprattutto nelle zone soleggiate.',
        nl: 'De buitenmodule van Netatmo werkt op twee AAA-batterijen die volgens de fabrikant tot twee jaar meegaan. De sensoren van Ecowitt, Bresser en Davis werken op zonne-energie met reservebatterijen of een reserveaccu, dus je hoeft ze zelden te vervangen, zeker in zonnige streken.',
        pl: 'Zewnętrzny moduł Netatmo działa na dwóch bateriach AAA, które według producenta wystarczają nawet na dwa lata. Czujniki Ecowitt, Bresser i Davis mają panel słoneczny oraz zapasowe baterie lub akumulator, więc baterie wymienia się rzadko, zwłaszcza w słonecznych regionach.',
        sv: 'Netatmos utomhusmodul drivs av två AAA-batterier som enligt tillverkaren räcker i upp till två år. Givarna från Ecowitt, Bresser och Davis drivs med solpanel och har batterier i reserv, så batteribyten blir sällsynta, särskilt i soliga trakter.',
        us: 'The Netatmo outdoor module runs on two AAA batteries rated for up to two years. Ecowitt, Bresser and Davis sensors are solar powered with backup batteries, so you\'ll rarely replace them, especially if you live somewhere sunny.',
        ca: 'The Netatmo outdoor module runs on two AAA batteries rated for up to two years. Ecowitt, Bresser and Davis sensors are solar powered with backup batteries, so replacements are rare, especially in sunny regions.',
      },
    },
    {
      question: {
        fr: 'Pourquoi la pression affichée diffère-t-elle de la météo officielle ?',
        en: 'Why does my station show a different pressure from the official forecast?',
        de: 'Warum weicht der angezeigte Luftdruck vom offiziellen Wetterbericht ab?',
        es: '¿Por qué la presión de mi estación no coincide con la de los partes meteorológicos?',
        it: 'Perché la pressione della stazione è diversa da quella del meteo ufficiale?',
        nl: 'Waarom wijkt de getoonde luchtdruk af van het officiële weerbericht?',
        pl: 'Dlaczego ciśnienie na mojej stacji różni się od podawanego w prognozie pogody?',
        sv: 'Varför visar min väderstation ett annat lufttryck än den officiella prognosen?',
        us: 'Why doesn\'t my station\'s pressure match the official forecast?',
        ca: 'Why does my station show a different pressure from the official forecast?',
      },
      answer: {
        fr: 'Les bulletins donnent une pression ramenée au niveau de la mer, alors que votre station mesure la pression absolue à votre altitude. Réglez la pression relative dans l\'application ou sur la console, en indiquant votre altitude ou la valeur d\'une station officielle proche.',
        en: 'Weather forecasts quote pressure adjusted to sea level, whereas your station measures absolute pressure at your altitude. Set the relative pressure in the app or on the console by entering your altitude or the reading from a nearby official station.',
        de: 'Wetterberichte nennen den auf Meereshöhe reduzierten Luftdruck, Ihre Station misst dagegen den absoluten Druck auf Ihrer Höhe. Stellen Sie deshalb in der App oder an der Konsole den relativen Luftdruck ein: Geben Sie Ihre Höhe an oder übernehmen Sie den Wert einer nahen offiziellen Station.',
        es: 'Los partes meteorológicos dan la presión reducida al nivel del mar, mientras que tu estación mide la presión absoluta a tu altitud. Ajusta la presión relativa en la app o en la consola indicando tu altitud o el valor de una estación oficial cercana.',
        it: 'I bollettini indicano la pressione riportata al livello del mare, mentre la tua stazione misura la pressione assoluta alla tua altitudine. Imposta la pressione relativa nell\'app o sulla console, indicando la tua altitudine o il valore di una stazione ufficiale vicina.',
        nl: 'Weerberichten geven de luchtdruk herleid tot zeeniveau, terwijl je station de absolute druk op jouw hoogte meet. Stel de relatieve luchtdruk in via de app of de console, op basis van je hoogte of de waarde van een nabijgelegen officieel station.',
        pl: 'Prognozy podają ciśnienie zredukowane do poziomu morza, a Twoja stacja mierzy ciśnienie bezwzględne na wysokości, na której mieszkasz. Ustaw ciśnienie względne w aplikacji lub na konsoli, podając wysokość nad poziomem morza albo odczyt z pobliskiej oficjalnej stacji meteorologicznej.',
        sv: 'Väderprognoserna anger lufttrycket omräknat till havsnivå, medan din station mäter det absoluta lufttrycket på din höjd. Ställ in det relativa lufttrycket i appen eller på konsolen, utifrån din höjd över havet eller värdet från en närliggande officiell väderstation.',
        us: 'Forecasts report pressure adjusted to sea level, while your station measures absolute pressure at your elevation. Set the relative pressure in the app or on the console by entering your elevation or the reading from a nearby official station.',
        ca: 'Forecasts give pressure adjusted to sea level, while your station measures absolute pressure at your altitude. Set the relative pressure in the app or on the console, using your altitude or the reading of a nearby official station.',
      },
    },
  ],
}
