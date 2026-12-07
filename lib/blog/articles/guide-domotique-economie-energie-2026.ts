import type { BlogArticle } from '../types'

export const article: BlogArticle = {
  slug: 'guide-domotique-economie-energie-2026',
  category: 'guides',
  pillar: 'energie-domotique',
  relatedSlugs: ['thermostat-connecte-pompe-chaleur', 'comparatif-smart-plugs-mesure-energie', 'compteur-energie-connecte-comparatif'],
  datePublished: '2026-04-16',
  dateModified: '2026-10-09',
  readingTime: 8,
  images: [
    {
      src: 'https://images.unsplash.com/photo-1558089687-f282ffcbc126?w=800&q=80&auto=format&fit=crop',
      alt: {
        fr: 'Enceinte connectée et serrure connectée posées sur un meuble blanc, exemples d’équipements domotiques',
        en: 'Smart speaker and smart lock on a white cabinet, examples of smart home devices',
        de: 'Smarter Lautsprecher und Smart Lock auf einem weißen Möbelstück: Beispiele für Smart-Home-Geräte',
        es: 'Un altavoz y una cerradura inteligentes sobre un mueble blanco, ejemplos de dispositivos domóticos',
        it: 'Altoparlante intelligente e serratura smart appoggiati su un mobile bianco, esempi di dispositivi per la domotica',
        nl: 'Slimme speaker en slim slot op een wit meubel: voorbeelden van domotica in huis',
        pl: 'Inteligentny głośnik i inteligentny zamek na białej szafce – przykłady urządzeń inteligentnego domu',
        sv: 'Smart högtalare och smart lås på en vit byrå, exempel på produkter för smarta hem',
        us: 'Smart speaker and smart lock on a white cabinet, examples of smart home devices',
        ca: 'Smart speaker and smart lock on a white cabinet, examples of smart home devices',
      },
    },
  ],
  title: {
    fr: 'Domotique et économie d’énergie 2026 : le guide pour réduire sa consommation',
    en: 'Smart Home Energy Saving Guide 2026: How to Cut Your Energy Use',
    de: 'Energie sparen mit Smart Home 2026: So senken Sie Ihren Verbrauch',
    es: 'Domótica y ahorro energético 2026: guía para reducir el consumo',
    it: 'Domotica e risparmio energetico 2026: guida per ridurre i consumi',
    nl: 'Energie besparen met domotica in 2026: zo verbruik je minder',
    pl: 'Inteligentny dom a oszczędność energii 2026: poradnik, jak obniżyć zużycie',
    sv: 'Smarta hem och energibesparing 2026: så minskar du förbrukningen',
    us: 'Smart Home Energy Savings Guide 2026: Where Automation Really Pays Off',
    ca: 'Smart Home Energy Savings Guide 2026: Where Automation Really Cuts Energy Use',
  },
  excerpt: {
    fr: 'Chauffage piloté, mesure de la consommation, prises connectées, détection de présence : ce qui fait vraiment baisser les kWh, les équipements à privilégier (tado X, Netatmo, Shelly, Tapo, Aqara) et les erreurs à éviter.',
    en: 'Smart heating control, energy monitoring, smart plugs and presence detection: what really reduces your kWh, which devices to choose (tado X, Netatmo, Shelly, Tapo, Aqara) and the mistakes to avoid.',
    de: 'Smarte Heizungssteuerung, Verbrauchsmessung, WLAN-Steckdosen und Präsenzerkennung: was den Verbrauch in kWh wirklich senkt, welche Geräte sich eignen (tado X, Netatmo, Shelly, Tapo, Aqara) und welche Fehler Sie vermeiden sollten.',
    es: 'Control de la calefacción, medición del consumo, enchufes inteligentes y detección de presencia: qué reduce de verdad los kWh, qué equipos elegir (tado X, Netatmo, Shelly, Tapo, Aqara) y qué errores evitar.',
    it: 'Riscaldamento gestito dall’app, misurazione dei consumi, prese smart e sensori di presenza: cosa fa davvero scendere i kWh, quali dispositivi scegliere (tado X, Netatmo, Shelly, Tapo, Aqara) e quali errori evitare.',
    nl: 'Slimme verwarmingsregeling, verbruiksmeting, slimme stekkers en aanwezigheidsdetectie: wat echt kWh bespaart, welke apparaten je kiest (tado X, Netatmo, Shelly, Tapo, Aqara) en welke fouten je beter vermijdt.',
    pl: 'Sterowanie ogrzewaniem, pomiar zużycia energii, inteligentne gniazdka, wykrywanie obecności: co faktycznie przekłada się na mniej zużytych kWh, jakie urządzenia wybrać (tado X, Netatmo, Shelly, Tapo, Aqara) i jakich błędów unikać.',
    sv: 'Smart styrning av värmen, mätning av elförbrukningen, smarta pluggar och närvarodetektering: det här sänker faktiskt antalet kWh, produkterna att satsa på (tado X, Netatmo, Shelly, Tapo, Aqara) och misstagen att undvika.',
    us: 'Smart heating control, energy monitoring, smart plugs and presence sensors: what really cuts your kWh, which devices to pick (tado X, Netatmo, Shelly, Tapo, Aqara) and the mistakes to avoid.',
    ca: 'Smart heating control, energy monitoring, smart plugs and presence detection: what really reduces your kWh, which devices to choose (tado X, Netatmo, Shelly, Tapo, Aqara) and the mistakes to avoid.',
  },
  content: {
    fr: `<p>La domotique fait vraiment baisser la consommation d’un logement quand elle s’attaque d’abord au chauffage : un thermostat connecté ou des têtes thermostatiques pilotées pièce par pièce, comme le <strong>tado X</strong>, agissent sur le premier poste de dépense. Viennent ensuite la mesure (prises et compteurs connectés) pour repérer les gaspillages, puis quelques automatisations simples ; les gadgets qui ne pilotent ni chauffage ni appareils gourmands n’économisent presque rien.</p>
<p>Ce guide ne repose pas sur des essais maison : il compare les équipements à partir des fiches techniques des fabricants, de revues indépendantes et des retours d’acheteurs vérifiés. Les chiffres d’économie dépendent toujours de votre logement, de son isolation, de votre mode de chauffage et de vos habitudes ; nous les présentons comme des ordres de grandeur, jamais comme des promesses.</p>

<h2>Où part l’énergie d’un logement</h2>
<p>Selon Eurostat, le chauffage des pièces représente environ les deux tiers de l’énergie finale consommée par les ménages de l’Union européenne. L’eau chaude sanitaire arrive loin derrière, suivie de l’éclairage et des appareils électriques. Cette répartition donne l’ordre des priorités : un équipement qui régule mieux le chauffage aura presque toujours plus d’effet qu’une ampoule connectée.</p>
<p>L’ADEME rappelle qu’abaisser la consigne de chauffage de 1 °C réduit la consommation de chauffage d’environ 7 %. C’est exactement ce que fait un bon thermostat connecté : il baisse la température quand personne n’est là, la nuit ou dans les pièces inoccupées, sans que vous ayez à y penser. Les appareils en veille, eux, consomment peu individuellement mais en continu, d’où l’intérêt de les mesurer avant de les couper.</p>

<h2>Les critères de choix</h2>
<h3>Compatibilité avec votre chauffage</h3>
<p>C’est le premier point à vérifier. Un thermostat filaire se raccorde à une chaudière ou à une pompe à chaleur (contact sec marche/arrêt ou protocole de modulation selon les modèles) ; des têtes thermostatiques connectées se vissent sur les robinets des radiateurs à eau ; les radiateurs électriques se pilotent plutôt par fil pilote ou par des modèles connectés. Consultez l’outil de compatibilité du fabricant avant d’acheter.</p>
<h3>Protocole : Matter, Thread, Wi-Fi ou Zigbee</h3>
<p>Matter permet de faire fonctionner ensemble des appareils de marques différentes dans Apple Maison, Google Home, Amazon Alexa ou SmartThings. Thread est un réseau maillé basse consommation, adapté aux appareils sur batterie. Le Wi-Fi évite un pont mais charge le réseau domestique quand les appareils se multiplient. Pour aller plus loin, notre <a href="/fr/blog/maison-connectee-matter-thread-2026">guide Matter et Thread</a> détaille ces choix.</p>
<h3>Mesure de la consommation</h3>
<p>Une prise qui mesure la puissance instantanée et cumule les kWh vous dit combien coûte réellement un appareil. Un compteur installé dans le tableau électrique donne la vue d’ensemble du logement, y compris la production solaire éventuelle.</p>
<h3>Contrôle local et abonnement</h3>
<p>Vérifiez si les automatisations fonctionnent sans le cloud du fabricant et si certaines fonctions sont réservées à un abonnement. C’est un critère de fiabilité autant que de coût sur la durée.</p>

<h2>Les équipements à privilégier en 2026</h2>
<h3>tado Smart Radiator Thermostat X Starter Kit : le meilleur choix global</h3>
<p>Le kit de démarrage tado X associe une tête thermostatique connectée et le Bridge X, qui sert de routeur de bordure Thread. La tête est compatible Matter, s’adapte à la plupart des robinets de radiateur grâce aux adaptateurs fournis et fonctionne sur batterie rechargeable. L’ensemble se pilote depuis l’application tado ou depuis Apple Maison, Google Home et Alexa.</p>
<p><strong>Points forts :</strong> régulation pièce par pièce, installation sans outil sur les radiateurs à eau, écosystème complet (thermostat filaire, capteurs, têtes supplémentaires). <strong>Limites :</strong> la gamme X n’est pas compatible avec les anciens produits tado V3+, et certaines automatisations avancées, comme le géorepérage automatique, relèvent de l’abonnement optionnel Auto-Assist. <strong>Pour qui :</strong> les logements chauffés par radiateurs à eau qui veulent couper le chauffage dans les pièces vides.</p>
<h3>Netatmo Thermostat Intelligent : la valeur sûre pour une chaudière</h3>
<p>Le thermostat Netatmo remplace un thermostat d’ambiance classique et commande la chaudière via un relais. Sa fonction Auto-Adapt anticipe le démarrage du chauffage en tenant compte de l’isolation du logement et de la température extérieure, et l’application envoie un bilan mensuel de consommation. Il est compatible Apple HomeKit, Alexa et Google Assistant.</p>
<p><strong>Points forts :</strong> réglages simples, rapports réguliers, design discret. <strong>Limites :</strong> une seule zone de chauffage sans vannes supplémentaires, et une régulation marche/arrêt qui ne convient pas à toutes les pompes à chaleur. <strong>Pour qui :</strong> les maisons et appartements équipés d’une chaudière individuelle avec un thermostat central.</p>
<h3>TP-Link Tapo P110M : la prise de mesure la plus accessible</h3>
<p>La Tapo P110M est une prise Wi-Fi certifiée Matter qui mesure la consommation de l’appareil branché. L’application affiche l’historique en kWh et permet d’entrer le prix de votre kWh pour estimer le coût. Elle fonctionne avec Apple Maison, Alexa, Google Home et SmartThings, et son format compact libère la prise voisine.</p>
<p><strong>Points forts :</strong> Matter natif, mise en service rapide, idéale pour faire l’inventaire des appareils gourmands. <strong>Limites :</strong> Wi-Fi 2,4 GHz uniquement, fonctions avancées limitées par rapport à Shelly. <strong>Pour qui :</strong> ceux qui veulent mesurer plusieurs appareils sans dépenser beaucoup.</p>
<h3>Shelly Plug S Gen3 : la prise des utilisateurs avancés</h3>
<p>La Shelly Plug S Gen3 mesure la puissance, supporte des charges jusqu’à 2 500 W, est certifiée Matter et fonctionne sans pont. Elle se distingue par son API locale et son intégration très appréciée dans Home Assistant, ce qui permet de déclencher des automatisations sur un seuil de puissance (par exemple prévenir quand le lave-linge a terminé).</p>
<p><strong>Points forts :</strong> contrôle local, nombreuses options d’automatisation, fonction de répéteur Wi-Fi. <strong>Limites :</strong> réglages plus techniques. Vérifiez aussi le format de prise vendu pour votre pays. <strong>Pour qui :</strong> les utilisateurs de Home Assistant et ceux qui veulent des automatisations fines.</p>
<h3>Shelly Pro 3EM : la vision de toute la maison</h3>
<p>Le Shelly Pro 3EM est un compteur d’énergie sur rail DIN, avec pinces ampèremétriques, qui mesure en monophasé comme en triphasé. Il mesure dans les deux sens, consommation et production, ce qui le rend utile avec des panneaux solaires. Il existe en versions 120 A et 400 A, avec une précision annoncée de 1 %, et fonctionne en Wi-Fi ou en Ethernet, localement ou via le cloud.</p>
<p><strong>Points forts :</strong> vue complète du logement, suivi de l’autoconsommation solaire, historique stocké dans l’appareil. <strong>Limites :</strong> installation dans le tableau électrique, à confier à un électricien qualifié. <strong>Pour qui :</strong> les foyers équipés de solaire, d’une pompe à chaleur ou d’une borne de recharge. Notre <a href="/fr/blog/compteur-energie-connecte-comparatif">comparatif des compteurs d’énergie connectés</a> présente aussi les solutions sans travaux.</p>
<h3>Aqara Presence Sensor FP2 : chauffer et éclairer seulement les pièces occupées</h3>
<p>Le FP2 utilise un radar à ondes millimétriques qui détecte une présence même immobile, contrairement aux détecteurs infrarouges classiques. Il couvre jusqu’à 40 m², peut découper une pièce en 30 zones, suit plusieurs personnes et fonctionne en Wi-Fi 2,4 GHz sans hub Aqara, avec Apple Maison, Alexa, Google Home et Home Assistant.</p>
<p><strong>Points forts :</strong> détection fiable d’une personne qui lit ou travaille, zones personnalisables. <strong>Limites :</strong> alimentation par câble USB, réglage des zones à soigner. <strong>Pour qui :</strong> ceux qui veulent couper lumière et chauffage dans les pièces réellement vides.</p>

<h2>Tableau comparatif</h2>
<table>
<thead>
<tr><th>Équipement</th><th>Rôle</th><th>Connectivité</th><th>Idéal pour</th></tr>
</thead>
<tbody>
<tr><td>tado Smart Radiator Thermostat X Starter Kit</td><td>Régulation pièce par pièce</td><td>Thread, Matter (Bridge X)</td><td>Radiateurs à eau</td></tr>
<tr><td>Netatmo Thermostat Intelligent</td><td>Thermostat de chaudière</td><td>Wi-Fi, HomeKit</td><td>Chaudière individuelle</td></tr>
<tr><td>TP-Link Tapo P110M</td><td>Mesure par appareil</td><td>Wi-Fi, Matter</td><td>Inventaire des consommations</td></tr>
<tr><td>Shelly Plug S Gen3</td><td>Mesure et automatisation</td><td>Wi-Fi, Matter, Bluetooth</td><td>Home Assistant</td></tr>
<tr><td>Shelly Pro 3EM</td><td>Compteur de tout le logement</td><td>Wi-Fi, Ethernet</td><td>Solaire, pompe à chaleur</td></tr>
<tr><td>Aqara Presence Sensor FP2</td><td>Détection de présence</td><td>Wi-Fi 2,4 GHz</td><td>Pièces occupées par intermittence</td></tr>
</tbody>
</table>
<p>Retrouvez toute la sélection de <a href="/fr/energie-domotique/thermostats">thermostats connectés</a> et de <a href="/fr/energie-domotique/compteurs-energie">compteurs d’énergie</a> dans notre catalogue.</p>

<h2>Un exemple de calcul en kWh</h2>
<p>Un appareil qui consomme 10 W en permanence, comme un décodeur ou une enceinte laissés en veille, utilise 10 W × 8 760 heures, soit environ 88 kWh par an. Au tarif d’exemple de 0,25 euro par kWh (à remplacer par le prix de votre contrat), cela représente environ 22 euros par an pour un seul appareil. Une prise connectée qui coupe ces appareils la nuit et pendant vos absences en supprime une bonne partie.</p>
<p>Le même raisonnement vaut pour le chauffage : si votre logement consomme 10 000 kWh par an pour se chauffer, réduire la température moyenne de 1 °C correspond, selon le repère de l’ADEME, à environ 700 kWh de moins. Une régulation qui baisse la consigne dans les pièces vides et la nuit agit précisément sur ce levier.</p>

<h2>Les automatisations qui économisent vraiment</h2>
<ul>
<li><strong>Programme de nuit et d’absence :</strong> baisser la consigne de chauffage la nuit et en journée quand le logement est vide.</li>
<li><strong>Détection de fenêtre ouverte :</strong> couper le radiateur quand une fenêtre est ouverte pour aérer.</li>
<li><strong>Extinction groupée :</strong> une routine « Je pars » qui coupe lumières et prises des appareils en veille.</li>
<li><strong>Présence pièce par pièce :</strong> éteindre les lumières quand le capteur ne détecte plus personne.</li>
<li><strong>Solaire :</strong> lancer un appareil programmable quand la production dépasse la consommation, si vous avez des <a href="/fr/blog/balkonkraftwerk-panneau-solaire-balcon">panneaux solaires de balcon</a> ou en toiture.</li>
</ul>

<h2>Les erreurs à éviter</h2>
<ul>
<li><strong>Commencer par l’éclairage :</strong> les LED consomment déjà peu ; le gain se trouve d’abord dans le chauffage.</li>
<li><strong>Acheter sans vérifier la compatibilité :</strong> chaudière, pompe à chaleur, robinets de radiateur et format de prise doivent correspondre.</li>
<li><strong>Chauffage d’appoint</strong> : Branchez le chauffage d’appoint directement sur une prise murale, sans rallonge, multiprise ni prise connectée. Éteignez-le avant de dormir ou de quitter la pièce.</li>
<li><strong>Multiplier les applications :</strong> privilégiez Matter ou un hub central pour tout gérer au même endroit.</li>
<li><strong>Croire aux économies garanties :</strong> les pourcentages annoncés dépendent du logement ; mesurez avant et après.</li>
</ul>

<h2>Installation et sécurité</h2>
<p>Les prises connectées et les têtes thermostatiques s’installent sans outil. En revanche, un thermostat filaire raccordé à la chaudière et un compteur placé dans le tableau électrique impliquent d’intervenir sur une installation électrique : coupez l’alimentation et, en cas de doute, faites appel à un électricien qualifié. Ne branchez jamais un appareil dont la puissance dépasse celle supportée par la prise connectée, et évitez les multiprises en cascade.</p>

<h2>Notre verdict</h2>
<p>Pour la plupart des logements chauffés par radiateurs à eau, le <strong>tado Smart Radiator Thermostat X Starter Kit</strong> est le point de départ le plus efficace, car il agit sur le premier poste de consommation. Avec une chaudière et un seul thermostat central, le <strong>Netatmo Thermostat Intelligent</strong> reste un choix simple et fiable. Pour mesurer à petit budget, la <strong>Tapo P110M</strong> est la plus accessible, la <strong>Shelly Plug S Gen3</strong> la plus souple, et le <strong>Shelly Pro 3EM</strong> donne la vue complète du logement, surtout avec du solaire. Pour approfondir le chauffage, lisez notre guide <a href="/fr/blog/thermostat-connecte-pompe-chaleur">thermostat connecté et pompe à chaleur</a>.</p>`,

    en: `<p>Smart home tech genuinely cuts energy use when it tackles heating first: a smart thermostat, or smart radiator thermostats controlled room by room such as the <strong>tado X</strong>, go after the biggest part of your bill. Next comes monitoring (smart plugs and energy monitors) to spot waste, then a few simple automations; gadgets that control neither your heating nor power-hungry appliances save almost nothing.</p>
<p>We don’t test products ourselves: this guide compares devices using manufacturer specifications, independent reviews and verified buyer feedback. Savings always depend on your home, its insulation, your heating system and your habits, so treat our figures as ballpark estimates, never as promises.</p>

<h2>Where a home’s energy goes</h2>
<p>According to Eurostat, space heating accounts for roughly two-thirds of the final energy used by households in the European Union. Hot water comes a distant second, followed by lighting and appliances. That split sets the priorities: a device that controls your heating better will almost always do more than a smart bulb.</p>
<p>The French energy agency ADEME estimates that turning your thermostat down by 1°C cuts heating consumption by about 7%. That is exactly what a good smart thermostat does: it lowers the temperature when nobody is home, at night or in empty rooms, without you having to think about it. Devices on standby use little power individually, but they draw it around the clock, which is why it pays to measure them before switching them off.</p>

<h2>How to choose</h2>
<h3>Compatibility with your heating</h3>
<p>Check this first. A wired thermostat connects to a boiler or heat pump (via an on/off volt-free contact or a modulating protocol, depending on the model); smart radiator thermostats screw onto the valves of central heating radiators; electric radiators are controlled either by pilot wire (fil pilote, a control system specific to France) or by being smart models in their own right. Use the manufacturer’s compatibility checker before you buy.</p>
<h3>Protocol: Matter, Thread, Wi-Fi or Zigbee</h3>
<p>Matter lets devices from different brands work together in Apple Home, Google Home, Amazon Alexa or SmartThings. Thread is a low-power mesh network suited to battery-powered devices. Wi-Fi needs no bridge, but it puts more load on your home network as you add devices. Our <a href="/en/blog/maison-connectee-matter-thread-2026">Matter and Thread guide</a> explains these choices in detail.</p>
<h3>Energy monitoring</h3>
<p>A plug that shows live power draw and adds up the kWh tells you what an appliance really costs to run. A monitor fitted in the consumer unit gives you the whole-home picture, including any solar generation.</p>
<h3>Local control and subscriptions</h3>
<p>Check whether automations run without the manufacturer’s cloud and whether any features are locked behind a subscription. It matters for reliability as much as for long-term cost.</p>

<h2>Our top picks for 2026</h2>
<h3>tado Smart Radiator Thermostat X Starter Kit: best overall</h3>
<p>The tado X starter kit pairs a smart radiator thermostat with the Bridge X, which acts as a Thread border router. The thermostat is Matter compatible, fits most radiator valves with the supplied adapters and runs on a rechargeable battery. You can control everything from the tado app or from Apple Home, Google Home and Alexa.</p>
<p><strong>Pros:</strong> room-by-room control, tool-free fitting on central heating radiators, a complete ecosystem (wired thermostat, sensors, extra radiator thermostats). <strong>Cons:</strong> the X range is not compatible with older tado V3+ products, and some advanced automations, such as automatic geofencing, are part of the optional Auto-Assist subscription. <strong>Best for:</strong> homes with central heating radiators that want to stop heating empty rooms.</p>
<h3>Netatmo Smart Thermostat: the safe bet for a boiler</h3>
<p>The Netatmo thermostat replaces a standard room thermostat and switches the boiler via a relay. Its Auto-Adapt feature works out when to start heating, taking into account your home’s insulation and the outdoor temperature, and the app sends you a monthly energy report. It works with Apple HomeKit, Alexa and Google Assistant.</p>
<p><strong>Pros:</strong> simple settings, regular reports, discreet design. <strong>Cons:</strong> a single heating zone unless you add extra radiator valves, and on/off control that doesn’t suit every heat pump. <strong>Best for:</strong> houses and flats with their own boiler and a single central thermostat.</p>
<h3>TP-Link Tapo P110M: the most affordable energy-monitoring plug</h3>
<p>The Tapo P110M is a Matter-certified Wi-Fi smart plug that measures the energy use of whatever is plugged into it. The app shows your kWh history and lets you enter your unit rate to estimate the cost. It works with Apple Home, Alexa, Google Home and SmartThings, and its compact shape leaves the neighbouring socket free.</p>
<p><strong>Pros:</strong> native Matter, quick to set up, ideal for tracking down power-hungry appliances. <strong>Cons:</strong> 2.4 GHz Wi-Fi only, fewer advanced features than Shelly. <strong>Best for:</strong> anyone who wants to monitor several appliances without spending much.</p>
<h3>Shelly Plug S Gen3: the plug for advanced users</h3>
<p>The Shelly Plug S Gen3 monitors power, handles loads of up to 2,500 W, is Matter certified and needs no hub. It stands out for its local API and its popular Home Assistant integration, which lets you trigger automations at a power threshold (for example, a notification when the washing machine has finished).</p>
<p><strong>Pros:</strong> local control, plenty of automation options, doubles as a Wi-Fi range extender. <strong>Cons:</strong> more technical to set up. Also check that you’re buying the plug type for your country. <strong>Best for:</strong> Home Assistant users and anyone who wants fine-grained automations.</p>
<h3>Shelly Pro 3EM: the whole-home view</h3>
<p>The Shelly Pro 3EM is a DIN-rail energy meter with current clamps that works on both single-phase and three-phase supplies. It measures in both directions, consumption and generation, which makes it useful if you have solar panels. It comes in 120 A and 400 A versions, with a claimed accuracy of 1%, and connects over Wi-Fi or Ethernet, locally or through the cloud.</p>
<p><strong>Pros:</strong> complete view of the home, solar self-consumption tracking, history stored on the device. <strong>Cons:</strong> it’s fitted in the consumer unit, which is a job for a qualified electrician. <strong>Best for:</strong> homes with solar panels, a heat pump or an EV charger. Our <a href="/en/blog/compteur-energie-connecte-comparatif">home energy monitor comparison</a> also covers options that need no wiring work.</p>
<h3>Aqara Presence Sensor FP2: heat and light only the rooms in use</h3>
<p>The FP2 uses millimetre-wave radar, which detects people even when they are sitting still, unlike conventional PIR motion sensors. It covers up to 40 m², can split a room into 30 zones, tracks several people and runs on 2.4 GHz Wi-Fi without an Aqara hub, with Apple Home, Alexa, Google Home and Home Assistant.</p>
<p><strong>Pros:</strong> reliably detects someone reading or working, customisable zones. <strong>Cons:</strong> powered by a USB cable, and the zones take some care to set up. <strong>Best for:</strong> anyone who wants lights and heating off in rooms that are genuinely empty.</p>

<h2>Comparison table</h2>
<table>
<thead>
<tr><th>Device</th><th>Role</th><th>Connectivity</th><th>Best for</th></tr>
</thead>
<tbody>
<tr><td>tado Smart Radiator Thermostat X Starter Kit</td><td>Room-by-room control</td><td>Thread, Matter (Bridge X)</td><td>Central heating radiators</td></tr>
<tr><td>Netatmo Smart Thermostat</td><td>Boiler thermostat</td><td>Wi-Fi, HomeKit</td><td>Homes with their own boiler</td></tr>
<tr><td>TP-Link Tapo P110M</td><td>Per-appliance monitoring</td><td>Wi-Fi, Matter</td><td>Finding what uses the most</td></tr>
<tr><td>Shelly Plug S Gen3</td><td>Monitoring and automation</td><td>Wi-Fi, Matter, Bluetooth</td><td>Home Assistant</td></tr>
<tr><td>Shelly Pro 3EM</td><td>Whole-home meter</td><td>Wi-Fi, Ethernet</td><td>Solar, heat pumps</td></tr>
<tr><td>Aqara Presence Sensor FP2</td><td>Presence detection</td><td>2.4 GHz Wi-Fi</td><td>Rooms used on and off</td></tr>
</tbody>
</table>
<p>Browse our full selection of <a href="/en/energie-domotique/thermostats">smart thermostats</a> and <a href="/en/energie-domotique/compteurs-energie">energy monitors</a>.</p>

<h2>A worked example in kWh</h2>
<p>A device drawing 10 W around the clock, such as a set-top box or speaker left on standby, uses 10 W × 8,760 hours, or about 88 kWh a year. At an example rate of €0.25/kWh (swap in the unit rate on your own bill), that comes to about €22 a year for a single device. A smart plug that switches these devices off overnight and while you’re out removes a good chunk of that.</p>
<p>The same logic applies to heating: if your home uses 10,000 kWh a year for heating, turning the average temperature down by 1°C saves about 700 kWh, going by ADEME’s rule of thumb. Heating controls that turn the temperature down in empty rooms and overnight act directly on this.</p>

<h2>Automations that really save energy</h2>
<ul>
<li><strong>Night and away schedule:</strong> turn the heating down at night and during the day when nobody is home.</li>
<li><strong>Open-window detection:</strong> turn the radiator off while a window is open to air the room.</li>
<li><strong>One-tap switch-off:</strong> a “Leaving home” routine that turns off the lights and the plugs of devices left on standby.</li>
<li><strong>Room-by-room presence:</strong> switch off the lights when the sensor stops detecting anyone.</li>
<li><strong>Solar:</strong> start an appliance on a timer when you’re generating more than you’re using, if you have <a href="/en/blog/balkonkraftwerk-panneau-solaire-balcon">plug-in solar panels</a> or a rooftop system.</li>
</ul>

<h2>Mistakes to avoid</h2>
<ul>
<li><strong>Starting with lighting:</strong> LEDs already use little power; the real gains are in heating.</li>
<li><strong>Buying without checking compatibility:</strong> your boiler, heat pump, radiator valves and plug type all need to match.</li>
<li><strong>Portable heaters</strong>: Plug a portable heater directly into a wall socket, without an extension lead, multiway adaptor or smart plug. Switch it off before going to sleep or leaving the room.</li>
<li><strong>Juggling multiple apps:</strong> go for Matter or a central hub to manage everything in one place.</li>
<li><strong>Believing in guaranteed savings:</strong> advertised percentages depend on the home, so measure before and after.</li>
</ul>

<h2>Installation and safety</h2>
<p>Smart plugs and smart radiator thermostats fit without tools. A wired thermostat connected to the boiler or a meter fitted in the consumer unit, however, means working on your electrics: switch off the power and, if you’re in any doubt, call a qualified electrician. Never plug in an appliance that draws more power than the smart plug is rated for, and avoid daisy-chaining extension leads.</p>

<h2>Our verdict</h2>
<p>For most homes with central heating radiators, the <strong>tado Smart Radiator Thermostat X Starter Kit</strong> is the most effective place to start, because it tackles your biggest energy use. With a boiler and a single central thermostat, the <strong>Netatmo Smart Thermostat</strong> remains a simple, reliable choice. For monitoring on a budget, the <strong>Tapo P110M</strong> is the most affordable, the <strong>Shelly Plug S Gen3</strong> the most flexible, and the <strong>Shelly Pro 3EM</strong> gives you the complete picture of your home, especially with solar. For more on heating, read our <a href="/en/blog/thermostat-connecte-pompe-chaleur">smart thermostat and heat pump guide</a>.</p>`,

    de: `<p>Ein Smart Home senkt den Energieverbrauch spürbar, wenn Sie zuerst die Heizung angehen: Ein smartes Thermostat oder raumweise gesteuerte Heizkörperthermostate wie das <strong>tado X</strong> setzen beim größten Kostenposten an. Danach folgen die Messung (WLAN-Steckdosen und Energiezähler), um Verschwendung aufzuspüren, und einige einfache Automatisierungen. Gadgets, die weder die Heizung noch Stromfresser steuern, sparen kaum etwas.</p>
<p>Dieser Ratgeber stützt sich auf Herstellerangaben, veröffentlichte unabhängige Testberichte und verifizierte Käuferbewertungen. Home Nura testet Geräte nicht selbst. Wie viel Sie sparen, hängt immer von Ihrer Wohnung, der Dämmung, der Heizung und Ihren Gewohnheiten ab. Unsere Zahlen sind deshalb Größenordnungen, keine Versprechen.</p>

<h2>Wohin die Energie im Haushalt fließt</h2>
<p>Laut Eurostat entfallen in der Europäischen Union rund zwei Drittel des Endenergieverbrauchs der Haushalte auf die Raumheizung. Warmwasser folgt mit großem Abstand, danach Beleuchtung und Elektrogeräte. Daraus ergeben sich die Prioritäten: Ein Gerät, das die Heizung besser regelt, bringt fast immer mehr als eine smarte Glühbirne.</p>
<p>Die französische Energieagentur ADEME schätzt, dass jedes Grad weniger Raumtemperatur den Heizverbrauch um etwa 7 % senkt. Genau das leistet ein gutes smartes Thermostat: Es senkt die Temperatur, wenn niemand zu Hause ist, nachts oder in leeren Räumen, ohne dass Sie daran denken müssen. Geräte im Standby verbrauchen einzeln wenig, aber rund um die Uhr. Deshalb lohnt es sich, sie zu messen, bevor Sie sie abschalten.</p>

<h2>Die wichtigsten Kaufkriterien</h2>
<h3>Kompatibilität mit Ihrer Heizung</h3>
<p>Das sollten Sie zuerst prüfen. Ein fest verdrahtetes Thermostat wird an Heizkessel oder Wärmepumpe angeschlossen (je nach Modell über einen potenzialfreien Ein/Aus-Kontakt oder ein modulierendes Protokoll). Smarte Heizkörperthermostate schrauben Sie auf die Ventile wassergeführter Heizkörper. Elektroheizungen steuern Sie eher über Modelle mit eigener App oder über eine separate Steuerung. Nutzen Sie vor dem Kauf den Kompatibilitätscheck des Herstellers.</p>
<h3>Protokoll: Matter, Thread, WLAN oder Zigbee</h3>
<p>Matter lässt Geräte verschiedener Marken in Apple Home, Google Home, Amazon Alexa oder SmartThings zusammenarbeiten. Thread ist ein stromsparendes Mesh-Netz für batteriebetriebene Geräte. WLAN braucht keine Bridge, belastet aber das Heimnetz, wenn viele Geräte dazukommen. Unser <a href="/de/blog/maison-connectee-matter-thread-2026">Ratgeber zu Matter und Thread</a> erklärt die Unterschiede.</p>
<h3>Verbrauchsmessung</h3>
<p>Eine Steckdose, die die aktuelle Leistung misst und die kWh aufaddiert, zeigt, was ein Gerät wirklich kostet. Ein Energiezähler im Sicherungskasten liefert den Überblick über das ganze Haus, einschließlich einer Solaranlage, falls vorhanden.</p>
<h3>Lokale Steuerung und Abo</h3>
<p>Prüfen Sie, ob Automatisierungen ohne die Cloud des Herstellers laufen und ob Funktionen an ein Abo gebunden sind. Das betrifft die Zuverlässigkeit ebenso wie die Kosten auf Dauer.</p>

<h2>Diese Geräte lohnen sich 2026</h2>
<h3>tado Smart Radiator Thermostat X Starter Kit: insgesamt die beste Wahl</h3>
<p>Das tado X Starter Kit kombiniert ein smartes Heizkörperthermostat mit der Bridge X, die als Thread-Border-Router dient. Das Thermostat ist Matter-kompatibel, passt dank der mitgelieferten Adapter auf die meisten Ventile und hat einen wiederaufladbaren Akku. Gesteuert wird über die tado-App oder über Apple Home, Google Home und Alexa.</p>
<p><strong>Stärken:</strong> Regelung Raum für Raum, Montage ohne Werkzeug an wassergeführten Heizkörpern, vollständiges Ökosystem (verdrahtetes Thermostat, Sensoren, weitere Thermostate). <strong>Schwächen:</strong> Die X-Linie ist nicht mit älteren tado-V3+-Produkten kompatibel, und manche erweiterten Automatisierungen wie automatisches Geofencing gehören zum optionalen Auto-Assist-Abo. <strong>Für wen:</strong> wer wassergeführte Heizkörper hat und leere Räume nicht mehr mitheizen will.</p>
<h3>Netatmo Smartes Thermostat: die sichere Wahl für den Heizkessel</h3>
<p>Das Netatmo-Thermostat ersetzt ein klassisches Raumthermostat und schaltet den Heizkessel über ein Relais. Die Funktion Auto-Adapt berechnet den Heizbeginn anhand der Gebäudedämmung und der Außentemperatur, und die App schickt einen monatlichen Verbrauchsbericht. Es funktioniert mit Apple HomeKit, Alexa und Google Assistant.</p>
<p><strong>Stärken:</strong> einfache Einstellungen, regelmäßige Berichte, dezentes Design. <strong>Schwächen:</strong> ohne zusätzliche Heizkörperventile nur eine Heizzone, und die Ein/Aus-Regelung passt nicht zu jeder Wärmepumpe. <strong>Für wen:</strong> Häuser und Wohnungen mit eigenem Heizkessel und zentralem Raumthermostat.</p>
<h3>TP-Link Tapo P110M: der einfache Einstieg in die Strommessung</h3>
<p>Die Tapo P110M ist eine Matter-zertifizierte WLAN-Steckdose, die den Verbrauch des angeschlossenen Geräts misst. Die App zeigt den Verlauf in kWh; wenn Sie Ihren Strompreis eingeben, schätzt sie auch die Kosten. Sie arbeitet mit Apple Home, Alexa, Google Home und SmartThings, und dank kompakter Bauform bleibt die Nachbarsteckdose frei.</p>
<p><strong>Stärken:</strong> Matter direkt integriert, schnell eingerichtet, ideal, um Stromfresser aufzuspüren. <strong>Schwächen:</strong> nur 2,4-GHz-WLAN, weniger Profifunktionen als Shelly. <strong>Für wen:</strong> alle, die mehrere Geräte mit kleinem Budget messen wollen.</p>
<h3>Shelly Plug S Gen3: die Steckdose für Fortgeschrittene</h3>
<p>Die Shelly Plug S Gen3 misst die Leistung, verkraftet Lasten bis 2.500 W, ist Matter-zertifiziert und braucht keinen Hub. Sie zeichnet sich durch ihre lokale API und die sehr beliebte Home-Assistant-Integration aus: Damit lassen sich Automatisierungen an Leistungsschwellen knüpfen (etwa eine Meldung, wenn die Waschmaschine fertig ist).</p>
<p><strong>Stärken:</strong> lokale Steuerung, viele Automatisierungsmöglichkeiten, WLAN-Repeater-Funktion. <strong>Schwächen:</strong> technischere Einrichtung. Achten Sie außerdem auf die Steckerversion für Ihr Land. <strong>Für wen:</strong> Home-Assistant-Nutzer und alle, die Automatisierungen genau einstellen möchten.</p>
<h3>Shelly Pro 3EM: der Blick aufs ganze Haus</h3>
<p>Der Shelly Pro 3EM ist ein Energiezähler für die Hutschiene mit Klappwandlern, der ein- und dreiphasig misst. Er erfasst beide Richtungen, also Verbrauch und Erzeugung, und eignet sich daher für Photovoltaik. Es gibt ihn als 120-A- und als 400-A-Version mit einer angegebenen Genauigkeit von 1 %; er verbindet sich per WLAN oder Ethernet und arbeitet lokal oder über die Cloud.</p>
<p><strong>Stärken:</strong> Gesamtüberblick, Erfassung des Solar-Eigenverbrauchs, Verlauf im Gerät gespeichert. <strong>Schwächen:</strong> Der Einbau in den Sicherungskasten gehört in die Hände einer Elektrofachkraft. <strong>Für wen:</strong> Haushalte mit Solaranlage, Wärmepumpe oder Wallbox. Unser <a href="/de/blog/compteur-energie-connecte-comparatif">Vergleich smarter Energiezähler</a> zeigt auch Lösungen ohne Elektroarbeiten.</p>
<h3>Aqara Presence Sensor FP2: Heizung und Licht nur in genutzten Räumen</h3>
<p>Anders als klassische Infrarot-Bewegungsmelder arbeitet der FP2 mit Millimeterwellen-Radar und erkennt Personen auch, wenn sie stillsitzen. Er deckt bis zu 40 m² ab, teilt einen Raum in bis zu 30 Zonen, erfasst mehrere Personen und funktioniert über 2,4-GHz-WLAN ohne Aqara-Hub und arbeitet mit Apple Home, Alexa, Google Home und Home Assistant zusammen.</p>
<p><strong>Stärken:</strong> zuverlässige Erkennung von lesenden oder arbeitenden Personen, frei definierbare Zonen. <strong>Schwächen:</strong> Stromversorgung per USB-Kabel, die Zonen wollen sorgfältig eingerichtet sein. <strong>Für wen:</strong> alle, die Licht und Heizung in wirklich leeren Räumen abschalten wollen.</p>

<h2>Vergleichstabelle</h2>
<table>
<thead>
<tr><th>Gerät</th><th>Aufgabe</th><th>Verbindung</th><th>Ideal für</th></tr>
</thead>
<tbody>
<tr><td>tado Smart Radiator Thermostat X Starter Kit</td><td>Raumweise Regelung</td><td>Thread, Matter (Bridge X)</td><td>Wassergeführte Heizkörper</td></tr>
<tr><td>Netatmo Smartes Thermostat</td><td>Thermostat für den Heizkessel</td><td>WLAN, HomeKit</td><td>Eigener Heizkessel</td></tr>
<tr><td>TP-Link Tapo P110M</td><td>Messung pro Gerät</td><td>WLAN, Matter</td><td>Verbrauchsanalyse</td></tr>
<tr><td>Shelly Plug S Gen3</td><td>Messung und Automatisierung</td><td>WLAN, Matter, Bluetooth</td><td>Home Assistant</td></tr>
<tr><td>Shelly Pro 3EM</td><td>Energiezähler fürs ganze Haus</td><td>WLAN, Ethernet</td><td>Photovoltaik, Wärmepumpe</td></tr>
<tr><td>Aqara Presence Sensor FP2</td><td>Präsenzerkennung</td><td>2,4-GHz-WLAN</td><td>Zeitweise genutzte Räume</td></tr>
</tbody>
</table>
<p>Die ganze Auswahl an <a href="/de/energie-domotique/thermostats">smarten Thermostaten</a> und <a href="/de/energie-domotique/compteurs-energie">Energiezählern</a> finden Sie in unserem Katalog.</p>

<h2>Ein Rechenbeispiel in kWh</h2>
<p>Ein Gerät, das rund um die Uhr 10 W zieht, etwa ein TV-Receiver oder ein Lautsprecher im Standby, verbraucht 10 W × 8.760 Stunden, also rund 88 kWh pro Jahr. Bei einem Beispieltarif von 0,25 € pro kWh (setzen Sie Ihren eigenen Tarif ein) sind das etwa 22 € pro Jahr für ein einziges Gerät. Eine WLAN-Steckdose, die solche Geräte nachts und bei Abwesenheit abschaltet, spart einen guten Teil davon.</p>
<p>Bei der Heizung ist es genauso: Braucht Ihre Wohnung 10.000 kWh Heizenergie pro Jahr, spart 1 °C weniger im Durchschnitt nach der Faustregel der ADEME rund 700 kWh. Eine Regelung, die die Solltemperatur nachts und in leeren Räumen senkt, setzt genau hier an.</p>

<h2>Automatisierungen, die wirklich sparen</h2>
<ul>
<li><strong>Nacht- und Abwesenheitsprogramm:</strong> Solltemperatur nachts und tagsüber bei leerer Wohnung absenken.</li>
<li><strong>Fenster-offen-Erkennung:</strong> Heizkörper abschalten, solange zum Lüften ein Fenster offen ist.</li>
<li><strong>Gruppenabschaltung:</strong> eine Routine „Ich gehe“, die Licht und die Steckdosen von Standby-Geräten ausschaltet.</li>
<li><strong>Anwesenheit pro Raum:</strong> Licht ausschalten, wenn der Sensor niemanden mehr erkennt.</li>
<li><strong>Solarstrom:</strong> ein Gerät mit Startzeitwahl einschalten, wenn die Anlage mehr erzeugt, als Sie gerade verbrauchen, etwa mit einem <a href="/de/blog/balkonkraftwerk-panneau-solaire-balcon">Balkonkraftwerk</a> oder einer Dachanlage.</li>
</ul>

<h2>Fehler, die Sie vermeiden sollten</h2>
<ul>
<li><strong>Mit der Beleuchtung anfangen:</strong> LEDs verbrauchen bereits wenig; das größte Potenzial steckt in der Heizung.</li>
<li><strong>Ohne Kompatibilitätsprüfung kaufen:</strong> Heizkessel, Wärmepumpe, Heizkörperventile und Steckerformat müssen passen.</li>
<li><strong>Mobile Heizgeräte</strong>: Schließen Sie ein mobiles Heizgerät direkt an eine Wandsteckdose an, ohne Verlängerungskabel, Steckdosenleiste oder WLAN-Zwischenstecker. Schalten Sie es aus, bevor Sie schlafen gehen oder den Raum verlassen.</li>
<li><strong>Zu viele Apps:</strong> Setzen Sie auf Matter oder eine zentrale Steuerung, um alles an einem Ort zu verwalten.</li>
<li><strong>An garantierte Einsparungen glauben:</strong> Prozentangaben hängen von der Wohnung ab; messen Sie vorher und nachher.</li>
</ul>

<h2>Installation und Sicherheit</h2>
<p>WLAN-Steckdosen und Heizkörperthermostate lassen sich ohne Werkzeug montieren. Ein fest verdrahtetes Thermostat am Heizkessel oder ein Energiezähler im Sicherungskasten bedeuten dagegen Arbeiten an der Elektroinstallation: Schalten Sie den Strom ab und beauftragen Sie im Zweifel eine Elektrofachkraft. Schließen Sie nie ein Gerät an, dessen Leistung die zulässige Last der WLAN-Steckdose übersteigt, und vermeiden Sie hintereinandergesteckte Mehrfachsteckdosen.</p>

<h2>Unser Fazit</h2>
<p>Für die meisten Wohnungen mit wassergeführten Heizkörpern ist das <strong>tado Smart Radiator Thermostat X Starter Kit</strong> der wirksamste Einstieg, weil es beim größten Verbrauchsposten ansetzt. Mit Heizkessel und einem zentralen Thermostat bleibt das <strong>Netatmo Smartes Thermostat</strong> eine einfache, zuverlässige Wahl. Wer mit kleinem Budget messen will, ist mit der <strong>Tapo P110M</strong> am einfachsten bedient, die <strong>Shelly Plug S Gen3</strong> ist am flexibelsten, und der <strong>Shelly Pro 3EM</strong> liefert das Gesamtbild, besonders mit Solaranlage. Mehr zur Heizung lesen Sie in unserem Ratgeber <a href="/de/blog/thermostat-connecte-pompe-chaleur">smartes Thermostat und Wärmepumpe</a>.</p>`,

    es: `<p>La domótica baja de verdad el consumo de una vivienda cuando empieza por la calefacción: un termostato inteligente o unos cabezales termostáticos que se controlan habitación por habitación, como el <strong>tado X</strong>, actúan sobre la partida más grande de la factura. Después viene la medición (enchufes y medidores inteligentes) para localizar el despilfarro y, por último, unas cuantas automatizaciones sencillas; los gadgets que no controlan ni la calefacción ni los aparatos que más gastan apenas ahorran nada.</p>
<p>Esta guía no se basa en pruebas propias: compara los equipos a partir de las fichas técnicas de los fabricantes, de análisis independientes y de opiniones verificadas de compradores. El ahorro depende siempre de tu vivienda, de su aislamiento, de tu sistema de calefacción y de tus hábitos; por eso damos las cifras como órdenes de magnitud, nunca como promesas.</p>

<h2>En qué se va la energía de una vivienda</h2>
<p>Según Eurostat, la calefacción supone aproximadamente dos tercios de la energía final que consumen los hogares de la Unión Europea. El agua caliente sanitaria queda muy por detrás, seguida de la iluminación y los electrodomésticos. Ese reparto marca las prioridades: un equipo que regula mejor la calefacción casi siempre tendrá más efecto que una bombilla inteligente.</p>
<p>La ADEME, la agencia francesa de la energía, calcula que bajar 1 °C la temperatura de la calefacción reduce su consumo en torno a un 7 %. Es justo lo que hace un buen termostato inteligente: baja la temperatura cuando no hay nadie, por la noche o en las habitaciones que no se usan, sin que tengas que acordarte. Los aparatos en espera, en cambio, gastan poco cada uno, pero no paran nunca; por eso merece la pena medirlos antes de desconectarlos.</p>

<h2>Cómo elegir</h2>
<h3>Compatibilidad con tu calefacción</h3>
<p>Es lo primero que hay que comprobar. Un termostato cableado se conecta a una caldera o a una bomba de calor (contacto seco de encendido/apagado o protocolo de modulación, según el modelo); los cabezales termostáticos inteligentes se enroscan en las válvulas de los radiadores de agua; los radiadores eléctricos, en cambio, se controlan sobre todo eligiendo modelos con wifi (en Francia también con el «fil pilote», un cable de mando propio). Antes de comprar, pasa por la herramienta de compatibilidad del fabricante.</p>
<h3>Protocolo: Matter, Thread, wifi o Zigbee</h3>
<p>Matter permite que aparatos de marcas distintas funcionen juntos en Apple Casa, Google Home, Amazon Alexa o SmartThings. Thread es una red mallada de bajo consumo, pensada para dispositivos a pilas. El wifi no necesita puente, pero sobrecarga la red de casa cuando se acumulan los aparatos. Si quieres profundizar, nuestra <a href="/es/blog/maison-connectee-matter-thread-2026">guía de Matter y Thread</a> explica cada opción.</p>
<h3>Medición del consumo</h3>
<p>Un enchufe que mide la potencia instantánea y va sumando los kWh te dice lo que cuesta de verdad cada aparato. Un medidor instalado en el cuadro eléctrico da la visión de conjunto de la vivienda, incluida la producción solar si tienes placas.</p>
<h3>Control local y suscripción</h3>
<p>Comprueba si las automatizaciones funcionan sin la nube del fabricante y si alguna función solo está disponible con suscripción. Es una cuestión de fiabilidad tanto como de coste a largo plazo.</p>

<h2>Los equipos que recomendamos en 2026</h2>
<h3>tado Smart Radiator Thermostat X Starter Kit: la mejor opción en general</h3>
<p>El kit de inicio tado X combina un cabezal termostático inteligente con el Bridge X, que hace de router de borde Thread. El cabezal es compatible con Matter, se adapta a la mayoría de las válvulas de radiador gracias a los adaptadores incluidos y funciona con batería recargable. Todo se controla desde la app de tado o desde Apple Casa, Google Home y Alexa.</p>
<p><strong>Puntos fuertes:</strong> regulación habitación por habitación, montaje sin herramientas en radiadores de agua, ecosistema completo (termostato cableado, sensores, cabezales adicionales). <strong>Limitaciones:</strong> la gama X no es compatible con los productos tado V3+ anteriores, y algunas automatizaciones avanzadas, como la geolocalización automática, forman parte de la suscripción opcional Auto-Assist. <strong>Para quién:</strong> viviendas con radiadores de agua en las que se quiere dejar de calentar las habitaciones vacías.</p>
<h3>Netatmo Termostato Inteligente: la apuesta segura si tienes caldera</h3>
<p>El termostato de Netatmo sustituye a un termostato de ambiente clásico y controla la caldera mediante un relé. Su función Auto-Adapt adelanta el encendido teniendo en cuenta el aislamiento de la vivienda y la temperatura exterior, y la app envía cada mes un resumen del consumo. Es compatible con Apple HomeKit, Alexa y Google Assistant.</p>
<p><strong>Puntos fuertes:</strong> ajustes sencillos, informes periódicos, diseño discreto. <strong>Limitaciones:</strong> una sola zona de calefacción si no añades válvulas, y una regulación todo o nada que no conviene a todas las bombas de calor. <strong>Para quién:</strong> casas y pisos con caldera individual y un termostato central.</p>
<h3>TP-Link Tapo P110M: el enchufe con medición de consumo más asequible</h3>
<p>El Tapo P110M es un enchufe wifi con certificación Matter que mide el consumo del aparato conectado. La app muestra el historial en kWh y te deja introducir el precio de tu kWh para calcular el coste. Funciona con Apple Casa, Alexa, Google Home y SmartThings, y como es compacto no tapa la toma de al lado.</p>
<p><strong>Puntos fuertes:</strong> Matter nativo, configuración rápida, ideal para hacer inventario de los aparatos que más gastan. <strong>Limitaciones:</strong> solo wifi de 2,4 GHz y menos funciones avanzadas que Shelly. <strong>Para quién:</strong> quien quiera medir varios aparatos sin gastar mucho.</p>
<h3>Shelly Plug S Gen3: el enchufe para usuarios avanzados</h3>
<p>El Shelly Plug S Gen3 mide la potencia, admite cargas de hasta 2.500 W, tiene certificación Matter y no necesita hub. Destaca por su API local y por su integración con Home Assistant, muy valorada, que permite lanzar automatizaciones en función de un umbral de potencia (por ejemplo, avisarte cuando la lavadora ha terminado).</p>
<p><strong>Puntos fuertes:</strong> control local, muchas opciones de automatización, función de repetidor wifi. <strong>Limitaciones:</strong> ajustes más técnicos. Comprueba también que el modelo que compras lleve el enchufe de tu país. <strong>Para quién:</strong> usuarios de Home Assistant y quien busque automatizaciones a medida.</p>
<h3>Shelly Pro 3EM: la visión de toda la casa</h3>
<p>El Shelly Pro 3EM es un medidor de energía para carril DIN, con pinzas amperimétricas, que funciona tanto en monofásico como en trifásico. Mide en los dos sentidos, consumo y producción, lo que lo hace útil si tienes placas solares. Hay versiones de 120 A y 400 A, con una precisión declarada del 1 %, y se conecta por wifi o Ethernet, en local o a través de la nube.</p>
<p><strong>Puntos fuertes:</strong> visión completa de la vivienda, seguimiento del autoconsumo solar, historial guardado en el propio equipo. <strong>Limitaciones:</strong> va en el cuadro eléctrico y debe instalarlo un electricista cualificado. <strong>Para quién:</strong> hogares con placas solares, bomba de calor o cargador para coche eléctrico. Nuestra <a href="/es/blog/compteur-energie-connecte-comparatif">comparativa de medidores de consumo eléctrico</a> incluye también soluciones sin obras.</p>
<h3>Aqara Presence Sensor FP2: calentar e iluminar solo las habitaciones ocupadas</h3>
<p>El FP2 usa un radar de ondas milimétricas que detecta a una persona aunque esté quieta, a diferencia de los detectores de infrarrojos clásicos. Cubre hasta 40 m², puede dividir una habitación en 30 zonas, sigue a varias personas a la vez y funciona con wifi de 2,4 GHz sin hub de Aqara, con Apple Casa, Alexa, Google Home y Home Assistant.</p>
<p><strong>Puntos fuertes:</strong> detecta bien a alguien que está leyendo o trabajando, zonas personalizables. <strong>Limitaciones:</strong> se alimenta por cable USB y hay que dedicar tiempo a configurar bien las zonas. <strong>Para quién:</strong> quien quiera apagar la luz y la calefacción en las habitaciones que de verdad están vacías.</p>

<h2>Tabla comparativa</h2>
<table>
<thead>
<tr><th>Equipo</th><th>Función</th><th>Conectividad</th><th>Ideal para</th></tr>
</thead>
<tbody>
<tr><td>tado Smart Radiator Thermostat X Starter Kit</td><td>Regulación por habitación</td><td>Thread, Matter (Bridge X)</td><td>Radiadores de agua</td></tr>
<tr><td>Netatmo Termostato Inteligente</td><td>Termostato de caldera</td><td>Wifi, HomeKit</td><td>Caldera individual</td></tr>
<tr><td>TP-Link Tapo P110M</td><td>Medición por aparato</td><td>Wifi, Matter</td><td>Inventario de consumos</td></tr>
<tr><td>Shelly Plug S Gen3</td><td>Medición y automatización</td><td>Wifi, Matter, Bluetooth</td><td>Home Assistant</td></tr>
<tr><td>Shelly Pro 3EM</td><td>Medidor de toda la vivienda</td><td>Wifi, Ethernet</td><td>Placas solares, bomba de calor</td></tr>
<tr><td>Aqara Presence Sensor FP2</td><td>Detección de presencia</td><td>Wifi de 2,4 GHz</td><td>Habitaciones de uso intermitente</td></tr>
</tbody>
</table>
<p>Encuentra toda nuestra selección de <a href="/es/energie-domotique/thermostats">termostatos inteligentes</a> y <a href="/es/energie-domotique/compteurs-energie">medidores de consumo eléctrico</a> en el catálogo.</p>

<h2>Un ejemplo de cálculo en kWh</h2>
<p>Un aparato que consume 10 W sin parar, como un descodificador o un altavoz en espera, gasta 10 W × 8.760 horas, es decir, unos 88 kWh al año. Con un precio de ejemplo de 0,25 €/kWh (cámbialo por el de tu contrato), salen unos 22 € al año por un solo aparato. Un enchufe inteligente que apague esos aparatos por la noche y cuando no estás en casa te ahorra buena parte de ese gasto.</p>
<p>Con la calefacción pasa lo mismo: si tu vivienda gasta 10.000 kWh al año en calefacción, bajar 1 °C la temperatura media supone, según la referencia de la ADEME, unos 700 kWh menos. Ahí es justo donde actúa una regulación que baja la temperatura en las habitaciones vacías y por la noche.</p>

<h2>Las automatizaciones que ahorran de verdad</h2>
<ul>
<li><strong>Programa de noche y de ausencia:</strong> bajar la temperatura por la noche y durante el día, cuando no hay nadie en casa.</li>
<li><strong>Detección de ventana abierta:</strong> apagar el radiador mientras ventilas.</li>
<li><strong>Apagado general:</strong> una rutina «Me voy» que apaga las luces y los enchufes de los aparatos en espera.</li>
<li><strong>Presencia por habitación:</strong> apagar las luces cuando el sensor ya no detecta a nadie.</li>
<li><strong>Solar:</strong> poner en marcha un aparato programable cuando la producción supera el consumo, si tienes <a href="/es/blog/balkonkraftwerk-panneau-solaire-balcon">placas solares en el balcón</a> o en el tejado.</li>
</ul>

<h2>Errores que debes evitar</h2>
<ul>
<li><strong>Empezar por la iluminación:</strong> los LED ya consumen poco; donde de verdad se ahorra es en la calefacción.</li>
<li><strong>Comprar sin comprobar la compatibilidad:</strong> caldera, bomba de calor, válvulas de los radiadores y formato de enchufe tienen que encajar.</li>
<li><strong>Calefactores portátiles</strong>: Enchufa el calefactor portátil directamente a una toma de pared, sin alargadores, regletas ni enchufes inteligentes. Apágalo antes de dormir o de salir de la habitación.</li>
<li><strong>Acumular aplicaciones:</strong> da prioridad a Matter o a un hub central para gestionarlo todo desde un mismo sitio.</li>
<li><strong>Creer en ahorros garantizados:</strong> los porcentajes anunciados dependen de cada vivienda; mide antes y después.</li>
</ul>

<h2>Instalación y seguridad</h2>
<p>Los enchufes inteligentes y los cabezales termostáticos se instalan sin herramientas. En cambio, conectar un termostato cableado a la caldera o poner un medidor en el cuadro eléctrico supone tocar la instalación eléctrica: corta la corriente y, si tienes dudas, llama a un electricista cualificado. No conectes nunca un aparato cuya potencia supere la que admite el enchufe inteligente y no encadenes regletas.</p>

<h2>Nuestro veredicto</h2>
<p>Para la mayoría de viviendas con radiadores de agua, el <strong>tado Smart Radiator Thermostat X Starter Kit</strong> es el punto de partida más eficaz, porque actúa sobre la partida que más consume. Con caldera y un solo termostato central, el <strong>Netatmo Termostato Inteligente</strong> sigue siendo una opción sencilla y fiable. Para medir con poco presupuesto, el <strong>Tapo P110M</strong> es el más asequible, el <strong>Shelly Plug S Gen3</strong> el más versátil y el <strong>Shelly Pro 3EM</strong> da la visión completa de la vivienda, sobre todo si tienes placas solares. Si quieres profundizar en la calefacción, lee nuestra guía <a href="/es/blog/thermostat-connecte-pompe-chaleur">termostato inteligente y bomba de calor</a>.</p>`,

    it: `<p>La domotica riduce davvero i consumi di casa quando parte dal riscaldamento: un termostato smart o delle valvole termostatiche smart gestite stanza per stanza, come il <strong>tado X</strong>, intervengono sulla voce di spesa più pesante. Poi vengono la misurazione dei consumi (prese smart e misuratori di energia), per scovare gli sprechi, e qualche automazione semplice; i gadget che non gestiscono né il riscaldamento né gli apparecchi energivori non fanno risparmiare quasi nulla.</p>
<p>Questa guida non si basa su prove fatte da noi: confronta i dispositivi partendo dalle schede tecniche dei produttori, dalle analisi indipendenti e dalle recensioni verificate degli acquirenti. Il risparmio dipende sempre dalla tua casa, dal suo isolamento, dall’impianto di riscaldamento e dalle tue abitudini: le cifre che riportiamo sono ordini di grandezza, mai promesse.</p>

<h2>Dove va a finire l’energia di casa</h2>
<p>Secondo Eurostat, il riscaldamento degli ambienti rappresenta circa due terzi dell’energia finale consumata dalle famiglie nell’Unione europea. L’acqua calda sanitaria viene molto dopo, seguita da illuminazione ed elettrodomestici. Questa ripartizione indica le priorità: un dispositivo che regola meglio il riscaldamento avrà quasi sempre più effetto di una lampadina smart.</p>
<p>L’agenzia francese per l’energia ADEME ricorda che abbassare di 1 °C la temperatura impostata riduce i consumi di riscaldamento di circa il 7%. È proprio quello che fa un buon termostato smart: abbassa la temperatura quando non c’è nessuno, di notte o nelle stanze vuote, senza che tu ci debba pensare. Gli apparecchi in standby, invece, consumano poco uno per uno ma di continuo: per questo conviene misurarne i consumi prima di spegnerli.</p>

<h2>I criteri di scelta</h2>
<h3>Compatibilità con il tuo impianto di riscaldamento</h3>
<p>È il primo punto da verificare. Un termostato cablato si collega alla caldaia o alla pompa di calore (contatto pulito on/off o protocollo modulante, a seconda del modello); le teste termostatiche smart si avvitano sulle valvole dei radiatori ad acqua; i radiatori elettrici, invece, si gestiscono di solito con il filo pilota (tipico del mercato francese) o scegliendo modelli già smart. Prima di comprare, controlla la compatibilità con lo strumento di verifica del produttore.</p>
<h3>Protocollo: Matter, Thread, Wi-Fi o Zigbee</h3>
<p>Matter permette di usare insieme dispositivi di marche diverse in Apple Casa, Google Home, Amazon Alexa o SmartThings. Thread è una rete mesh a basso consumo, adatta ai dispositivi a batteria. Il Wi-Fi non richiede un bridge, ma appesantisce la rete di casa man mano che i dispositivi aumentano. La nostra <a href="/it/blog/maison-connectee-matter-thread-2026">guida a Matter e Thread</a> approfondisce queste scelte.</p>
<h3>Misurazione dei consumi</h3>
<p>Una presa che misura la potenza istantanea e conteggia i kWh ti dice quanto costa davvero un apparecchio. Un misuratore installato nel quadro elettrico ti dà invece la visione d’insieme di tutta la casa, compresa l’eventuale produzione fotovoltaica.</p>
<h3>Controllo locale e abbonamenti</h3>
<p>Verifica se le automazioni funzionano anche senza il cloud del produttore e se alcune funzioni sono riservate a chi paga un abbonamento. È una questione di affidabilità, oltre che di costi nel tempo.</p>

<h2>I dispositivi su cui puntare nel 2026</h2>
<h3>tado Smart Radiator Thermostat X Starter Kit: la migliore scelta complessiva</h3>
<p>Lo starter kit tado X abbina una testa termostatica smart al Bridge X, che fa da border router Thread. La testa è compatibile Matter, si adatta alla maggior parte delle valvole dei radiatori grazie agli adattatori inclusi e funziona con una batteria ricaricabile. Il tutto si gestisce dall’app tado oppure da Apple Casa, Google Home e Alexa.</p>
<p><strong>Punti di forza:</strong> regolazione stanza per stanza, montaggio senza attrezzi sui radiatori ad acqua, ecosistema completo (termostato cablato, sensori, teste aggiuntive). <strong>Limiti:</strong> la gamma X non è compatibile con i vecchi prodotti tado V3+, e alcune automazioni avanzate, come la geolocalizzazione automatica (geofencing), fanno parte dell’abbonamento facoltativo Auto-Assist. <strong>Per chi:</strong> chi ha i radiatori ad acqua e vuole smettere di scaldare le stanze vuote.</p>
<h3>Netatmo Termostato Intelligente: la scelta sicura per la caldaia</h3>
<p>Il termostato Netatmo sostituisce un normale termostato ambiente e comanda la caldaia tramite un relè. La funzione Auto-Adapt anticipa l’accensione tenendo conto dell’isolamento della casa e della temperatura esterna, e ogni mese l’app ti invia un resoconto dei consumi. È compatibile con Apple HomeKit, Alexa e Google Assistant.</p>
<p><strong>Punti di forza:</strong> impostazioni semplici, report regolari, design discreto. <strong>Limiti:</strong> una sola zona di riscaldamento se non aggiungi valvole, e una regolazione on/off non adatta a tutte le pompe di calore. <strong>Per chi:</strong> case e appartamenti con caldaia autonoma e un solo termostato centrale.</p>
<h3>TP-Link Tapo P110M: la presa più accessibile per misurare i consumi</h3>
<p>La Tapo P110M è una presa Wi-Fi certificata Matter che misura i consumi dell’apparecchio collegato. L’app mostra lo storico in kWh e ti permette di inserire il prezzo del kWh della tua tariffa per stimare la spesa. Funziona con Apple Casa, Alexa, Google Home e SmartThings, e il formato compatto lascia libera la presa accanto.</p>
<p><strong>Punti di forza:</strong> Matter nativo, configurazione rapida, ideale per scoprire quali apparecchi consumano di più. <strong>Limiti:</strong> solo Wi-Fi a 2,4 GHz, meno funzioni avanzate rispetto a Shelly. <strong>Per chi:</strong> chi vuole misurare più apparecchi spendendo poco.</p>
<h3>Shelly Plug S Gen3: la presa per utenti esperti</h3>
<p>La Shelly Plug S Gen3 misura la potenza, regge carichi fino a 2.500 W, è certificata Matter e non richiede bridge. Si distingue per l’API locale e per l’integrazione con Home Assistant, molto apprezzata, che permette di avviare automazioni al superamento di una soglia di potenza (per esempio un avviso quando la lavatrice ha finito).</p>
<p><strong>Punti di forza:</strong> controllo locale, molte opzioni di automazione, funzione di ripetitore Wi-Fi. <strong>Limiti:</strong> impostazioni più tecniche. Verifica anche che il tipo di spina in vendita sia quello del tuo paese. <strong>Per chi:</strong> chi usa Home Assistant e chi cerca automazioni precise.</p>
<h3>Shelly Pro 3EM: i consumi di tutta la casa</h3>
<p>Lo Shelly Pro 3EM è un misuratore di energia su guida DIN, con pinze amperometriche, che funziona sia in monofase sia in trifase. Misura in entrambe le direzioni, prelievo e produzione, quindi è utile se hai il fotovoltaico. È disponibile nelle versioni da 120 A e 400 A, con una precisione dichiarata dell’1%, e si collega via Wi-Fi o Ethernet, in locale o tramite cloud.</p>
<p><strong>Punti di forza:</strong> visione completa dei consumi di casa, monitoraggio dell’autoconsumo fotovoltaico, storico salvato nel dispositivo. <strong>Limiti:</strong> va installato nel quadro elettrico, da un elettricista qualificato. <strong>Per chi:</strong> famiglie con fotovoltaico, pompa di calore o wallbox. Il nostro <a href="/it/blog/compteur-energie-connecte-comparatif">confronto dei misuratori di consumi elettrici</a> presenta anche soluzioni che non richiedono lavori.</p>
<h3>Aqara Presence Sensor FP2: scaldare e illuminare solo le stanze occupate</h3>
<p>L’FP2 usa un radar a onde millimetriche che rileva le persone anche quando sono immobili, a differenza dei classici sensori a infrarossi. Copre fino a 40 m², può dividere una stanza in 30 zone, segue più persone e funziona in Wi-Fi a 2,4 GHz senza hub Aqara, con Apple Casa, Alexa, Google Home e Home Assistant.</p>
<p><strong>Punti di forza:</strong> rileva in modo affidabile anche chi sta fermo a leggere o a lavorare, zone personalizzabili. <strong>Limiti:</strong> va alimentato con un cavo USB e la configurazione delle zone richiede attenzione. <strong>Per chi:</strong> chi vuole spegnere luci e riscaldamento nelle stanze davvero vuote.</p>

<h2>Tabella comparativa</h2>
<table>
<thead>
<tr><th>Dispositivo</th><th>Ruolo</th><th>Connettività</th><th>Ideale per</th></tr>
</thead>
<tbody>
<tr><td>tado Smart Radiator Thermostat X Starter Kit</td><td>Regolazione stanza per stanza</td><td>Thread, Matter (Bridge X)</td><td>Radiatori ad acqua</td></tr>
<tr><td>Netatmo Termostato Intelligente</td><td>Termostato per caldaia</td><td>Wi-Fi, HomeKit</td><td>Caldaia autonoma</td></tr>
<tr><td>TP-Link Tapo P110M</td><td>Consumi del singolo apparecchio</td><td>Wi-Fi, Matter</td><td>Scovare gli apparecchi più energivori</td></tr>
<tr><td>Shelly Plug S Gen3</td><td>Misura e automazione</td><td>Wi-Fi, Matter, Bluetooth</td><td>Home Assistant</td></tr>
<tr><td>Shelly Pro 3EM</td><td>Consumi di tutta la casa</td><td>Wi-Fi, Ethernet</td><td>Fotovoltaico, pompa di calore</td></tr>
<tr><td>Aqara Presence Sensor FP2</td><td>Rilevamento di presenza</td><td>Wi-Fi 2,4 GHz</td><td>Stanze usate saltuariamente</td></tr>
</tbody>
</table>
<p>Trovi tutta la nostra selezione di <a href="/it/energie-domotique/thermostats">termostati smart</a> e di <a href="/it/energie-domotique/compteurs-energie">misuratori di consumi elettrici</a> nel catalogo.</p>

<h2>Un esempio di calcolo in kWh</h2>
<p>Un apparecchio che assorbe 10 W senza sosta, come un decoder o un altoparlante lasciato in standby, consuma 10 W × 8.760 ore, cioè circa 88 kWh all’anno. Con una tariffa di esempio di 0,25 € al kWh (sostituiscila con quella del tuo contratto), fanno circa 22 € all’anno per un solo apparecchio. Una presa smart che spegne questi apparecchi di notte e quando sei fuori casa elimina buona parte di questo consumo.</p>
<p>Per il riscaldamento vale lo stesso ragionamento: se per scaldare casa consumi 10.000 kWh all’anno, abbassare di 1 °C la temperatura media significa, secondo il riferimento dell’ADEME, circa 700 kWh in meno. Una regolazione che abbassa la temperatura di notte e nelle stanze vuote agisce proprio su questa leva.</p>

<h2>Le automazioni che fanno davvero risparmiare</h2>
<ul>
<li><strong>Programma notte e assenza:</strong> abbassare la temperatura di notte e durante il giorno, quando in casa non c’è nessuno.</li>
<li><strong>Rilevamento finestra aperta:</strong> spegnere il radiatore quando si apre la finestra per cambiare l’aria.</li>
<li><strong>Spegnimento di gruppo:</strong> una routine «Esco» che spegne le luci e le prese degli apparecchi in standby.</li>
<li><strong>Presenza stanza per stanza:</strong> spegnere le luci quando il sensore non rileva più nessuno.</li>
<li><strong>Fotovoltaico:</strong> avviare un apparecchio programmabile quando la produzione supera il consumo, se hai un impianto <a href="/it/blog/balkonkraftwerk-panneau-solaire-balcon">fotovoltaico da balcone</a> o sul tetto.</li>
</ul>

<h2>Gli errori da evitare</h2>
<ul>
<li><strong>Partire dall’illuminazione:</strong> i LED consumano già poco; il vero risparmio sta nel riscaldamento.</li>
<li><strong>Comprare senza verificare la compatibilità:</strong> caldaia, pompa di calore, valvole dei radiatori e tipo di spina devono corrispondere al modello scelto.</li>
<li><strong>Riscaldatori portatili</strong>: Collega il riscaldatore portatile direttamente a una presa a muro, senza prolunghe, multiprese o prese smart. Spegnilo prima di andare a dormire o di lasciare la stanza.</li>
<li><strong>Moltiplicare le app:</strong> preferisci Matter o un hub centrale per gestire tutto da un unico posto.</li>
<li><strong>Credere nei risparmi garantiti:</strong> le percentuali annunciate dipendono dalla casa; misura i consumi prima e dopo.</li>
</ul>

<h2>Installazione e sicurezza</h2>
<p>Prese smart e teste termostatiche si installano senza attrezzi. Un termostato cablato alla caldaia o un misuratore nel quadro elettrico richiedono invece un intervento sull’impianto elettrico: togli la corrente e, nel dubbio, rivolgiti a un elettricista qualificato. Non collegare mai alla presa smart un apparecchio più potente di quanto la presa possa reggere ed evita le ciabatte collegate in cascata.</p>

<h2>Il nostro verdetto</h2>
<p>Per la maggior parte delle case con radiatori ad acqua, il <strong>tado Smart Radiator Thermostat X Starter Kit</strong> è il punto di partenza più efficace, perché agisce sulla voce di consumo principale. Con una caldaia e un solo termostato centrale, il <strong>Netatmo Termostato Intelligente</strong> resta una scelta semplice e affidabile. Per misurare i consumi spendendo poco, la <strong>Tapo P110M</strong> è la più accessibile e la <strong>Shelly Plug S Gen3</strong> la più versatile, mentre lo <strong>Shelly Pro 3EM</strong> ti dà il quadro completo della casa, soprattutto se hai il fotovoltaico. Per approfondire il riscaldamento, leggi la nostra guida <a href="/it/blog/thermostat-connecte-pompe-chaleur">termostato smart e pompa di calore</a>.</p>`,

    nl: `<p>Domotica verlaagt het energieverbruik van een woning pas echt als je eerst de verwarming aanpakt: een slimme thermostaat of slimme radiatorknoppen die je per kamer regelt, zoals de <strong>tado X</strong>, pakken de grootste kostenpost aan. Daarna komt meten (slimme stekkers en energiemonitors) om verspilling op te sporen, en ten slotte een paar eenvoudige automatiseringen. Gadgets die geen verwarming of grootverbruikers aansturen, besparen vrijwel niets.</p>
<p>Deze gids is niet gebaseerd op eigen tests: we vergelijken de apparaten op basis van specificaties van fabrikanten, onafhankelijke reviews en ervaringen van geverifieerde kopers. Hoeveel je bespaart, hangt altijd af van je woning, de isolatie, je verwarmingssysteem en je gewoonten. De cijfers zijn daarom een indicatie, nooit een belofte.</p>

<h2>Waar gaat de energie in huis naartoe?</h2>
<p>Volgens Eurostat gaat ongeveer twee derde van de energie die huishoudens in de Europese Unie verbruiken naar het verwarmen van de woning. Warm water volgt op grote afstand, daarna verlichting en elektrische apparaten. Die verdeling bepaalt de prioriteiten: een apparaat dat de verwarming beter regelt, levert bijna altijd meer op dan een slimme lamp.</p>
<p>Het Franse energieagentschap ADEME stelt dat 1 °C lager stoken het verbruik voor verwarming met ongeveer 7% verlaagt. Dat is precies wat een goede slimme thermostaat doet: hij zet de temperatuur lager als er niemand thuis is, ’s nachts of in lege kamers, zonder dat je eraan hoeft te denken. Apparaten in stand-by verbruiken elk weinig, maar wel de hele tijd. Daarom loont het om ze eerst te meten voordat je ze uitschakelt.</p>

<h2>Waar let je op bij het kiezen?</h2>
<h3>Compatibiliteit met je verwarming</h3>
<p>Controleer dit als eerste. Een bedrade thermostaat sluit je aan op een cv-ketel of warmtepomp (afhankelijk van het model via een potentiaalvrij aan/uit-contact of een modulerend protocol); slimme radiatorknoppen schroef je op de kranen van waterradiatoren; elektrische radiatoren zijn vaak zelf slim of worden apart aangestuurd. Gebruik vóór de aankoop de compatibiliteitscheck van de fabrikant.</p>
<h3>Protocol: Matter, Thread, wifi of Zigbee</h3>
<p>Met Matter werken apparaten van verschillende merken samen in Apple Woning, Google Home, Amazon Alexa of SmartThings. Thread is een zuinig meshnetwerk dat goed past bij apparaten op batterijen. Met wifi heb je geen bridge nodig, maar je thuisnetwerk raakt zwaarder belast naarmate je meer apparaten toevoegt. In onze <a href="/nl/blog/maison-connectee-matter-thread-2026">gids over Matter en Thread</a> lees je meer over deze keuzes.</p>
<h3>Verbruiksmeting</h3>
<p>Een stekker die het actuele vermogen meet en de kWh bijhoudt, laat zien wat een apparaat echt kost. Een energiemonitor in de meterkast geeft een overzicht van de hele woning, inclusief de opbrengst van eventuele zonnepanelen.</p>
<h3>Lokale bediening en abonnementen</h3>
<p>Controleer of automatiseringen werken zonder de cloud van de fabrikant en of sommige functies alleen met een abonnement beschikbaar zijn. Dat bepaalt de betrouwbaarheid, en ook wat je op de lange termijn betaalt.</p>

<h2>Deze apparaten raden we aan in 2026</h2>
<h3>tado Smart Radiator Thermostat X Starter Kit: beste keuze</h3>
<p>De tado X-starterkit combineert een slimme radiatorknop met de Bridge X, die dienstdoet als Thread-borderrouter. De radiatorknop ondersteunt Matter, past dankzij de meegeleverde adapters op de meeste radiatorkranen en werkt op een oplaadbare accu. Je bedient alles via de tado-app of via Apple Woning, Google Home en Alexa.</p>
<p><strong>Sterke punten:</strong> regeling per kamer, montage zonder gereedschap op waterradiatoren, compleet ecosysteem (bedrade thermostaat, sensoren, extra radiatorknoppen). <strong>Minpunten:</strong> de X-serie werkt niet samen met de oudere tado V3+-producten, en sommige geavanceerde automatiseringen, zoals automatische geofencing, vallen onder het optionele Auto-Assist-abonnement. <strong>Voor wie:</strong> woningen met waterradiatoren waar je de verwarming in lege kamers wilt uitzetten.</p>
<h3>Netatmo Slimme Thermostaat: de vertrouwde keuze bij een cv-ketel</h3>
<p>De Netatmo-thermostaat vervangt een gewone kamerthermostaat en schakelt de ketel via een relais. De functie Auto-Adapt bepaalt wanneer de verwarming moet aanslaan, op basis van de isolatie van de woning en de buitentemperatuur, en de app stuurt je elke maand een verbruiksoverzicht. Hij werkt met Apple HomeKit, Alexa en Google Assistent.</p>
<p><strong>Sterke punten:</strong> eenvoudige instellingen, regelmatige rapporten, onopvallend ontwerp. <strong>Minpunten:</strong> zonder extra radiatorknoppen regelt hij maar één zone, en aan/uit-regeling past niet bij elke warmtepomp. <strong>Voor wie:</strong> huizen en appartementen met een eigen cv-ketel en één centrale thermostaat.</p>
<h3>TP-Link Tapo P110M: de makkelijkste instap in energiemeting</h3>
<p>De Tapo P110M is een Matter-gecertificeerde wifistekker die het verbruik meet van het apparaat dat erop is aangesloten. De app toont de geschiedenis in kWh en schat ook de kosten als je je eigen kWh-prijs invoert. Hij werkt met Apple Woning, Alexa, Google Home en SmartThings, en dankzij het compacte formaat blijft het stopcontact ernaast vrij.</p>
<p><strong>Sterke punten:</strong> Matter ingebouwd, snel geïnstalleerd, ideaal om grootverbruikers in kaart te brengen. <strong>Minpunten:</strong> alleen wifi op 2,4 GHz, minder geavanceerde functies dan Shelly. <strong>Voor wie:</strong> wie meerdere apparaten wil meten zonder veel uit te geven.</p>
<h3>Shelly Plug S Gen3: de stekker voor gevorderden</h3>
<p>De Shelly Plug S Gen3 meet het vermogen, kan belastingen tot 2.500 W aan, is Matter-gecertificeerd en heeft geen hub nodig. Hij onderscheidt zich door zijn lokale API en de populaire Home Assistant-integratie: zo kun je automatiseringen laten starten bij een bepaald vermogen (bijvoorbeeld een melding als de wasmachine klaar is).</p>
<p><strong>Sterke punten:</strong> lokale bediening, veel automatiseringsopties, kan ook als repeater voor je wifi dienen. <strong>Minpunten:</strong> technischere instellingen. Controleer ook of je de stekkerversie voor jouw land koopt. <strong>Voor wie:</strong> gebruikers van Home Assistant en wie automatiseringen tot in detail wil instellen.</p>
<h3>Shelly Pro 3EM: overzicht van de hele woning</h3>
<p>De Shelly Pro 3EM is een energiemeter voor de DIN-rail met stroomtangen, geschikt voor zowel eenfase- als driefasestroom. Hij meet in beide richtingen, afname en teruglevering, en is daardoor handig bij zonnepanelen. Er zijn versies van 120 A en 400 A, met een opgegeven nauwkeurigheid van 1%, en hij werkt via wifi of ethernet, lokaal of via de cloud.</p>
<p><strong>Sterke punten:</strong> volledig overzicht van de woning, inzicht in hoeveel zonnestroom je zelf verbruikt, geschiedenis opgeslagen in het apparaat zelf. <strong>Minpunten:</strong> moet in de meterkast worden ingebouwd, en dat laat je over aan een erkende installateur. <strong>Voor wie:</strong> huishoudens met zonnepanelen, een warmtepomp of een laadpaal. Onze <a href="/nl/blog/compteur-energie-connecte-comparatif">vergelijking van energiemonitors</a> bespreekt ook oplossingen waarvoor je niet in de meterkast hoeft te werken.</p>
<h3>Aqara Presence Sensor FP2: alleen verwarmen en verlichten waar iemand is</h3>
<p>De FP2 werkt met een millimetergolfradar en ziet mensen ook als ze stilzitten, anders dan gewone infraroodbewegingsmelders. Hij bestrijkt tot 40 m², kan een kamer in 30 zones verdelen, volgt meerdere personen en werkt via wifi (2,4 GHz) zonder Aqara-hub, met Apple Woning, Alexa, Google Home en Home Assistant.</p>
<p><strong>Sterke punten:</strong> herkent betrouwbaar iemand die leest of werkt, instelbare zones. <strong>Minpunten:</strong> heeft stroom nodig via een USB-kabel, en de zones moet je zorgvuldig instellen. <strong>Voor wie:</strong> wie licht en verwarming wil uitzetten in kamers die echt leeg zijn.</p>

<h2>Vergelijkingstabel</h2>
<table>
<thead>
<tr><th>Apparaat</th><th>Functie</th><th>Connectiviteit</th><th>Ideaal voor</th></tr>
</thead>
<tbody>
<tr><td>tado Smart Radiator Thermostat X Starter Kit</td><td>Regeling per kamer</td><td>Thread, Matter (Bridge X)</td><td>Waterradiatoren</td></tr>
<tr><td>Netatmo Slimme Thermostaat</td><td>Ketelthermostaat</td><td>Wifi, HomeKit</td><td>Eigen cv-ketel</td></tr>
<tr><td>TP-Link Tapo P110M</td><td>Meting per apparaat</td><td>Wifi, Matter</td><td>Verbruik in kaart brengen</td></tr>
<tr><td>Shelly Plug S Gen3</td><td>Meting en automatisering</td><td>Wifi, Matter, Bluetooth</td><td>Home Assistant</td></tr>
<tr><td>Shelly Pro 3EM</td><td>Meter voor de hele woning</td><td>Wifi, ethernet</td><td>Zonnepanelen, warmtepomp</td></tr>
<tr><td>Aqara Presence Sensor FP2</td><td>Aanwezigheidsdetectie</td><td>Wifi 2,4 GHz</td><td>Kamers die af en toe gebruikt worden</td></tr>
</tbody>
</table>
<p>Bekijk onze volledige selectie <a href="/nl/energie-domotique/thermostats">slimme thermostaten</a> en <a href="/nl/energie-domotique/compteurs-energie">energiemonitors</a>.</p>

<h2>Een rekenvoorbeeld in kWh</h2>
<p>Een apparaat dat continu 10 W verbruikt, zoals een tv-box (decoder) of speaker die op stand-by staat, gebruikt 10 W × 8.760 uur, oftewel ongeveer 88 kWh per jaar. Bij een voorbeeldtarief van 0,25 euro per kWh (vul je eigen tarief in) is dat ongeveer 22 euro per jaar voor één apparaat. Een slimme stekker die deze apparaten ’s nachts en als je weg bent uitschakelt, haalt daar een flink deel van af.</p>
<p>Voor verwarming geldt dezelfde redenering: verbruikt je woning 10.000 kWh per jaar voor verwarming, dan komt 1 °C lager stoken volgens de vuistregel van ADEME neer op ongeveer 700 kWh minder. Een regeling die de temperatuur in lege kamers en ’s nachts verlaagt, speelt daar precies op in.</p>

<h2>Automatiseringen die echt besparen</h2>
<ul>
<li><strong>Nacht- en afwezigheidsprogramma:</strong> de temperatuur lager zetten ’s nachts en overdag als er niemand thuis is.</li>
<li><strong>Open-raamdetectie:</strong> de radiator uitzetten zolang er een raam openstaat om te luchten.</li>
<li><strong>Alles in één keer uit:</strong> een routine “Ik ga weg” die de lampen en de stekkers van apparaten op stand-by uitschakelt.</li>
<li><strong>Aanwezigheid per kamer:</strong> licht uitzetten als de sensor niemand meer ziet.</li>
<li><strong>Zonnestroom:</strong> een programmeerbaar apparaat starten zodra je meer stroom opwekt dan je verbruikt, als je <a href="/nl/blog/balkonkraftwerk-panneau-solaire-balcon">balkonzonnepanelen</a> of zonnepanelen op het dak hebt.</li>
</ul>

<h2>Veelgemaakte fouten</h2>
<ul>
<li><strong>Beginnen met verlichting:</strong> ledlampen verbruiken al weinig; de echte winst zit in de verwarming.</li>
<li><strong>Kopen zonder de compatibiliteit te controleren:</strong> ketel, warmtepomp, radiatorkranen en stekkertype moeten passen.</li>
<li><strong>Draagbare elektrische kachels</strong>: Sluit een draagbare elektrische kachel rechtstreeks aan op een wandstopcontact, zonder verlengsnoer, stekkerdoos of slimme stekker. Zet de kachel uit voordat je gaat slapen of de kamer verlaat.</li>
<li><strong>Te veel losse apps:</strong> kies voor Matter of een centrale hub, zodat je alles op één plek beheert.</li>
<li><strong>Rekenen op gegarandeerde besparingen:</strong> de beloofde percentages hangen af van de woning. Meet vooraf en achteraf.</li>
</ul>

<h2>Installatie en veiligheid</h2>
<p>Slimme stekkers en radiatorknoppen installeer je zonder gereedschap. Een bedrade thermostaat op de ketel of een meter in de meterkast betekent wel dat je aan de elektrische installatie werkt: zet de stroom uit en laat het bij twijfel over aan een erkende installateur. Sluit nooit een apparaat aan met een hoger vermogen dan de slimme stekker aankan, en koppel geen stekkerdozen achter elkaar.</p>

<h2>Ons oordeel</h2>
<p>Voor de meeste woningen met waterradiatoren is de <strong>tado Smart Radiator Thermostat X Starter Kit</strong> het beste startpunt, omdat hij de grootste verbruikspost aanpakt. Heb je een cv-ketel met één centrale thermostaat, dan blijft de <strong>Netatmo Slimme Thermostaat</strong> een eenvoudige en betrouwbare keuze. Om met een klein budget te meten is de <strong>Tapo P110M</strong> de makkelijkste instap en de <strong>Shelly Plug S Gen3</strong> de flexibelste keuze; de <strong>Shelly Pro 3EM</strong> geeft het volledige beeld van de woning, zeker met zonnepanelen. Meer over verwarming lees je in onze gids <a href="/nl/blog/thermostat-connecte-pompe-chaleur">slimme thermostaat en warmtepomp</a>.</p>`,
    pl: `<p>Inteligentny dom naprawdę obniża zużycie energii, jeśli zaczniesz od ogrzewania: inteligentny termostat lub głowice termostatyczne, które pozwalają ustawić temperaturę w każdym pokoju osobno, takie jak <strong>tado X</strong>, wpływają na największą pozycję w rachunkach. Potem przychodzi czas na pomiar (inteligentne gniazdka i mierniki zużycia energii), który pozwala wychwycić marnotrawstwo, a na końcu na kilka prostych automatyzacji. Gadżety, które nie sterują ani ogrzewaniem, ani energochłonnymi urządzeniami, nie przynoszą prawie żadnych oszczędności.</p>
<p>Ten poradnik nie opiera się na własnych testach: urządzenia porównujemy, korzystając z kart katalogowych producentów, niezależnych recenzji i opinii zweryfikowanych kupujących. Wysokość oszczędności zawsze zależy od Twojego domu, jego izolacji, rodzaju ogrzewania i Twoich nawyków, dlatego podajemy ją jako rząd wielkości, a nie obietnicę.</p>

<h2>Gdzie ucieka energia w domu</h2>
<p>Według Eurostatu ogrzewanie pomieszczeń odpowiada za około dwie trzecie energii końcowej zużywanej przez gospodarstwa domowe w Unii Europejskiej. Podgrzewanie ciepłej wody użytkowej jest daleko w tyle, a za nim plasują się oświetlenie i urządzenia elektryczne. Ten podział wyznacza kolejność działań: sprzęt, który lepiej reguluje ogrzewanie, prawie zawsze da więcej niż inteligentna żarówka.</p>
<p>Francuska agencja ADEME przypomina, że obniżenie temperatury zadanej o 1 °C zmniejsza zużycie energii na ogrzewanie o około 7%. Dobry inteligentny termostat robi właśnie to: obniża temperaturę, gdy nikogo nie ma w domu, w nocy i w nieużywanych pomieszczeniach – bez Twojego udziału. Urządzenia w trybie czuwania pobierają z osobna niewiele, ale bez przerwy, dlatego warto zmierzyć ich zużycie, zanim zaczniesz je wyłączać.</p>

<h2>Kryteria wyboru</h2>
<h3>Zgodność z Twoim ogrzewaniem</h3>
<p>To pierwsza rzecz do sprawdzenia. Termostat przewodowy podłącza się do kotła lub pompy ciepła (zależnie od modelu przez styk bezpotencjałowy włącz/wyłącz lub protokół modulacji). Inteligentne głowice termostatyczne nakręca się na zawory grzejników wodnych, a grzejnikami elektrycznymi steruje się raczej za pomocą modeli z Wi-Fi (we Francji często także przez przewód sterujący „fil pilote”). Przed zakupem sprawdź zgodność w narzędziu na stronie producenta.</p>
<h3>Protokół: Matter, Thread, Wi-Fi czy Zigbee</h3>
<p>Matter pozwala urządzeniom różnych marek współpracować w Apple Home, Google Home, Amazon Alexa lub SmartThings. Thread to energooszczędna sieć kratowa (mesh), która dobrze sprawdza się w urządzeniach zasilanych bateryjnie. Wi-Fi nie wymaga mostka, ale gdy urządzeń przybywa, obciąża sieć domową. Więcej na ten temat znajdziesz w naszym <a href="/pl/blog/maison-connectee-matter-thread-2026">poradniku o Matter i Thread</a>.</p>
<h3>Pomiar zużycia</h3>
<p>Gniazdko, które mierzy moc chwilową i sumuje zużyte kWh, pokazuje, ile naprawdę kosztuje praca danego urządzenia. Miernik zamontowany w rozdzielnicy daje obraz całego domu, łącznie z ewentualną produkcją z fotowoltaiki.</p>
<h3>Sterowanie lokalne i abonament</h3>
<p>Sprawdź, czy automatyzacje działają bez chmury producenta i czy część funkcji nie jest dostępna tylko w abonamencie. Chodzi tu zarówno o niezawodność, jak i o koszty w dłuższej perspektywie.</p>

<h2>Modele warte uwagi w 2026 roku</h2>
<h3>tado Smart Radiator Thermostat X Starter Kit: najlepszy wybór dla większości</h3>
<p>Zestaw startowy tado X składa się z inteligentnej głowicy termostatycznej i mostka Bridge X, który pełni funkcję routera brzegowego Thread. Głowica obsługuje Matter, dzięki dołączonym adapterom pasuje do większości zaworów grzejnikowych i jest zasilana akumulatorem. Całym zestawem sterujesz z aplikacji tado albo za pomocą Apple Home, Google Home i Alexy.</p>
<p><strong>Mocne strony:</strong> regulacja temperatury w każdym pokoju osobno, montaż na grzejnikach wodnych bez narzędzi, kompletny ekosystem (termostat przewodowy, czujniki, dodatkowe głowice). <strong>Ograniczenia:</strong> seria X nie współpracuje ze starszymi produktami tado V3+, a niektóre zaawansowane automatyzacje, takie jak automatyczne przełączanie trybów na podstawie lokalizacji (geofencing), wymagają opcjonalnego abonamentu Auto-Assist. <strong>Dla kogo:</strong> domy i mieszkania z grzejnikami wodnymi, w których chcesz wyłączać ogrzewanie w pustych pokojach.</p>
<h3>Netatmo Smart Thermostat: sprawdzony wybór do kotła</h3>
<p>Termostat Netatmo zastępuje zwykły termostat pokojowy i steruje kotłem za pośrednictwem przekaźnika. Funkcja Auto-Adapt włącza ogrzewanie z wyprzedzeniem, biorąc pod uwagę izolację budynku i temperaturę na zewnątrz, a aplikacja co miesiąc przesyła podsumowanie zużycia. Termostat współpracuje z Apple HomeKit, Alexą i Asystentem Google.</p>
<p><strong>Mocne strony:</strong> proste ustawienia, regularne raporty, dyskretny wygląd. <strong>Ograniczenia:</strong> bez dodatkowych zaworów obsługuje tylko jedną strefę grzewczą, a regulacja typu włącz/wyłącz nie pasuje do każdej pompy ciepła. <strong>Dla kogo:</strong> domy i mieszkania z indywidualnym kotłem i jednym centralnym termostatem.</p>
<h3>TP-Link Tapo P110M: najbardziej przystępne gniazdko z pomiarem energii</h3>
<p>Tapo P110M to gniazdko Wi-Fi z certyfikatem Matter, które mierzy zużycie energii przez podłączone urządzenie. Aplikacja pokazuje historię zużycia w kWh, a po wpisaniu ceny kWh z Twojej umowy szacuje koszt. Współpracuje z Apple Home, Alexą, Google Home i SmartThings, a dzięki kompaktowej obudowie nie zasłania sąsiedniego gniazda.</p>
<p><strong>Mocne strony:</strong> natywna obsługa Matter, szybka konfiguracja, łatwe wyszukanie urządzeń, które pobierają najwięcej prądu. <strong>Ograniczenia:</strong> tylko Wi-Fi 2,4 GHz, mniej zaawansowanych funkcji niż w urządzeniach Shelly. <strong>Dla kogo:</strong> osoby, które chcą niewielkim kosztem zmierzyć zużycie kilku urządzeń.</p>
<h3>Shelly Plug S Gen3: gniazdko dla zaawansowanych użytkowników</h3>
<p>Shelly Plug S Gen3 mierzy moc, obsługuje obciążenie do 2500 W, ma certyfikat Matter i działa bez mostka. Wyróżnia się lokalnym API i bardzo cenioną integracją z Home Assistant, dzięki czemu automatyzacje można uruchamiać po przekroczeniu określonego progu mocy (na przykład powiadomienie, że pralka skończyła pranie).</p>
<p><strong>Mocne strony:</strong> sterowanie lokalne, wiele możliwości automatyzacji, funkcja wzmacniacza Wi-Fi. <strong>Ograniczenia:</strong> konfiguracja wymaga więcej wiedzy technicznej. Sprawdź też, czy sprzedawana wersja ma typ wtyczki właściwy dla Twojego kraju. <strong>Dla kogo:</strong> użytkownicy Home Assistant i osoby, które chcą precyzyjnie dopracowanych automatyzacji.</p>
<h3>Shelly Pro 3EM: zużycie całego domu jak na dłoni</h3>
<p>Shelly Pro 3EM to licznik energii na szynę DIN z cęgami prądowymi, który mierzy zarówno w instalacjach jednofazowych, jak i trójfazowych. Liczy energię w obu kierunkach – zużycie i produkcję – dlatego przydaje się przy panelach fotowoltaicznych. Jest dostępny w wersjach 120 A i 400 A, z deklarowaną dokładnością 1%, i działa przez Wi-Fi lub Ethernet, lokalnie albo przez chmurę.</p>
<p><strong>Mocne strony:</strong> pełny obraz zużycia w całym domu, śledzenie autokonsumpcji z fotowoltaiki, historia zapisywana w samym urządzeniu. <strong>Ograniczenia:</strong> montaż w rozdzielnicy, który trzeba zlecić wykwalifikowanemu elektrykowi. <strong>Dla kogo:</strong> gospodarstwa domowe z fotowoltaiką, pompą ciepła lub ładowarką do samochodu elektrycznego. W naszym <a href="/pl/blog/compteur-energie-connecte-comparatif">porównaniu mierników zużycia energii</a> znajdziesz też rozwiązania, które nie wymagają prac instalacyjnych.</p>
<h3>Aqara Presence Sensor FP2: ogrzewanie i światło tylko tam, gdzie ktoś jest</h3>
<p>FP2 wykorzystuje radar na falach milimetrowych, który – w przeciwieństwie do zwykłych czujników na podczerwień – wykrywa obecność nawet nieruchomej osoby. Obejmuje do 40 m², pozwala podzielić pomieszczenie na 30 stref, śledzi kilka osób jednocześnie i działa przez Wi-Fi 2,4 GHz bez huba Aqara, współpracując z Apple Home, Alexą, Google Home i Home Assistant.</p>
<p><strong>Mocne strony:</strong> niezawodne wykrywanie osoby, która czyta lub pracuje, strefy konfigurowane według potrzeb. <strong>Ograniczenia:</strong> zasilanie przez kabel USB, strefy trzeba starannie ustawić. <strong>Dla kogo:</strong> osoby, które chcą wyłączać światło i ogrzewanie w pokojach, które naprawdę są puste.</p>

<h2>Tabela porównawcza</h2>
<table>
<thead>
<tr><th>Model</th><th>Funkcja</th><th>Łączność</th><th>Zastosowanie</th></tr>
</thead>
<tbody>
<tr><td>tado Smart Radiator Thermostat X Starter Kit</td><td>Regulacja w każdym pokoju osobno</td><td>Thread, Matter (Bridge X)</td><td>Grzejniki wodne</td></tr>
<tr><td>Netatmo Smart Thermostat</td><td>Termostat do kotła</td><td>Wi-Fi, HomeKit</td><td>Indywidualny kocioł</td></tr>
<tr><td>TP-Link Tapo P110M</td><td>Pomiar dla pojedynczego urządzenia</td><td>Wi-Fi, Matter</td><td>Przegląd zużycia urządzeń</td></tr>
<tr><td>Shelly Plug S Gen3</td><td>Pomiar i automatyzacja</td><td>Wi-Fi, Matter, Bluetooth</td><td>Home Assistant</td></tr>
<tr><td>Shelly Pro 3EM</td><td>Pomiar zużycia całego domu</td><td>Wi-Fi, Ethernet</td><td>Fotowoltaika, pompa ciepła</td></tr>
<tr><td>Aqara Presence Sensor FP2</td><td>Wykrywanie obecności</td><td>Wi-Fi 2,4 GHz</td><td>Pomieszczenia używane z przerwami</td></tr>
</tbody>
</table>
<p>Wszystkie polecane <a href="/pl/energie-domotique/thermostats">inteligentne termostaty</a> i <a href="/pl/energie-domotique/compteurs-energie">mierniki zużycia energii</a> znajdziesz w naszym katalogu.</p>

<h2>Przykładowe obliczenie w kWh</h2>
<p>Urządzenie, które stale pobiera 10 W – na przykład dekoder albo głośnik zostawiony w trybie czuwania – zużywa 10 W × 8760 godzin, czyli około 88 kWh rocznie. Przy przykładowej stawce 1,10 zł za kWh (zastąp ją ceną ze swojej umowy) to około 97 zł rocznie za jedno urządzenie. Inteligentne gniazdko, które odcina zasilanie takich urządzeń na noc i na czas Twojej nieobecności, pozwala zaoszczędzić sporą część tej kwoty.</p>
<p>Tak samo można policzyć oszczędności na ogrzewaniu: jeśli ogrzanie Twojego domu pochłania 10 000 kWh rocznie, obniżenie średniej temperatury o 1 °C oznacza – według szacunku ADEME – około 700 kWh mniej. Właśnie tu działa sterowanie, które obniża temperaturę zadaną w pustych pokojach i w nocy.</p>

<h2>Automatyzacje, które naprawdę dają oszczędności</h2>
<ul>
<li><strong>Program nocny i na czas nieobecności:</strong> obniżanie temperatury zadanej w nocy i w ciągu dnia, gdy w domu nikogo nie ma.</li>
<li><strong>Wykrywanie otwartego okna:</strong> wyłączanie grzejnika, gdy otwierasz okno, żeby wywietrzyć.</li>
<li><strong>Wyłączanie wszystkiego naraz:</strong> rutyna „Wychodzę”, która gasi światła i odcina zasilanie gniazdek z urządzeniami w trybie czuwania.</li>
<li><strong>Obecność w poszczególnych pokojach:</strong> wyłączanie świateł, gdy czujnik nikogo już nie wykrywa.</li>
<li><strong>Fotowoltaika:</strong> uruchamianie urządzenia z programatorem, gdy produkcja przewyższa zużycie – jeśli masz <a href="/pl/blog/balkonkraftwerk-panneau-solaire-balcon">elektrownię balkonową</a> albo panele fotowoltaiczne na dachu.</li>
</ul>

<h2>Błędy, których warto unikać</h2>
<ul>
<li><strong>Zaczynanie od oświetlenia:</strong> żarówki LED i tak zużywają niewiele – największe oszczędności daje ogrzewanie.</li>
<li><strong>Kupowanie bez sprawdzenia zgodności:</strong> urządzenie musi pasować do Twojego kotła lub pompy ciepła, zaworów grzejnikowych i typu gniazd elektrycznych.</li>
<li><strong>Przenośne grzejniki</strong>: Podłącz przenośny grzejnik bezpośrednio do gniazdka ściennego, bez przedłużacza, listwy zasilającej ani inteligentnej wtyczki. Wyłącz go przed snem lub przed wyjściem z pokoju.</li>
<li><strong>Mnożenie aplikacji:</strong> postaw na Matter lub centralny hub, aby zarządzać wszystkim w jednym miejscu.</li>
<li><strong>Wiara w gwarantowane oszczędności:</strong> podawane procenty zależą od konkretnego domu, dlatego mierz zużycie przed instalacją i po niej.</li>
</ul>

<h2>Instalacja i bezpieczeństwo</h2>
<p>Inteligentne gniazdka i głowice termostatyczne montuje się bez narzędzi. Termostat przewodowy podłączony do kotła i licznik w rozdzielnicy wymagają natomiast ingerencji w instalację elektryczną: odetnij zasilanie, a w razie wątpliwości wezwij wykwalifikowanego elektryka. Nigdy nie podłączaj urządzenia o mocy większej niż dopuszczalne obciążenie inteligentnego gniazdka i nie wpinaj listew zasilających jedna w drugą.</p>

<h2>Nasz werdykt</h2>
<p>W większości domów i mieszkań z grzejnikami wodnymi najskuteczniej zacząć od zestawu <strong>tado Smart Radiator Thermostat X Starter Kit</strong>, ponieważ wpływa on na największą pozycję w zużyciu energii. Przy kotle i jednym centralnym termostacie <strong>Netatmo Smart Thermostat</strong> pozostaje prostym i niezawodnym wyborem. Do pomiarów przy niewielkim budżecie najbardziej przystępne jest <strong>Tapo P110M</strong>, najbardziej elastyczne – <strong>Shelly Plug S Gen3</strong>, a <strong>Shelly Pro 3EM</strong> pokazuje pełny obraz zużycia w całym domu, zwłaszcza z fotowoltaiką. Jeśli chcesz zgłębić temat ogrzewania, przeczytaj nasz poradnik <a href="/pl/blog/thermostat-connecte-pompe-chaleur">o inteligentnym termostacie do pompy ciepła</a>.</p>`,
    sv: `<p>Ett smart hem sänker energiförbrukningen på riktigt när det tar sig an värmen först: en smart termostat eller smarta elementtermostater som styrs rum för rum, till exempel <strong>tado X</strong>, påverkar den största kostnadsposten. Därefter kommer mätningen (smarta pluggar och energimätare) som visar var energin går till spillo, och sedan några enkla automationer. Prylar som varken styr värmen eller strömslukande apparater sparar nästan ingenting.</p>
<p>Den här guiden bygger inte på egna provningar: vi jämför produkterna utifrån tillverkarnas produktblad, oberoende utvärderingar och verifierade köparomdömen. Hur mycket du sparar beror alltid på din bostad, hur välisolerad den är, hur du värmer upp den och dina vanor. Siffrorna nedan är därför storleksordningar, aldrig löften.</p>

<h2>Här tar energin vägen i ett hem</h2>
<p>Enligt Eurostat står uppvärmningen av bostaden för ungefär två tredjedelar av hushållens slutliga energianvändning i EU. Varmvattnet kommer långt efter, följt av belysning och elektriska apparater. Den fördelningen visar vad som ska prioriteras: en produkt som styr värmen bättre gör nästan alltid mer nytta än en smart lampa.</p>
<p>Den franska energimyndigheten ADEME räknar med att varje grad lägre inomhustemperatur minskar energiåtgången för uppvärmningen med ungefär 7 %. Det är precis vad en bra smart termostat gör: den sänker temperaturen när ingen är hemma, på natten och i rum som inte används, utan att du behöver tänka på det. Apparater i viloläge drar lite var för sig, men de drar dygnet runt, och därför lönar det sig att mäta dem innan du stänger av dem.</p>

<h2>Så väljer du rätt</h2>
<h3>Passar den ditt värmesystem?</h3>
<p>Kontrollera det först. En trådbunden termostat kopplas till en värmepanna eller en värmepump (på/av via potentialfri kontakt eller ett modulerande protokoll, beroende på modell). Smarta elementtermostater skruvas på ventilerna till vattenburna element. Elelement styrs oftast via en separat styrledning (i Frankrike det så kallade fil pilote) eller är smarta modeller i sig. Använd tillverkarens kompatibilitetsverktyg innan du köper.</p>
<h3>Protokoll: Matter, Thread, wifi eller Zigbee</h3>
<p>Matter gör att produkter från olika märken fungerar ihop i Apple Home, Google Home, Amazon Alexa eller SmartThings. Thread är ett energisnålt nätverk där enheterna skickar signalen vidare till varandra (mesh), och passar batteridrivna produkter. Wifi kräver ingen brygga men belastar hemnätverket när antalet enheter växer. I vår <a href="/sv/blog/maison-connectee-matter-thread-2026">guide till Matter och Thread</a> går vi igenom valen mer i detalj.</p>
<h3>Mätning av förbrukningen</h3>
<p>En plugg som mäter den aktuella effekten och summerar antalet kWh visar vad en apparat faktiskt kostar att använda. En energimätare i elcentralen ger dig helhetsbilden för hela bostaden, inklusive eventuell solelsproduktion.</p>
<h3>Lokal styrning och abonnemang</h3>
<p>Kontrollera om automationerna fungerar utan tillverkarens moln och om vissa funktioner kräver abonnemang. Det handlar lika mycket om tillförlitlighet som om kostnaden på lång sikt.</p>

<h2>Produkterna att satsa på 2026</h2>
<h3>tado Smart Radiator Thermostat X Starter Kit: bäst totalt</h3>
<p>Startpaketet tado X består av en smart elementtermostat och Bridge X, som fungerar som Thread Border Router (gränsrouter för Thread). Termostaten är Matter-kompatibel, passar de flesta elementventiler tack vare de medföljande adaptrarna och drivs av ett laddningsbart batteri. Allt går att styra i tados app eller via Apple Home, Google Home och Alexa.</p>
<p><strong>Styrkor:</strong> styrning rum för rum, monteras utan verktyg på vattenburna element, ett komplett ekosystem (trådbunden termostat, sensorer, fler elementtermostater). <strong>Svagheter:</strong> X-serien fungerar inte med äldre tado-produkter av typen V3+, och vissa avancerade automationer, som automatisk geofencing (styrning efter var mobilen befinner sig), ingår i det frivilliga abonnemanget Auto-Assist. <strong>Passar för:</strong> bostäder med vattenburna element där du vill sluta värma upp tomma rum.</p>
<h3>Netatmo Smart Thermostat: det säkra valet för en värmepanna</h3>
<p>Termostaten från Netatmo ersätter en vanlig rumstermostat och styr värmepannan via ett relä. Funktionen Auto-Adapt räknar ut när värmen ska slås på med hänsyn till hur välisolerad bostaden är och till utomhustemperaturen, och appen skickar en månadsrapport om förbrukningen. Den fungerar med Apple HomeKit, Alexa och Google Assistant.</p>
<p><strong>Styrkor:</strong> enkla inställningar, regelbundna rapporter, diskret design. <strong>Svagheter:</strong> bara en värmezon om du inte lägger till smarta elementtermostater, och en på/av-styrning som inte passar alla värmepumpar. <strong>Passar för:</strong> villor och lägenheter med egen värmepanna och en central termostat.</p>
<h3>TP-Link Tapo P110M: den enklaste mätpluggen att börja med</h3>
<p>Tapo P110M är en Matter-certifierad smart plugg med wifi som mäter förbrukningen hos apparaten som är inkopplad. Appen visar historiken i kWh, och du kan fylla i ditt elpris för att räkna fram kostnaden. Den fungerar med Apple Home, Alexa, Google Home och SmartThings, och den kompakta formen gör att uttaget bredvid förblir fritt.</p>
<p><strong>Styrkor:</strong> inbyggt stöd för Matter, snabb installation, perfekt för att kartlägga vilka apparater som drar mest. <strong>Svagheter:</strong> bara wifi på 2,4 GHz, färre avancerade funktioner än Shelly. <strong>Passar för:</strong> dig som vill mäta flera apparater utan att det kostar för mycket.</p>
<h3>Shelly Plug S Gen3: pluggen för den som vill mer</h3>
<p>Shelly Plug S Gen3 mäter effekten, klarar laster upp till 2 500 W, är Matter-certifierad och behöver ingen hubb. Det som skiljer den från mängden är det lokala API:et och den omtyckta integrationen med Home Assistant, som låter dig starta automationer när effekten passerar ett visst värde (till exempel en notis när tvättmaskinen är klar).</p>
<p><strong>Styrkor:</strong> lokal styrning, många möjligheter till automation, kan fungera som wifi-förstärkare. <strong>Svagheter:</strong> mer tekniska inställningar. Kontrollera också att du köper rätt kontakttyp för ditt land. <strong>Passar för:</strong> dig som använder Home Assistant eller vill finjustera dina automationer.</p>
<h3>Shelly Pro 3EM: överblick över hela bostaden</h3>
<p>Shelly Pro 3EM är en energimätare för DIN-skena med strömtänger som fungerar på både enfas och trefas. Den mäter i båda riktningarna, förbrukning och produktion, vilket gör den användbar om du har solceller. Den finns i versioner för 120 A och 400 A, med en uppgiven noggrannhet på 1 %, och ansluts via wifi eller Ethernet, lokalt eller via molnet.</p>
<p><strong>Styrkor:</strong> fullständig bild av bostadens förbrukning, uppföljning av hur mycket solel du använder själv, historiken sparas i enheten. <strong>Svagheter:</strong> monteras i elcentralen, ett jobb för en behörig elektriker. <strong>Passar för:</strong> hushåll med solceller, värmepump eller laddbox. Vår <a href="/sv/blog/compteur-energie-connecte-comparatif">jämförelse av smarta energimätare</a> tar också upp lösningar som inte kräver något installationsarbete.</p>
<h3>Aqara Presence Sensor FP2: värm och tänd bara i rum där någon är</h3>
<p>FP2 använder en radar med millimetervågor som känner av människor även när de sitter stilla, till skillnad från vanliga rörelsesensorer med infrarött (PIR). Den täcker upp till 40 m², kan dela upp ett rum i 30 zoner, följer flera personer och fungerar via wifi på 2,4 GHz utan hubb från Aqara, med Apple Home, Alexa, Google Home och Home Assistant.</p>
<p><strong>Styrkor:</strong> känner pålitligt av någon som läser eller arbetar, zonerna går att anpassa. <strong>Svagheter:</strong> strömförsörjs via USB-kabel, zonerna kräver noggrann inställning. <strong>Passar för:</strong> dig som vill att lampor och värme stängs av i rum som verkligen är tomma.</p>

<h2>Jämförelsetabell</h2>
<table>
<thead>
<tr><th>Produkt</th><th>Roll</th><th>Uppkoppling</th><th>Bäst för</th></tr>
</thead>
<tbody>
<tr><td>tado Smart Radiator Thermostat X Starter Kit</td><td>Styrning rum för rum</td><td>Thread, Matter (Bridge X)</td><td>Vattenburna element</td></tr>
<tr><td>Netatmo Smart Thermostat</td><td>Termostat för värmepanna</td><td>Wifi, HomeKit</td><td>Egen värmepanna</td></tr>
<tr><td>TP-Link Tapo P110M</td><td>Mätning per apparat</td><td>Wifi, Matter</td><td>Kartlägga förbrukningen</td></tr>
<tr><td>Shelly Plug S Gen3</td><td>Mätning och automation</td><td>Wifi, Matter, Bluetooth</td><td>Home Assistant</td></tr>
<tr><td>Shelly Pro 3EM</td><td>Mätare för hela bostaden</td><td>Wifi, Ethernet</td><td>Solceller, värmepump</td></tr>
<tr><td>Aqara Presence Sensor FP2</td><td>Närvarodetektering</td><td>Wifi 2,4 GHz</td><td>Rum som används ibland</td></tr>
</tbody>
</table>
<p>Hela vårt urval av <a href="/sv/energie-domotique/thermostats">smarta termostater</a> och <a href="/sv/energie-domotique/compteurs-energie">energimätare</a> hittar du i katalogen.</p>

<h2>Ett räkneexempel i kWh</h2>
<p>En apparat som drar 10 W dygnet runt, som en tv-box eller en högtalare i viloläge, förbrukar 10 W × 8 760 timmar, alltså ungefär 88 kWh per år. Räknat med ett exempelpris på 2,75 kr/kWh (byt ut det mot ditt eget elpris, som står på elräkningen) blir det cirka 240 kr per år för en enda apparat. En smart plugg som stänger av sådana apparater på natten och när du inte är hemma tar bort en stor del av den kostnaden.</p>
<p>Samma resonemang gäller värmen: om din bostad drar 10 000 kWh per år för uppvärmning motsvarar en grad lägre medeltemperatur, enligt tumregeln från ADEME, ungefär 700 kWh mindre. En styrning som sänker temperaturen i tomma rum och på natten påverkar precis den posten.</p>

<h2>Automationerna som verkligen sparar energi</h2>
<ul>
<li><strong>Natt- och bortaschema:</strong> sänk temperaturen på natten och på dagen när ingen är hemma.</li>
<li><strong>Öppet fönster:</strong> stäng av elementet när ett fönster står öppet för vädring.</li>
<li><strong>Släck allt på en gång:</strong> en rutin, ”Jag går hemifrån”, som släcker lamporna och stänger av pluggarna till apparater i viloläge.</li>
<li><strong>Närvaro rum för rum:</strong> släck lamporna när sensorn inte längre känner av någon.</li>
<li><strong>Solel:</strong> starta en apparat med timerfunktion när produktionen är större än förbrukningen, om du har <a href="/sv/blog/balkonkraftwerk-panneau-solaire-balcon">balkongsolceller</a> eller solceller på taket.</li>
</ul>

<h2>Misstag att undvika</h2>
<ul>
<li><strong>Att börja med belysningen:</strong> LED-lampor drar redan lite; den stora vinsten finns i uppvärmningen.</li>
<li><strong>Att köpa utan att kontrollera kompatibiliteten:</strong> värmepanna, värmepump, elementventiler och kontakttyp måste stämma.</li>
<li><strong>Portabla värmare</strong>: Anslut en portabel värmare direkt till ett vägguttag, utan förlängningssladd, grenuttag eller smart plugg. Stäng av den innan du går och lägger dig eller lämnar rummet.</li>
<li><strong>Att samla på appar:</strong> välj Matter eller en central hubb så att du styr allt på ett ställe.</li>
<li><strong>Att lita på utlovade besparingar:</strong> procentsatserna beror på bostaden; mät före och efter.</li>
</ul>

<h2>Installation och säkerhet</h2>
<p>Smarta pluggar och elementtermostater monteras utan verktyg. En trådbunden termostat som kopplas till värmepannan eller en mätare i elcentralen innebär däremot ingrepp i en elinstallation: bryt strömmen och anlita en behörig elektriker om du är det minsta osäker. Koppla aldrig in en apparat med högre effekt än den smarta pluggen klarar, och undvik att koppla grenuttag efter varandra.</p>

<h2>Vårt omdöme</h2>
<p>I de flesta bostäder med vattenburna element är <strong>tado Smart Radiator Thermostat X Starter Kit</strong> den mest effektiva starten, eftersom den påverkar den största förbrukningsposten. Har du en värmepanna och en enda central termostat är <strong>Netatmo Smart Thermostat</strong> fortfarande ett enkelt och pålitligt val. För mätning med liten budget är <strong>Tapo P110M</strong> enklast att börja med, <strong>Shelly Plug S Gen3</strong> den mest flexibla, och <strong>Shelly Pro 3EM</strong> ger hela bilden av bostaden, särskilt om du har solceller. Vill du fördjupa dig i uppvärmningen kan du läsa vår guide om <a href="/sv/blog/thermostat-connecte-pompe-chaleur">smart termostat och värmepump</a>.</p>`,
    us: `<p>A smart home really does cut energy use when it goes after heating first: a smart thermostat or room-by-room smart radiator valves such as the <strong>tado X</strong> target the biggest item on the bill. Next comes measurement (smart plugs and energy monitors) to track down waste, then a few simple automations. Gadgets that control neither heating nor power-hungry appliances save almost nothing.</p>
<p>This guide isn’t based on in-house testing: it compares devices using manufacturer specs, independent reviews and verified owner reviews. Savings always depend on your home, its insulation, your heating system and your habits, so the figures below are ballpark estimates, never promises.</p>

<h2>Where a home’s energy goes</h2>
<p>According to Eurostat, space heating accounts for roughly two-thirds of the final energy used by households in the European Union. Water heating comes a distant second, followed by lighting and appliances. That split sets the priorities: a device that controls heating better will almost always do more than a smart bulb.</p>
<p>France’s energy agency ADEME estimates that turning your thermostat down by 1°C (about 2°F) cuts heating use by about 7%. That’s exactly what a good smart thermostat does: it lowers the temperature when nobody’s home, at night and in empty rooms, without you having to think about it. Devices on standby draw little power individually, but they draw it around the clock, which is why it pays to measure them before you turn them off.</p>

<h2>How to choose</h2>
<h3>Compatibility with your heating system</h3>
<p>Check this first. A wired thermostat connects to a boiler or heat pump (an on/off dry contact or a modulating protocol, depending on the model); smart radiator valves screw onto the valves of hot-water radiators; electric heaters are usually controlled through a pilot wire (a common setup in France) or are smart models in their own right. Use the manufacturer’s compatibility checker before you buy.</p>
<h3>Protocol: Matter, Thread, Wi-Fi or Zigbee</h3>
<p>Matter lets devices from different brands work together in Apple Home, Google Home, Amazon Alexa or SmartThings. Thread is a low-power mesh network suited to battery-powered devices. Wi-Fi needs no bridge, but it puts more load on your home network as devices multiply. Our <a href="/us/blog/maison-connectee-matter-thread-2026">Matter and Thread guide</a> explains these choices in detail.</p>
<h3>Energy monitoring</h3>
<p>A plug that measures real-time power and adds up the kWh tells you what an appliance really costs to run. A monitor installed in your electrical panel gives you the whole-home picture, including any solar production.</p>
<h3>Local control and subscriptions</h3>
<p>Check whether automations run without the manufacturer’s cloud and whether some features require a subscription. It matters for reliability as much as for long-term cost.</p>

<h2>The devices to prioritize in 2026</h2>
<h3>tado Smart Radiator Thermostat X Starter Kit: best overall</h3>
<p>The tado X starter kit pairs a smart radiator thermostat with the Bridge X, which acts as a Thread border router. The thermostat is Matter compatible, fits most radiator valves with the included adapters and runs on a rechargeable battery. You can control everything from the tado app or from Apple Home, Google Home and Alexa.</p>
<p><strong>Pros:</strong> room-by-room control, tool-free installation on hot-water radiators, a complete ecosystem (wired thermostat, sensors, extra valves). <strong>Cons:</strong> the X range doesn’t work with older tado V3+ products, and some advanced automations, such as automatic geofencing, are part of the optional Auto-Assist subscription. <strong>Best for:</strong> homes with hot-water radiators that want to stop heating empty rooms.</p>
<h3>Netatmo Smart Thermostat: the safe choice for a boiler</h3>
<p>The Netatmo thermostat replaces a standard wall thermostat and switches the boiler through a relay. Its Auto-Adapt feature works out when to start heating based on your home’s insulation and the outdoor temperature, and the app sends a monthly energy report. It works with Apple HomeKit, Alexa and Google Assistant.</p>
<p><strong>Pros:</strong> simple settings, regular reports, understated design. <strong>Cons:</strong> a single heating zone unless you add smart valves, and on/off control that doesn’t suit every heat pump. <strong>Best for:</strong> houses and apartments with their own boiler and one central thermostat.</p>
<h3>TP-Link Tapo P110M: the most affordable energy-monitoring plug</h3>
<p>The Tapo P110M is a Matter-certified Wi-Fi smart plug that measures the energy use of whatever is plugged into it. The app shows your kWh history and lets you enter your electricity rate to estimate the cost. It works with Apple Home, Alexa, Google Home and SmartThings, and its compact shape leaves the other outlet free.</p>
<p><strong>Pros:</strong> native Matter, quick setup, ideal for auditing power-hungry appliances. <strong>Cons:</strong> 2.4 GHz Wi-Fi only, fewer advanced features than Shelly. <strong>Best for:</strong> anyone who wants to measure several appliances on a modest budget.</p>
<h3>Shelly Plug S Gen3: the plug for power users</h3>
<p>The Shelly Plug S Gen3 monitors power, handles loads up to 2,500 W, is Matter certified and needs no hub. It stands out for its local API and its popular Home Assistant integration, which lets you trigger automations at a power threshold (for example, a notification when the washer is done).</p>
<p><strong>Pros:</strong> local control, lots of automation options, a built-in Wi-Fi range extender. <strong>Cons:</strong> more technical settings. Check the plug type sold for your country, too. <strong>Best for:</strong> Home Assistant users and anyone who wants fine-grained automations.</p>
<h3>Shelly Pro 3EM: the whole-home view</h3>
<p>The Shelly Pro 3EM is a DIN-rail energy meter with CT clamps that works on single-phase and three-phase power. It measures in both directions, consumption and production, which makes it useful with solar panels. It comes in 120 A and 400 A versions with a stated accuracy of 1%, and it connects over Wi-Fi or Ethernet, locally or through the cloud.</p>
<p><strong>Pros:</strong> a complete view of your home, solar self-consumption tracking, history stored on the device. <strong>Cons:</strong> it goes inside your electrical panel, a job for a licensed electrician. <strong>Best for:</strong> homes with solar panels, a heat pump or an EV charger. Our <a href="/us/blog/compteur-energie-connecte-comparatif">home energy monitor comparison</a> also covers options that don’t require any wiring work.</p>
<h3>Aqara Presence Sensor FP2: heat and light only the rooms you’re using</h3>
<p>The FP2 uses millimeter-wave radar that detects people even when they’re sitting still, unlike standard infrared motion sensors. It covers up to 430 sq ft (40 m²), can split a room into 30 zones, tracks several people and runs on 2.4 GHz Wi-Fi without an Aqara hub, with Apple Home, Alexa, Google Home and Home Assistant.</p>
<p><strong>Pros:</strong> reliable detection of someone who’s reading or working, customizable zones. <strong>Cons:</strong> powered by a USB cable, and setting up the zones takes some care. <strong>Best for:</strong> anyone who wants the lights and heat off in rooms that are truly empty.</p>

<h2>Comparison table</h2>
<table>
<thead>
<tr><th>Device</th><th>Role</th><th>Connectivity</th><th>Best for</th></tr>
</thead>
<tbody>
<tr><td>tado Smart Radiator Thermostat X Starter Kit</td><td>Room-by-room control</td><td>Thread, Matter (Bridge X)</td><td>Hot-water radiators</td></tr>
<tr><td>Netatmo Smart Thermostat</td><td>Boiler thermostat</td><td>Wi-Fi, HomeKit</td><td>Homes with their own boiler</td></tr>
<tr><td>TP-Link Tapo P110M</td><td>Per-appliance monitoring</td><td>Wi-Fi, Matter</td><td>Auditing energy use</td></tr>
<tr><td>Shelly Plug S Gen3</td><td>Monitoring and automation</td><td>Wi-Fi, Matter, Bluetooth</td><td>Home Assistant</td></tr>
<tr><td>Shelly Pro 3EM</td><td>Whole-home energy monitor</td><td>Wi-Fi, Ethernet</td><td>Solar, heat pump</td></tr>
<tr><td>Aqara Presence Sensor FP2</td><td>Presence detection</td><td>2.4 GHz Wi-Fi</td><td>Rooms used on and off</td></tr>
</tbody>
</table>
<p>See our full selection of <a href="/us/energie-domotique/thermostats">smart thermostats</a> and <a href="/us/energie-domotique/compteurs-energie">home energy monitors</a> in our catalog.</p>

<h2>A worked example in kWh</h2>
<p>A device that draws 10 W around the clock, such as a cable box or a speaker left on standby, uses 10 W × 8,760 hours, or about 88 kWh a year. At an example rate of 20 cents per kWh (check the rate on your utility bill), that’s about $18 a year for a single device. A smart plug that cuts power to these devices overnight and while you’re out eliminates a good share of that.</p>
<p>The same logic applies to heating: if your home uses 10,000 kWh a year for heating, lowering the average temperature by 1°C (about 2°F) works out, by ADEME’s rule of thumb, to about 700 kWh less. Controls that turn the setpoint down in empty rooms and at night pull exactly this lever.</p>

<h2>Automations that really save energy</h2>
<ul>
<li><strong>Night and away schedules:</strong> turn the heat down at night and during the day when no one’s home.</li>
<li><strong>Open-window detection:</strong> shut off the radiator while a window is open to air out the room.</li>
<li><strong>One-tap shutoff:</strong> a “Leaving home” routine that turns off the lights and the plugs feeding standby devices.</li>
<li><strong>Room-by-room presence:</strong> turn off the lights when the sensor no longer detects anyone.</li>
<li><strong>Solar:</strong> start a programmable appliance when production exceeds consumption, if you have <a href="/us/blog/balkonkraftwerk-panneau-solaire-balcon">balcony solar panels</a> or a rooftop system.</li>
</ul>

<h2>Mistakes to avoid</h2>
<ul>
<li><strong>Starting with lighting:</strong> LEDs already use little power; the real gains are in heating.</li>
<li><strong>Buying without checking compatibility:</strong> your boiler, heat pump, radiator valves and plug type all have to match.</li>
<li><strong>Portable space heaters</strong>: Plug a portable space heater directly into a wall outlet, without an extension cord, power strip, or smart plug. Turn it off before going to sleep or leaving the room.</li>
<li><strong>Piling up apps:</strong> favor Matter or a central hub so you can manage everything in one place.</li>
<li><strong>Believing in guaranteed savings:</strong> advertised percentages depend on the home; measure before and after.</li>
</ul>

<h2>Installation and safety</h2>
<p>Smart plugs and radiator valves install without tools. A wired thermostat connected to the boiler or a monitor installed in your electrical panel, however, means working on your home’s wiring: turn off the power at the breaker and, if you have any doubt, hire a licensed electrician and check whether your area requires a permit. Never plug in an appliance that draws more than the smart plug is rated for, and avoid daisy-chaining power strips.</p>

<h2>The bottom line</h2>
<p>For most homes heated by hot-water radiators, the <strong>tado Smart Radiator Thermostat X Starter Kit</strong> is the most effective place to start because it targets the biggest energy user. With a boiler and a single central thermostat, the <strong>Netatmo Smart Thermostat</strong> remains a simple, reliable choice. For monitoring on a budget, the <strong>Tapo P110M</strong> is the most affordable, the <strong>Shelly Plug S Gen3</strong> the most flexible, and the <strong>Shelly Pro 3EM</strong> gives you the complete picture, especially with solar. To dig deeper into heating, read our <a href="/us/blog/thermostat-connecte-pompe-chaleur">smart thermostat and heat pump guide</a>.</p>`,
    ca: `<p>A smart home genuinely cuts energy use when it tackles heating first: a smart thermostat or room-by-room smart radiator valves such as the <strong>tado X</strong> act on the biggest item on your bill. Next comes measurement (smart plugs and energy monitors) to find waste, then a few simple automations; gadgets that control neither heating nor power-hungry appliances save almost nothing.</p>
<p>This guide is not based on in-house testing: it compares devices using manufacturer specifications, independent reviews and verified buyer reviews. Savings always depend on your home, its insulation, your heating system and your habits, so the figures below are ballpark figures, never promises.</p>

<h2>Where a home’s energy goes</h2>
<p>According to Eurostat, space heating accounts for roughly two-thirds of the final energy used by households in the European Union. Hot water comes a long way behind, followed by lighting and appliances. That split sets the priorities: a device that controls heating better will almost always do more than a smart bulb.</p>
<p>France’s energy agency, ADEME, estimates that lowering your heating setpoint by 1°C cuts heating consumption by about 7%. That’s exactly what a good smart thermostat does: it lowers the temperature when nobody is home, at night or in empty rooms, without you having to think about it. Devices on standby use little power individually, but they draw it around the clock, which is why it pays to measure them before switching them off.</p>

<h2>How to choose</h2>
<h3>Compatibility with your heating</h3>
<p>Check this first. A wired thermostat connects to a furnace, boiler or heat pump (on/off dry contact or a modulating protocol, depending on the model); smart radiator valves screw onto the valves of hot-water radiators; electric heaters are either smart models themselves or, in France, usually controlled through a pilot wire (fil pilote). Use the manufacturer’s compatibility checker before you buy.</p>
<h3>Protocol: Matter, Thread, Wi-Fi or Zigbee</h3>
<p>Matter lets devices from different brands work together in Apple Home, Google Home, Amazon Alexa or SmartThings. Thread is a low-power mesh network suited to battery-powered devices. Wi-Fi needs no bridge, but it puts more load on your home network as devices multiply. Our <a href="/ca/blog/maison-connectee-matter-thread-2026">Matter and Thread guide</a> explains these choices in detail.</p>
<h3>Energy measurement</h3>
<p>A plug that measures instantaneous power and totals the kWh tells you what an appliance really costs to run. A monitor installed in your electrical panel gives you the whole-home picture, including any solar production.</p>
<h3>Local control and subscriptions</h3>
<p>Check whether automations run without the manufacturer’s cloud and whether some features require a subscription. It matters for reliability as much as for long-term cost.</p>

<h2>The devices to prioritize in 2026</h2>
<h3>tado Smart Radiator Thermostat X Starter Kit: best overall</h3>
<p>The tado X starter kit pairs a smart radiator thermostat with the Bridge X, which acts as a Thread border router. The thermostat is Matter compatible, fits most radiator valves thanks to the supplied adapters and runs on a rechargeable battery. Everything can be controlled from the tado app or from Apple Home, Google Home and Alexa.</p>
<p><strong>Strengths:</strong> room-by-room control, tool-free installation on hot-water radiators, a complete ecosystem (wired thermostat, sensors, extra valves). <strong>Limitations:</strong> the X range isn’t compatible with older tado V3+ products, and some advanced automations, such as automatic geofencing, are part of the optional Auto-Assist subscription. <strong>Who it’s for:</strong> homes with hot-water radiators that want to stop heating empty rooms.</p>
<h3>Netatmo Smart Thermostat: the safe choice for a boiler</h3>
<p>The Netatmo thermostat replaces a standard room thermostat and switches the boiler through a relay. Its Auto-Adapt feature anticipates when to start heating based on your home’s insulation and the outdoor temperature, and the app sends a monthly energy report. It works with Apple HomeKit, Alexa and Google Assistant.</p>
<p><strong>Strengths:</strong> simple settings, regular reports, discreet design. <strong>Limitations:</strong> a single heating zone unless you add smart valves, and on/off control that doesn’t suit every heat pump. <strong>Who it’s for:</strong> houses and apartments with their own boiler and one central thermostat.</p>
<h3>TP-Link Tapo P110M: the easiest energy-monitoring plug to start with</h3>
<p>The Tapo P110M is a Matter-certified Wi-Fi plug that measures the consumption of whatever is plugged into it. The app shows your kWh history and lets you enter your electricity rate to estimate the cost. It works with Apple Home, Alexa, Google Home and SmartThings, and its compact shape leaves the neighbouring outlet free.</p>
<p><strong>Strengths:</strong> native Matter, quick setup, ideal for auditing power-hungry appliances. <strong>Limitations:</strong> 2.4 GHz Wi-Fi only, fewer advanced features than Shelly. <strong>Who it’s for:</strong> anyone who wants to measure several appliances on a modest budget.</p>
<h3>Shelly Plug S Gen3: the plug for advanced users</h3>
<p>The Shelly Plug S Gen3 meters power, handles loads up to 2,500 W, is Matter certified and needs no hub. It stands out for its local API and its popular Home Assistant integration, which lets you trigger automations on a power threshold (for example, a notification when the washer is done).</p>
<p><strong>Strengths:</strong> local control, lots of automation options, Wi-Fi range extender function. <strong>Limitations:</strong> more technical settings. Also check that the version you buy has the right plug for your outlets. <strong>Who it’s for:</strong> Home Assistant users and anyone who wants fine-grained automations.</p>
<h3>Shelly Pro 3EM: the whole-home view</h3>
<p>The Shelly Pro 3EM is a DIN-rail energy meter with current clamps that works on single-phase and three-phase supplies. It measures in both directions, consumption and production, which makes it useful with solar panels. It comes in 120 A and 400 A versions, with a stated accuracy of 1%, and connects over Wi-Fi or Ethernet, locally or through the cloud.</p>
<p><strong>Strengths:</strong> a complete view of the home, solar self-consumption tracking, history stored on the device. <strong>Limitations:</strong> it’s installed in the electrical panel, a job for a licensed electrician. <strong>Who it’s for:</strong> homes with solar panels, a heat pump or an EV charger. Our <a href="/ca/blog/compteur-energie-connecte-comparatif">home energy monitor comparison</a> also covers options that need no wiring work.</p>
<h3>Aqara Presence Sensor FP2: heat and light only occupied rooms</h3>
<p>The FP2 uses millimetre-wave radar that detects people even when they’re sitting still, unlike conventional infrared motion sensors. It covers up to 40 m² (about 430 sq. ft.), can split a room into 30 zones, tracks several people and runs on 2.4 GHz Wi-Fi without an Aqara hub, with Apple Home, Alexa, Google Home and Home Assistant.</p>
<p><strong>Strengths:</strong> reliable detection of someone reading or working, customizable zones. <strong>Limitations:</strong> it’s powered by a USB cable, and setting up zones takes some care. <strong>Who it’s for:</strong> anyone who wants lights and heating off in rooms that are genuinely empty.</p>

<h2>Comparison table</h2>
<table>
<thead>
<tr><th>Device</th><th>Role</th><th>Connectivity</th><th>Best for</th></tr>
</thead>
<tbody>
<tr><td>tado Smart Radiator Thermostat X Starter Kit</td><td>Room-by-room control</td><td>Thread, Matter (Bridge X)</td><td>Hot-water radiators</td></tr>
<tr><td>Netatmo Smart Thermostat</td><td>Boiler thermostat</td><td>Wi-Fi, HomeKit</td><td>Homes with their own boiler</td></tr>
<tr><td>TP-Link Tapo P110M</td><td>Per-appliance metering</td><td>Wi-Fi, Matter</td><td>Tracking energy use</td></tr>
<tr><td>Shelly Plug S Gen3</td><td>Metering and automation</td><td>Wi-Fi, Matter, Bluetooth</td><td>Home Assistant</td></tr>
<tr><td>Shelly Pro 3EM</td><td>Whole-home monitor</td><td>Wi-Fi, Ethernet</td><td>Solar, heat pump</td></tr>
<tr><td>Aqara Presence Sensor FP2</td><td>Presence detection</td><td>2.4 GHz Wi-Fi</td><td>Rooms used on and off</td></tr>
</tbody>
</table>
<p>See our full selection of <a href="/ca/energie-domotique/thermostats">smart thermostats</a> and <a href="/ca/energie-domotique/compteurs-energie">home energy monitors</a> in the catalogue.</p>

<h2>A worked example in kWh</h2>
<p>A device drawing 10 W around the clock, such as a cable box or speaker left on standby, uses 10 W × 8,760 hours, or about 88 kWh a year. At an example rate of 10¢ per kWh, that’s about $9 a year for a single device (your rate depends on your province and utility, so check your bill). A smart plug that cuts power to these devices at night and while you’re out removes a good share of that.</p>
<p>The same logic applies to heating: if your home uses 10,000 kWh a year for heating, lowering the average temperature by 1°C works out, using ADEME’s rule of thumb, to about 700 kWh less. Heating control that lowers the setpoint in empty rooms and at night works on exactly this lever.</p>

<h2>Automations that really save energy</h2>
<ul>
<li><strong>Night and away schedule:</strong> lower the heating setpoint at night and during the day when nobody’s home.</li>
<li><strong>Open-window detection:</strong> turn the heat off while a window is open to air out the room.</li>
<li><strong>Everything off:</strong> a “Leaving home” routine that turns off the lights and the plugs of standby devices.</li>
<li><strong>Room-by-room presence:</strong> switch off the lights when the sensor no longer detects anyone.</li>
<li><strong>Solar:</strong> start a programmable appliance when production exceeds consumption, if you have <a href="/ca/blog/balkonkraftwerk-panneau-solaire-balcon">balcony solar panels</a> or a rooftop system.</li>
</ul>

<h2>Mistakes to avoid</h2>
<ul>
<li><strong>Starting with lighting:</strong> LEDs already use little power; the real gains are in heating.</li>
<li><strong>Buying without checking compatibility:</strong> your furnace or boiler, heat pump, radiator valves and plug type must all be compatible.</li>
<li><strong>Portable space heaters</strong>: Plug a portable space heater directly into a wall outlet, without an extension cord, power bar or smart plug. Turn it off before leaving the room and unplug it before going to bed or leaving home.</li>
<li><strong>Collecting apps:</strong> favour Matter or a central hub to manage everything in one place.</li>
<li><strong>Believing in guaranteed savings:</strong> advertised percentages depend on the home; measure before and after.</li>
</ul>

<h2>Installation and safety</h2>
<p>Smart plugs and radiator valves install without tools. A wired thermostat connected to your furnace or boiler, or a monitor installed in your electrical panel, does mean working on your electrical system: turn off the power at the breaker and, if you have any doubt, hire a licensed electrician. Electrical work rules are set by each province and territory. Never plug in an appliance whose power draw exceeds the smart plug’s rating, and avoid daisy-chaining extension cords or power bars.</p>

<h2>Our verdict</h2>
<p>For most homes heated by hot-water radiators, the <strong>tado Smart Radiator Thermostat X Starter Kit</strong> is the most effective starting point because it targets the biggest source of consumption. With a boiler and a single central thermostat, the <strong>Netatmo Smart Thermostat</strong> remains a simple, reliable choice. For metering on a budget, the <strong>Tapo P110M</strong> is the easiest to start with, the <strong>Shelly Plug S Gen3</strong> the most flexible, and the <strong>Shelly Pro 3EM</strong> gives the complete picture, especially with solar. To go further on heating, read our <a href="/ca/blog/thermostat-connecte-pompe-chaleur">smart thermostat and heat pump guide</a>.</p>`,
  },
  faq: [
    {
      question: {
        fr: "Quel équipement domotique fait le plus économiser d’énergie ?",
        en: "Which smart home device saves the most energy?",
        de: "Welches Smart-Home-Gerät spart am meisten Energie?",
        es: "¿Qué equipo domótico ahorra más energía?",
        it: "Quale dispositivo domotico fa risparmiare più energia?",
        nl: "Met welk slim apparaat bespaar je de meeste energie?",
        pl: "Które urządzenie inteligentnego domu pozwala zaoszczędzić najwięcej energii?",
        sv: "Vilken produkt för smarta hem sparar mest energi?",
        us: "Which smart home device saves the most energy?",
        ca: "Which smart home device saves the most energy?",
      },
      answer: {
        fr: "Le pilotage du chauffage, de loin. Le chauffage représente environ deux tiers de l’énergie des ménages en Europe, et l’ADEME estime qu’1 °C de moins réduit sa consommation d’environ 7 %. Un thermostat connecté ou des têtes thermostatiques pièce par pièce agissent directement sur ce poste.",
        en: "Heating control, by far. Heating accounts for about two-thirds of household energy use in Europe, and the French energy agency ADEME estimates that turning the heating down by 1°C cuts heating use by about 7%. A smart thermostat, or smart radiator thermostats in each room, act directly on this.",
        de: "Mit Abstand die Heizungssteuerung. Die Heizung macht in Europa rund zwei Drittel der Haushaltsenergie aus, und laut der französischen Energieagentur ADEME senkt jedes Grad weniger den Heizverbrauch um etwa 7 %. Ein smartes Thermostat oder raumweise gesteuerte Heizkörperthermostate setzen genau dort an.",
        es: "El control de la calefacción, con diferencia. La calefacción supone unos dos tercios de la energía que consumen los hogares europeos, y la ADEME (la agencia francesa de la energía) calcula que bajarla 1 °C reduce su consumo en torno a un 7 %. Un termostato inteligente o unos cabezales termostáticos por habitación actúan justo sobre esa partida.",
        it: "Senza dubbio la gestione del riscaldamento, che in Europa vale circa due terzi dell’energia consumata dalle famiglie. L’agenzia francese ADEME stima che 1 °C in meno riduca i consumi di riscaldamento di circa il 7%. Un termostato smart o delle valvole termostatiche smart in ogni stanza agiscono proprio su questa voce.",
        nl: "Veruit de verwarmingsregeling. Verwarming is goed voor ongeveer twee derde van de energie die huishoudens in Europa verbruiken, en volgens het Franse ADEME verlaagt 1 °C lager stoken het verbruik voor verwarming met ongeveer 7%. Een slimme thermostaat of slimme radiatorknoppen per kamer pakken precies die post aan.",
        pl: "Zdecydowanie inteligentne sterowanie ogrzewaniem. Ogrzewanie odpowiada za około dwie trzecie energii zużywanej przez gospodarstwa domowe w Europie, a według francuskiej agencji ADEME obniżenie temperatury o 1 °C zmniejsza zużycie energii na ogrzewanie o około 7%. Inteligentny termostat lub inteligentne głowice termostatyczne w poszczególnych pokojach wpływają bezpośrednio na tę część zużycia.",
        sv: "Styrningen av värmen, med god marginal. Uppvärmningen står för ungefär två tredjedelar av hushållens energi i Europa, och den franska energimyndigheten ADEME räknar med att en grad lägre minskar energiåtgången för uppvärmningen med ungefär 7 %. En smart termostat eller smarta elementtermostater rum för rum påverkar den posten direkt.",
        us: "Heating control, by far. Heating accounts for about two-thirds of household energy use in Europe, and France’s energy agency ADEME estimates that turning the thermostat down by 1°C (about 2°F) cuts heating use by about 7%. A smart thermostat or room-by-room smart radiator valves act directly on that item.",
        ca: "Heating control, by far. In the European Union, heating accounts for about two-thirds of household energy, and France’s energy agency, ADEME, estimates that lowering the temperature by 1°C cuts heating use by about 7%. A smart thermostat or room-by-room smart radiator valves act directly on that part of your bill.",
      },
    },
    {
      question: {
        fr: "Une prise connectée consomme-t-elle elle-même de l’électricité ?",
        en: "Does a smart plug use electricity itself?",
        de: "Verbraucht eine WLAN-Steckdose selbst Strom?",
        es: "¿El propio enchufe inteligente consume electricidad?",
        it: "Una presa smart consuma a sua volta elettricità?",
        nl: "Verbruikt een slimme stekker zelf stroom?",
        pl: "Czy inteligentne gniazdko samo zużywa prąd?",
        sv: "Drar en smart plugg själv ström?",
        us: "Does a smart plug use electricity itself?",
        ca: "Does a smart plug use electricity itself?",
      },
      answer: {
        fr: "Oui, un peu, car elle reste connectée en permanence. Cette consommation est généralement bien inférieure à celle des appareils en veille qu’elle permet de couper. Consultez la fiche technique du fabricant et réservez les prises aux appareils dont la veille ou l’usage le justifie.",
        en: "Yes, a little, because it stays connected all the time. That draw is usually far lower than the standby consumption of the devices it lets you switch off. Check the manufacturer’s spec sheet, and only use smart plugs on devices whose standby draw or use makes it worthwhile.",
        de: "Ja, ein wenig, weil sie ständig mit dem Netz verbunden ist. Dieser Verbrauch liegt meist deutlich unter dem Standby-Verbrauch der Geräte, die sie abschaltet. Prüfen Sie das Datenblatt des Herstellers und setzen Sie WLAN-Steckdosen nur dort ein, wo Standby-Verbrauch oder Nutzung das rechtfertigen.",
        es: "Sí, un poco, porque está siempre conectado. Ese consumo suele ser muy inferior al de los aparatos en espera que te permite apagar. Consulta la ficha técnica del fabricante y usa estos enchufes solo con los aparatos cuyo consumo en espera o cuyo uso lo justifique.",
        it: "Sì, un po’, perché resta sempre connessa alla rete. Di solito, però, consuma molto meno degli apparecchi in standby che ti permette di spegnere. Controlla la scheda tecnica del produttore e usa le prese smart solo sugli apparecchi per cui lo standby o l’uso lo giustificano.",
        nl: "Ja, een beetje, want hij blijft altijd met je netwerk verbonden. Dat verbruik ligt meestal ver onder het stand-byverbruik van de apparaten die je ermee uitschakelt. Bekijk de specificaties van de fabrikant en gebruik slimme stekkers alleen bij apparaten waarvoor dat loont, door hun stand-byverbruik of door hoe vaak je ze gebruikt.",
        pl: "Tak, choć niewiele, bo cały czas utrzymuje połączenie z siecią. Zwykle pobiera jednak znacznie mniej prądu niż urządzenia w trybie czuwania, które pozwala odłączyć. Sprawdź dane w karcie katalogowej producenta i używaj gniazdek tam, gdzie uzasadnia to pobór w trybie czuwania lub sposób korzystania z urządzenia.",
        sv: "Ja, lite, eftersom den alltid är uppkopplad. Men den drar oftast betydligt mindre än de apparater i viloläge som du kan stänga av med den. Kontrollera tillverkarens produktblad och använd pluggarna till apparater där förbrukningen i viloläge eller användningen motiverar det.",
        us: "Yes, a little, because it stays connected all the time. That draw is usually far lower than the standby power of the devices it lets you turn off. Check the manufacturer’s spec sheet, and put smart plugs on devices whose standby draw or usage makes it worthwhile.",
        ca: "Yes, a little, because it stays connected all the time. That draw is usually far lower than the standby power of the devices it lets you switch off. Check the manufacturer’s spec sheet, and save smart plugs for devices whose standby draw or use makes them worthwhile.",
      },
    },
    {
      question: {
        fr: "Faut-il un électricien pour installer ces équipements ?",
        en: "Do I need an electrician to install these devices?",
        de: "Braucht man für die Installation einen Elektriker?",
        es: "¿Hace falta un electricista para instalar estos equipos?",
        it: "Serve un elettricista per installare questi dispositivi?",
        nl: "Heb je een installateur nodig voor deze apparaten?",
        pl: "Czy do montażu tych urządzeń potrzebny jest elektryk?",
        sv: "Behöver jag en elektriker för att installera de här produkterna?",
        us: "Do I need an electrician to install these devices?",
        ca: "Do I need an electrician to install these devices?",
      },
      answer: {
        fr: "Pas pour les prises connectées, les têtes thermostatiques ni le capteur de présence, qui s’installent sans outil. Un thermostat filaire raccordé à la chaudière et un compteur placé dans le tableau électrique, comme le Shelly Pro 3EM, demandent en revanche une intervention électrique : faites appel à un électricien qualifié en cas de doute.",
        en: "Not for smart plugs, smart radiator thermostats or the presence sensor, which fit without tools. A wired thermostat connected to the boiler and a meter fitted in the consumer unit, such as the Shelly Pro 3EM, do involve electrical work: if in doubt, call a qualified electrician.",
        de: "Für WLAN-Steckdosen, Heizkörperthermostate und den Präsenzsensor nicht, denn sie lassen sich ohne Werkzeug montieren. Ein fest verdrahtetes Thermostat am Heizkessel und ein Energiezähler im Sicherungskasten wie der Shelly Pro 3EM erfordern dagegen Arbeiten an der Elektrik: Beauftragen Sie im Zweifel eine Elektrofachkraft.",
        es: "Para los enchufes inteligentes, los cabezales termostáticos y el sensor de presencia, no: se instalan sin herramientas. En cambio, un termostato cableado a la caldera y un medidor en el cuadro eléctrico, como el Shelly Pro 3EM, sí suponen tocar la instalación eléctrica: si tienes dudas, llama a un electricista cualificado.",
        it: "Non serve per le prese smart, le teste termostatiche e il sensore di presenza, che si montano senza attrezzi. Un termostato cablato alla caldaia e un misuratore nel quadro elettrico, come lo Shelly Pro 3EM, richiedono invece un intervento sull’impianto: nel dubbio, rivolgiti a un elettricista qualificato.",
        nl: "Niet voor slimme stekkers, radiatorknoppen of de aanwezigheidssensor: die installeer je zonder gereedschap. Een bedrade thermostaat op de ketel en een meter in de meterkast, zoals de Shelly Pro 3EM, vragen wel elektrisch werk: schakel bij twijfel een erkende installateur in.",
        pl: "Nie w przypadku inteligentnych gniazdek, głowic termostatycznych ani czujnika obecności, które montuje się bez narzędzi. Termostat przewodowy podłączony do kotła oraz licznik w rozdzielnicy, taki jak Shelly Pro 3EM, wymagają natomiast ingerencji w instalację elektryczną: w razie wątpliwości skorzystaj z pomocy wykwalifikowanego elektryka.",
        sv: "Inte för smarta pluggar, elementtermostater eller närvarosensorn, som monteras utan verktyg. En trådbunden termostat som kopplas till värmepannan och en mätare i elcentralen, som Shelly Pro 3EM, kräver däremot elarbete: anlita en behörig elektriker om du är osäker.",
        us: "Not for smart plugs, radiator valves or the presence sensor, which install without tools. A wired thermostat connected to the boiler or a monitor installed in your electrical panel, such as the Shelly Pro 3EM, does involve electrical work: if you have any doubt, hire a licensed electrician.",
        ca: "Not for smart plugs, radiator valves or the presence sensor, which install without tools. A wired thermostat connected to your furnace or boiler and a monitor installed in the electrical panel, such as the Shelly Pro 3EM, do involve electrical work: hire a licensed electrician if in doubt.",
      },
    },
    {
      question: {
        fr: "Matter est-il indispensable pour économiser de l’énergie ?",
        en: "Is Matter essential for saving energy?",
        de: "Braucht man Matter, um Energie zu sparen?",
        es: "¿Es imprescindible Matter para ahorrar energía?",
        it: "Matter è indispensabile per risparmiare energia?",
        nl: "Heb je Matter nodig om energie te besparen?",
        pl: "Czy Matter jest niezbędny do oszczędzania energii?",
        sv: "Är Matter nödvändigt för att spara energi?",
        us: "Is Matter essential for saving energy?",
        ca: "Is Matter essential for saving energy?",
      },
      answer: {
        fr: "Non, mais il simplifie beaucoup les choses. Matter permet de faire travailler ensemble un thermostat, des prises et des capteurs de marques différentes dans une seule application (Apple Maison, Google Home, Alexa ou SmartThings), ce qui facilite les automatisations qui coupent chauffage et appareils au bon moment.",
        en: "No, but it makes things much simpler. Matter lets a thermostat, plugs and sensors from different brands work together in a single app (Apple Home, Google Home, Alexa or SmartThings), which makes it easier to build automations that switch heating and appliances off at the right time.",
        de: "Nein, aber es vereinfacht vieles. Mit Matter arbeiten Thermostat, Steckdosen und Sensoren verschiedener Marken in einer einzigen App zusammen (Apple Home, Google Home, Alexa oder SmartThings). Das erleichtert Automatisierungen, die Heizung und Geräte zur richtigen Zeit abschalten.",
        es: "No, pero simplifica mucho las cosas. Matter permite que un termostato, enchufes y sensores de marcas distintas funcionen juntos en una sola app (Apple Casa, Google Home, Alexa o SmartThings), lo que facilita las automatizaciones que apagan la calefacción y los aparatos en el momento justo.",
        it: "No, ma semplifica molto le cose. Con Matter termostato, prese e sensori di marche diverse funzionano insieme in un’unica app (Apple Casa, Google Home, Alexa o SmartThings), e diventa più facile creare le automazioni che spengono riscaldamento e apparecchi al momento giusto.",
        nl: "Nee, maar het maakt veel dingen eenvoudiger. Met Matter werken een thermostaat, stekkers en sensoren van verschillende merken samen in één app (Apple Woning, Google Home, Alexa of SmartThings). Zo stel je makkelijker automatiseringen in die verwarming en apparaten op het juiste moment uitzetten.",
        pl: "Nie, ale znacznie ułatwia sprawę. Dzięki Matter termostat, gniazdka i czujniki różnych marek współpracują w jednej aplikacji (Apple Home, Google Home, Alexa lub SmartThings), a to ułatwia tworzenie automatyzacji, które wyłączają ogrzewanie i urządzenia we właściwym momencie.",
        sv: "Nej, men det gör allt mycket enklare. Med Matter kan en termostat, pluggar och sensorer från olika märken fungera ihop i en och samma app (Apple Home, Google Home, Alexa eller SmartThings). Då blir det lättare att skapa automationer som stänger av värme och apparater vid rätt tillfälle.",
        us: "No, but it makes things much simpler. Matter lets a thermostat, plugs and sensors from different brands work together in a single app (Apple Home, Google Home, Alexa or SmartThings), which makes it easier to build automations that turn off the heat and appliances at the right time.",
        ca: "No, but it makes things much simpler. Matter lets a thermostat, plugs and sensors from different brands work together in a single app (Apple Home, Google Home, Alexa or SmartThings), which makes it easier to build automations that switch heating and appliances off at the right time.",
      },
    },
    {
      question: {
        fr: "Comment savoir combien j’économise réellement ?",
        en: "How do I know how much I’m actually saving?",
        de: "Wie lässt sich messen, wie viel man wirklich spart?",
        es: "¿Cómo sé cuánto estoy ahorrando de verdad?",
        it: "Come capisco quanto risparmio davvero?",
        nl: "Hoe weet je hoeveel je echt bespaart?",
        pl: "Jak sprawdzić, ile naprawdę oszczędzam?",
        sv: "Hur vet jag hur mycket jag faktiskt sparar?",
        us: "How can I tell how much I'm actually saving?",
        ca: "How can I tell how much I am really saving?",
      },
      answer: {
        fr: "Mesurez avant et après, en kWh. Relevez votre consommation sur votre compteur ou avec un compteur connecté pendant quelques semaines, installez l’équipement, puis comparez des périodes aux températures extérieures proches. Multipliez ensuite les kWh économisés par le prix du kWh de votre contrat.",
        en: "Measure before and after, in kWh. Read your meter, or use an energy monitor, for a few weeks before you install the device, then compare periods with similar outdoor temperatures. Multiply the kWh saved by the unit rate on your tariff.",
        de: "Messen Sie vorher und nachher, in kWh. Lesen Sie einige Wochen lang Ihren Zähler ab oder nutzen Sie einen smarten Energiezähler, installieren Sie dann das Gerät und vergleichen Sie Zeiträume mit ähnlichen Außentemperaturen. Multiplizieren Sie die eingesparten kWh mit dem kWh-Preis aus Ihrem Vertrag.",
        es: "Mide antes y después, en kWh. Apunta durante unas semanas el consumo que marca tu contador o un medidor inteligente, instala el equipo y compara periodos con temperaturas exteriores parecidas. Después multiplica los kWh ahorrados por el precio del kWh de tu contrato.",
        it: "Misura i consumi prima e dopo, in kWh. Per qualche settimana annota i consumi dal contatore o con un misuratore smart, poi installa il dispositivo e confronta periodi con temperature esterne simili. Infine moltiplica i kWh risparmiati per il prezzo del kWh del tuo contratto.",
        nl: "Meet vooraf en achteraf, in kWh. Noteer een paar weken lang je verbruik via de meter of een energiemonitor, installeer het apparaat en vergelijk periodes met ongeveer dezelfde buitentemperatuur. Vermenigvuldig daarna de bespaarde kWh met de kWh-prijs uit je contract.",
        pl: "Zmierz zużycie przed instalacją i po niej, w kWh. Przez kilka tygodni notuj odczyty z licznika lub z miernika zużycia energii, zainstaluj urządzenie, a potem porównaj okresy o zbliżonej temperaturze na zewnątrz. Na koniec pomnóż zaoszczędzone kWh przez cenę kWh z Twojej umowy.",
        sv: "Mät före och efter, i kWh. Läs av förbrukningen på elmätaren eller med en energimätare under några veckor, installera produkten och jämför sedan perioder med ungefär samma utomhustemperatur. Multiplicera därefter antalet sparade kWh med kWh-priset i ditt elavtal.",
        us: "Measure before and after, in kWh. Track your usage on your electric meter or with an energy monitor for a few weeks, install the device, then compare periods with similar outdoor temperatures. Multiply the kWh you saved by the price per kWh on your utility bill.",
        ca: "Measure before and after, in kWh. Record your consumption on your meter or with an energy monitor for a few weeks, install the device, then compare periods with similar outdoor temperatures. Multiply the kWh saved by the rate per kWh on your electricity bill.",
      },
    },
  ],
}
