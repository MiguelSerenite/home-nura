/** French documentary review of existing pages, 5 December 2026. */
import type { FAQItem } from '@/lib/blog/types'
type HubReview = {
  title: string; subtitle: string; intro: string; description: string
  paths: { href: string; title: string; text: string }[]
  faqs: { question: string; answer: string }[]
  sources: { url: string; title: string }[]
}

export const DOMOTIQUE_HUBS_FR: Readonly<Record<string, HubReview>> = {
  "hubs-domotique": {
    "title": "Choisir un hub pour les appareils que vous possédez",
    "subtitle": "Box généraliste, pont de marque ou équipement Matter : comparez les fonctions utiles avant les logos.",
    "intro": "Notre sélection repose sur les documentations des fabricants, sans essai de portée ni de fiabilité. Une compatibilité doit être vérifiée par référence et par fonction ; nous ne garantissons ni une durée de vie ni une disponibilité universelle des pièces.",
    "description": "Choisissez votre hub selon vos appareils : Homey, Home Assistant, Aqara ou IKEA. Comprenez radios, ponts Matter, fonctionnement local et coûts à prévoir.",
    "paths": [
      {
        "href": "/fr/blog/box-domotique-hub-comparatif",
        "title": "Réunir plusieurs marques",
        "text": "Listez les appareils et comparez Homey Pro, Home Assistant Green et les interfaces nécessaires. Vérifiez aussi les générations proposées."
      },
      {
        "href": "/fr/blog/maison-connectee-matter-thread-2026",
        "title": "Ajouter un appareil Matter ou Thread",
        "text": "Identifiez le contrôleur, le routeur de bordure ou le pont qui manque réellement à votre installation."
      },
      {
        "href": "/fr/blog/interrupteur-connecte-comparatif",
        "title": "Commander un éclairage mural",
        "text": "Vérifiez le câblage et les fonctions avant de choisir le hub associé à l’interrupteur."
      },
      {
        "href": "/fr/energie-domotique/interrupteurs",
        "title": "Explorer les commandes et interrupteurs",
        "text": "Distinguez micromodule, mécanisme filaire et télécommande pour construire un ensemble cohérent."
      }
    ],
    "faqs": [
      {
        "question": "Une box domotique peut-elle commander tous les appareils Zigbee ?",
        "answer": "Non. Le protocole commun ne garantit pas la prise en charge de chaque appareil ni de toutes ses fonctions. Vérifiez la référence dans la liste de compatibilité de la plateforme et les fonctions exposées."
      },
      {
        "question": "Home Assistant Green contient-il une radio Zigbee ou Thread ?",
        "answer": "Non. Green se connecte en Ethernet et demande un équipement radio adapté. Le Connect ZBT-2 peut être configuré en Zigbee ou en Thread, mais pas dans les deux modes simultanément."
      },
      {
        "question": "Homey Pro Early 2023 et Homey Pro 2026 sont-ils identiques ?",
        "answer": "Non. Le fabricant distingue les deux générations, notamment leur mémoire. Les références et les accessoires d’une offre doivent être vérifiés ; une offre Early 2023 ne désigne pas le modèle 2026."
      },
      {
        "question": "Le hub Matter remplace-t-il nécessairement le pont Hue ?",
        "answer": "Non. Un pont Hue permet de conserver les fonctions propres à Hue et d’exposer des appareils compatibles à Matter. Certaines commandes, dont le Tap Dial Switch selon Philips Hue, ne sont pas exposées par cette intégration."
      },
      {
        "question": "Une box annoncée locale fonctionne-t-elle entièrement sans Internet ?",
        "answer": "Pas nécessairement. Commandes sur le réseau local, scénarios, notifications, voix et accès distant peuvent avoir des dépendances différentes. Vérifiez chaque fonction et les intégrations utilisées."
      }
    ],
    "sources": [
      {
        "url": "https://support.homey.app/hc/en-us/articles/27220202512412-Homey-Pro-Early-2019-and-Homey-Pro-2023-2026-compared",
        "title": "Homey — différences entre générations"
      },
      {
        "url": "https://support.nabucasa.com/hc/en-us/articles/25143653817501-Does-Home-Assistant-Green-have-Zigbee-Thread-Wi-Fi-or-Bluetooth",
        "title": "Nabu Casa — radios absentes de Green"
      },
      {
        "url": "https://csa-iot.org/all-solutions/matter/matter-faq/",
        "title": "Connectivity Standards Alliance — FAQ Matter"
      }
    ]
  },
  "interrupteurs": {
    "title": "Choisir une commande adaptée au câblage et aux lampes",
    "subtitle": "Interrupteur filaire, micromodule ou commande sans fil : commencez par le rôle attendu.",
    "intro": "Cette sélection documentaire distingue les conditions des références exactes et les fonctions annoncées. Nous n’avons pas testé ces mécanismes sur une installation électrique. Pour un équipement secteur, faites vérifier la configuration et réaliser l’installation par un professionnel qualifié selon la notice.",
    "description": "Interrupteur connecté, micromodule ou commande sans fil : comparez neutre, LED, hub et compatibilité pour choisir un équipement adapté à votre installation.",
    "paths": [
      {
        "href": "/fr/blog/interrupteur-connecte-comparatif",
        "title": "Remplacer un interrupteur avec ou sans neutre",
        "text": "Comparez H2 EU, Céliane, Living Now et Shelly en vérifiant le code du mécanisme, la charge et la place disponible."
      },
      {
        "href": "/fr/blog/eclairage-connecte-comparatif",
        "title": "Commander des ampoules connectées",
        "text": "Choisissez d’abord le système d’éclairage ; une télécommande n’est pas un relais pour une lampe classique."
      },
      {
        "href": "/fr/blog/maison-connectee-matter-thread-2026",
        "title": "Vérifier ce que Matter partage réellement",
        "text": "Un pont peut exposer les lampes sans exposer chaque bouton, chaque scène ou chaque mesure."
      },
      {
        "href": "/fr/energie-domotique/hubs-domotique",
        "title": "Choisir le hub compatible",
        "text": "Vérifiez les appareils et fonctions pris en charge avant d’ajouter une centrale."
      }
    ],
    "faqs": [
      {
        "question": "Sans neutre et sans fil, est-ce la même chose ?",
        "answer": "Non. Un interrupteur sans neutre peut être raccordé au secteur et agir sur la charge. Une commande sans fil, souvent sur pile, transmet des ordres à des appareils compatibles sans remplacer leur relais électrique."
      },
      {
        "question": "Le H2 EU utilise-t-il Zigbee et Thread simultanément ?",
        "answer": "Non. Aqara propose un choix de mode Zigbee ou Thread/Matter. Les fonctions disponibles dépendent du mode, du hub ou contrôleur et de la présence du neutre."
      },
      {
        "question": "Tous les interrupteurs Living Now fonctionnent-ils sans neutre ?",
        "answer": "Non. Vérifiez la référence exacte. La fiche officielle du K4003C indique un neutre nécessaire ; le nom de la gamme ne permet pas de déduire le câblage d’un autre mécanisme."
      },
      {
        "question": "Quelle charge LED accepte le Céliane 067721A ?",
        "answer": "Legrand indique 5 à 125 W LED pour cette référence, avec les conditions et le compensateur prévus par sa documentation. Ces limites ne s’appliquent pas automatiquement aux autres mécanismes Céliane."
      },
      {
        "question": "Peut-on utiliser le Tap Dial dans n’importe quelle application Matter ?",
        "answer": "Non. Philips Hue indique que le Tap Dial Switch n’est pas pris en charge par l’intégration Matter du pont. Il reste une commande destinée au système Hue avec son pont."
      }
    ],
    "sources": [
      {
        "url": "https://eu.aqara.com/products/aqara-light-switch-h2",
        "title": "Aqara — H2 EU et choix du mode"
      },
      {
        "url": "https://www.legrand.fr/pro/catalogue/interrupteur-filaire-connecte-sans-neutre-avec-option-variateur-celiane-with-netatmo-5w-a-125w-led-blanc-sans-plaque",
        "title": "Legrand — référence 067721A"
      },
      {
        "url": "https://www.bticino.com/products/bt-k4003c",
        "title": "BTicino — référence K4003C"
      },
      {
        "url": "https://kb.shelly.cloud/knowledge-base/shelly-1pm-gen4",
        "title": "Shelly — 1PM Gen4"
      }
    ]
  }
}

export const DOMOTIQUE_ARTICLE_LEADS_FR: Readonly<Record<string,string>> = {
  "box-domotique-hub-comparatif": "Choisissez d’abord selon les appareils que vous possédez. Homey Pro réunit plusieurs radios ; Home Assistant Green offre un système à configurer avec les adaptateurs nécessaires ; Aqara M3 et DIRIGERA répondent à des besoins plus ciblés. Aucun logo ne garantit toutes les fonctions de tous vos accessoires.",
  "interrupteur-connecte-comparatif": "Pour remplacer un interrupteur mural, faites d’abord vérifier le neutre, la charge et la place dans la boîte. Pour commander des ampoules connectées sans toucher au circuit, une télécommande comme Hue Tap Dial ou IKEA RODRET répond à un autre besoin. « Sans neutre » et « sans fil » ne désignent pas le même équipement.",
  "maison-connectee-matter-thread-2026": "Matter définit la manière dont des appareils compatibles se comprennent ; Thread est l’un des réseaux qu’ils peuvent utiliser. Un appareil Matter en Wi-Fi n’a pas besoin de Thread. Pour intégrer un appareil Matter sur Thread au réseau de la maison, vérifiez le contrôleur Matter et le routeur de bordure Thread : ces deux rôles peuvent être réunis dans le même hub."
}

export const DOMOTIQUE_ARTICLE_FAQS_FR: Readonly<Record<string,FAQItem[]>> = {
  "box-domotique-hub-comparatif": [
    {
      "question": {
        "fr": "Une box domotique peut-elle commander tous les appareils Zigbee ?"
      },
      "answer": {
        "fr": "Non. Le protocole commun ne garantit pas la prise en charge de chaque appareil ni de toutes ses fonctions. Vérifiez la référence dans la liste de compatibilité de la plateforme et les fonctions exposées."
      }
    },
    {
      "question": {
        "fr": "Home Assistant Green contient-il une radio Zigbee ou Thread ?"
      },
      "answer": {
        "fr": "Non. Green se connecte en Ethernet et demande un équipement radio adapté. Le Connect ZBT-2 peut être configuré en Zigbee ou en Thread, mais pas dans les deux modes simultanément."
      }
    },
    {
      "question": {
        "fr": "Homey Pro Early 2023 et Homey Pro 2026 sont-ils identiques ?"
      },
      "answer": {
        "fr": "Non. Le fabricant distingue les deux générations, notamment leur mémoire. Les références et les accessoires d’une offre doivent être vérifiés ; une offre Early 2023 ne désigne pas le modèle 2026."
      }
    },
    {
      "question": {
        "fr": "Le hub Matter remplace-t-il nécessairement le pont Hue ?"
      },
      "answer": {
        "fr": "Non. Un pont Hue permet de conserver les fonctions propres à Hue et d’exposer des appareils compatibles à Matter. Certaines commandes, dont le Tap Dial Switch selon Philips Hue, ne sont pas exposées par cette intégration."
      }
    },
    {
      "question": {
        "fr": "Une box annoncée locale fonctionne-t-elle entièrement sans Internet ?"
      },
      "answer": {
        "fr": "Pas nécessairement. Commandes sur le réseau local, scénarios, notifications, voix et accès distant peuvent avoir des dépendances différentes. Vérifiez chaque fonction et les intégrations utilisées."
      }
    },
    {
      "question": {
        "fr": "Une fréquence de 868 MHz prouve-t-elle la compatibilité ?"
      },
      "answer": {
        "fr": "Non. La fréquence seule ne désigne ni un protocole ni un modèle pris en charge. Vérifiez la technologie, la variante régionale et les interfaces présentes sur la box."
      }
    }
  ],
  "interrupteur-connecte-comparatif": [
    {
      "question": {
        "fr": "Sans neutre et sans fil, est-ce la même chose ?"
      },
      "answer": {
        "fr": "Non. Un interrupteur sans neutre peut être raccordé au secteur et agir sur la charge. Une commande sans fil, souvent sur pile, transmet des ordres à des appareils compatibles sans remplacer leur relais électrique."
      }
    },
    {
      "question": {
        "fr": "Le H2 EU utilise-t-il Zigbee et Thread simultanément ?"
      },
      "answer": {
        "fr": "Non. Aqara propose un choix de mode Zigbee ou Thread/Matter. Les fonctions disponibles dépendent du mode, du hub ou contrôleur et de la présence du neutre."
      }
    },
    {
      "question": {
        "fr": "Tous les interrupteurs Living Now fonctionnent-ils sans neutre ?"
      },
      "answer": {
        "fr": "Non. Vérifiez la référence exacte. La fiche officielle du K4003C indique un neutre nécessaire ; le nom de la gamme ne permet pas de déduire le câblage d’un autre mécanisme."
      }
    },
    {
      "question": {
        "fr": "Quelle charge LED accepte le Céliane 067721A ?"
      },
      "answer": {
        "fr": "Legrand indique 5 à 125 W LED pour cette référence, avec les conditions et le compensateur prévus par sa documentation. Ces limites ne s’appliquent pas automatiquement aux autres mécanismes Céliane."
      }
    },
    {
      "question": {
        "fr": "Peut-on utiliser le Tap Dial dans n’importe quelle application Matter ?"
      },
      "answer": {
        "fr": "Non. Philips Hue indique que le Tap Dial Switch n’est pas pris en charge par l’intégration Matter du pont. Il reste une commande destinée au système Hue avec son pont."
      }
    },
    {
      "question": {
        "fr": "Que vérifier si une LED scintille après un changement d’interrupteur ?"
      },
      "answer": {
        "fr": "Faites contrôler par un professionnel la compatibilité du mécanisme et de la lampe, les limites de charge et le câblage selon la notice. N’ajoutez pas un condensateur ou un compensateur non prévu pour cette configuration."
      }
    }
  ],
  "maison-connectee-matter-thread-2026": [
    {
      "question": {
        "fr": "Matter et Thread sont-ils interchangeables ?"
      },
      "answer": {
        "fr": "Non. Matter définit l’interopérabilité entre appareils compatibles ; Thread est un réseau IP maillé que certains de ces appareils utilisent. Matter peut aussi fonctionner sur Wi-Fi ou Ethernet."
      }
    },
    {
      "question": {
        "fr": "Un appareil Matter en Wi-Fi nécessite-t-il un routeur Thread ?"
      },
      "answer": {
        "fr": "Non, pas pour sa propre liaison Wi-Fi. Il faut vérifier le contrôleur et la plateforme Matter, ainsi que les fonctions prises en charge."
      }
    },
    {
      "question": {
        "fr": "Une prise Eve Energy remplace-t-elle un routeur de bordure Thread ?"
      },
      "answer": {
        "fr": "Non. Une version Thread peut participer au maillage et relayer des échanges, mais ce rôle ne remplace pas la liaison entre Thread et le réseau IP assurée par le routeur de bordure."
      }
    },
    {
      "question": {
        "fr": "Un hub Thread rend-il les appareils Zigbee compatibles Matter ?"
      },
      "answer": {
        "fr": "Non. Thread et Zigbee ne sont pas le même réseau. Un pont Matter compatible avec l’accessoire Zigbee peut exposer certaines de ses fonctions ; un simple routeur de bordure Thread ne fait pas cette traduction."
      }
    },
    {
      "question": {
        "fr": "Matter garantit-il toutes les fonctions dans toutes les applications ?"
      },
      "answer": {
        "fr": "Non. Vérifiez le type d’appareil et chaque fonction attendue. Par exemple, Philips Hue indique que le Tap Dial Switch n’est pas exposé via son intégration Matter."
      }
    },
    {
      "question": {
        "fr": "Tous les appareils Matter sur Thread nécessitent-ils toujours un hub dédié ?"
      },
      "answer": {
        "fr": "Pour une installation domestique reliée au réseau IP, vérifiez le contrôleur et le routeur de bordure. Apple documente aussi un usage local avec certains iPhone compatibles Thread ; cela ne remplace pas tous les usages d’un concentrateur permanent."
      }
    }
  ]
}
