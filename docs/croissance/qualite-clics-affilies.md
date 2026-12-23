# Qualité des clics affiliés

## Premier relevé du 7 décembre 2026

Le pare-feu de home-nura est activé. Ce premier relevé précède les exceptions de recherche ajoutées le 7 décembre pour Meta Web Indexer et Applebot. La protection gérée des bots défie les requêtes classées non conformes. Le groupe Vercel ai_crawlers est actif en refus et le groupe ai_assistants est inactif. La catégorie Vercel ai_crawler inclut au moins un indexeur de recherche utilisé pour générer des réponses, Meta Web Indexer. OAI-SearchBot et PerplexityBot sont classés ai_assistant. Le contrôle des véritables accès doit se faire dans les logs Vercel sur leurs signatures vérifiées, avec le code de réponse. [Répertoire Vercel des bots vérifiés](https://vercel.com/docs/bot-management)

Le rapport transmis fait apparaître des volumes atypiques. Les 418 clics en provenance de Singapour et les 1 041 visiteurs en Chine ne suffisent pas à déterminer un taux de robot. Le dénominateur pertinent sera l’ensemble des tentatives de POST mesurables, avec une catégorie séparée pour les verdicts manquants.

## Protocole de validation

1. Vérifier sur l’aperçu l’envoi de la preuve BotID Basic avec une requête keepalive sur POST /api/click. Un navigateur automatisé doit produire un verdict bot. Le statut indéterminé doit rester visible dans les mesures de la recette. [Vercel BotID](https://vercel.com/docs/botid)
2. Contrôler que les clics souris, clavier et tactiles déclenchent au plus un événement, et que la navigation vers l’URL Amazon publique est immédiate. Exclure les événements synthétiques évidents et les requêtes classées bot du décompte click_affiliate. Éviter les essais qui ouvrent des liens Amazon tagués.
3. Vérifier les logs de recherche et le fichier robots.txt avant de modifier le groupe géré. Quand un indexeur de recherche voulu se trouve dans le groupe refusé, passer ce groupe en observation ou appliquer une exception avec une identité vérifiée. Suivre séparément les décisions sur les robots d’entraînement. Les pages éditoriales et la mesure des clics ont des besoins distincts.
4. Suivre pendant au moins une journée les signaux classés, les indéterminés et les échecs de mesure. Vérifier les pages indexables aux trois principaux moteurs avant de considérer le filtre prêt. Un visiteur ou un script qui ouvre le lien chez Amazon hors de Home Nura est en dehors de ce contrôle.

## Mesure BotID Basic du 10 décembre

Le contrôle se limite aux POST /api/click. Un verdict bot est compté comme tentative observée et écarté de click_affiliate. En cas d’échec de la vérification ou de contournement autorisé par le service, le verdict reste indéterminé. DNT et GPC sont respectés avant la mesure. La navigation vers le marchand reste immédiate.

Dans Vercel, filtrer sur `affiliate_beacon_verdict` et compter `human`, `bot` et `unknown` sur la même fenêtre. Rapporter le taux de robots classés parmi les verdicts déterminés `bot / (human + bot)` et le nombre indéterminé sur le total des trois. Le dénominateur est celui des beacons valides observés par l’application. Les requêtes bloquées en amont et les navigateurs qui désactivent la mesure sont hors périmètre.

Après validation du beacon, le navigateur envoie une fois `click_affiliate` à Vercel Web Analytics. Vercel identifie la page et le pays du navigateur. Les deux propriétés Pro sont `market` et `placement` depuis le 17 décembre 2026 à 17 h 54 UTC. Le marchand reste disponible dans le journal serveur. `click_affiliate_context` est historique et ne doit pas être additionné aux clics.

Le journal `affiliate_click` contient le décompte accepté et les six dimensions, y compris si le navigateur bloque Web Analytics. `country` provient de la requête du lecteur, `store` est la boutique du lien et `targetStore` la boutique visée en Global Earning. Le pays de Web Analytics des anciens envois serveur est biaisé. Utiliser uniquement le journal ou les nouvelles lignes émises par le navigateur pour comparer les pays.

Les pages publiques continuent de bénéficier des deux exceptions de pare-feu ajoutées le 7 décembre. La première combine l’agent `meta-webindexer` et le réseau Meta AS32934. La seconde combine l’agent `Applebot` et le réseau Apple AS714. La configuration active avait toujours la version 5 au contrôle du 10 décembre.

La mention officielle Amazon figure dans le pied de page et dans les blocs marchands. L’accord amazon.se publie la formulation en anglais, annoncée comme telle aux lecteurs d’écran.

Pour un export complet de la fenêtre voulue, exécuter `npx tsx scripts/analytics/affiliate-clicks.ts --verdicts < verdicts.ndjson`. Le mode normal répartit les clics par marchand, réseau et programme. Les lignes historiques sans marchand conservent une valeur manquante. Les exports eux-mêmes restent hors du dépôt.

## Directives publiques du 11 décembre

Le fichier robots.txt autorise séparément les agents de recherche et déclare le refus d’utilisation pour l’entraînement. Les exceptions réseau de Meta Web Indexer et d’Applebot restent celles du pare-feu, distinctes des directives publiques. La présence d’un agent dans robots.txt décrit la politique du site. Pour vérifier le passage effectif au pare-feu, consulter les requêtes des agents vérifiés dans Vercel. [OpenAI](https://developers.openai.com/api/docs/bots) · [Anthropic](https://support.claude.com/en/articles/8896518-does-anthropic-crawl-data-from-the-web-and-how-can-site-owners-block-the-crawler) · [Apple](https://support.apple.com/en-ie/119829)

### Contrôle quotidien des offres Awin

Les journaux privés Vercel portant `awin_feed_import` donnent l'heure UTC du `Last-Modified` de la réponse Awin, la dernière importation déclarée par la liste et les volumes lus. Un horodatage absent reste inconnu. La date de lecture par Home Nura ne renouvelle jamais un prix. Une fiche affichée grâce à un flux n'exige plus de vérification HTTP chez un marchand qui bloque les contrôles automatisés.

Exécuter `npx tsx scripts/analytics/awin-primary-audit.ts [instantane-de-la-veille.json]`. Le script lit les offres publiques déjà affichées sur un échantillon fixe, sans cliquer, en testant la visibilité par pays. Il compte par programme, marché et édition les boutons principaux dont le prix et le stock proviennent d'une preuve récente, y compris les liens Coolblue identifiés dans le flux par le rapprochement exact déjà utilisé au rendu. Une comparaison exige deux instantanés espacés de 18 h à 30 h et des pages accessibles. Les identifiants des comptes, URL de flux, clés et liens de suivi ne sont pas exportés. Contrôler séparément le statut officiel du compte et la redirection suivie selon les moyens de test autorisés.

### Rapport par page et emplacement

Du 13 décembre à 18 h 53 au 17 décembre 2026 à 18 h 54, heure de Madrid, les deux propriétés de `click_affiliate` dans Web Analytics étaient `market` et `merchant`. Un marchand vide après cette transition est attendu. Pour les emplacements, utiliser les lignes serveur acceptées `affiliate_click`, qui portent la page, l’emplacement, le marché et le programme. Le mode `npx tsx scripts/analytics/affiliate-clicks.ts --page-placement [export.jsonl]` fournit une matrice agrégée par page et emplacement, sans identifiant de visiteur. Une fois archivés, des créneaux contigus non chevauchants permettent de calculer les cumuls hebdomadaires. Une couverture de journaux incomplète doit rester signalée.

Sur la période de transition, les anciens `click_affiliate_context` renseignent l’emplacement des clics enregistrés en parallèle sur `/api/click` sans cette propriété. Ils ne constituent pas de nouveaux clics. Ne pas redistribuer les événements serveur sans URL éditoriale entre les pages. Le total de placements et le total des clics sont deux lectures des mêmes interactions et ne s’additionnent pas.

### Rapprochement avec les réseaux

Exécuter `npx tsx scripts/analytics/affiliate-clicks.ts --awin-references [export.jsonl]` sur les journaux privés. Comparer les lignes par programme et référence exacte avec le rapport Awin dans chaque pays. Pour rechercher un préfixe, filtrer les lignes du rapport complet après export. Garder les références absentes sous `(none)`. La référence publique décrit un emplacement partagé, sans identifiant de visiteur. Une référence invalide est omise. Vérifier la période, le fuseau et la disponibilité des données des deux côtés.

Pour Amazon, comparer par boutique et identifiant de suivi avec le rapport de la boutique concernée. Isoler les lignes regroupées ou sans identifiant. Un clic accepté sur le site, une redirection mesurée par le réseau et une vente validée sont trois mesures distinctes. Les liens restent utilisables même si la mesure locale est désactivée. Tester les clics sur le serveur local en interceptant les navigations externes.
