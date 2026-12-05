# Lot domotique Homenura — révision du 5 décembre 2026

Trois guides français déjà visibles dans Bing et leurs deux dossiers ont été revus ensemble. La sélection privilégie un parcours cohérent : appareils existants → hub → protocole → commande. Les exports privés et leurs limites sont archivés hors Git ; le relevé disponible est Web, tous pays et appareils exportés, avec une fenêtre sélectionnée du 7 novembre au 4 décembre mais des données quotidiennes disponibles seulement jusqu’au 2 décembre. Les croisements requête × page absents ne sont pas inventés. Le relevé Bing ponctuel ne mesure pas un gain de classement.

## Pages révisées

- [Page](https://homenura.com/fr/energie-domotique/hubs-domotique)
- [Page](https://homenura.com/fr/energie-domotique/interrupteurs)
- [Page](https://homenura.com/fr/blog/box-domotique-hub-comparatif)
- [Page](https://homenura.com/fr/blog/interrupteur-connecte-comparatif)
- [Page](https://homenura.com/fr/blog/maison-connectee-matter-thread-2026)

## Ce qui change

- Trois réponses immédiates et des choix selon les appareils, le câblage et les fonctions attendues ; disparition des meilleurs choix universels, des statistiques d’achat non étayées et des promesses générales de durée de vie ou de pièces.
- Distinction contrôleur Matter, pont et routeur de bordure Thread ; ZBT-2 en Zigbee **ou** Thread ; générations Homey distinctes ; limites d’exposition des commandes Hue ; fonctions H2 EU selon mode et neutre.
- Exemples de références électriques 067721A et K4003C clairement séparés des familles commerciales. Pas de procédure de câblage ni d’essai électrique revendiqué.
- Huit parcours de décision dans les deux dossiers, 28 réponses FAQ visibles et cohérentes avec leur balisage, 19 sources officielles reliées aux faits, cinq nouvelles relations internes distinctes dans les pages rendues. Les liens internes antérieurs sont conservés.
- Dates de révision françaises explicites ; aucun changement des neuf autres langues, des images d’articles ou des références du catalogue.
- Contraste des crédits photo des blocs de modèles renforcé ; tableaux défilants du blog accessibles au clavier. Ces corrections communes ne déclenchent pas une nouvelle date sur toutes les pages.

## Contrôles

Compilation Next.js 16.4.3 réussie. 2 228 tests unitaires passent. La suite Chromium finale compte 182 tests réussis, dont les cinq pages ajoutées au contrôle éditorial. Le lint n’a aucune erreur ; un avertissement préexistant sur `pickName` dans les tests des pages de marché reste inchangé. Le délai du test d’intégration qui génère tout le sitemap est porté de 5 à 15 secondes, après le dépassement constaté lors du lot précédent en CI ; aucune assertion n’est retirée.

Les 4 557 URL du sitemap sont conservées et seules les cinq dates du lot changent. Crawl des 457 pages françaises : toutes HTTP 200, canoniques cohérentes, H1 unique, aucune directive noindex inattendue, aucune ancre interne cassée. Les 48 destinations internes hors sitemap et 284 URL historiques Bing contrôlées répondent aussi HTTP 200. Une page sans lien entrant dans le graphe FR, `/fr/black-friday/thermostats`, existait avant le lot et reste hors de son périmètre : ne pas annoncer zéro page orpheline sur tout le site.

Les 20 destinations Amazon distinctes du lot local et le tag français `homenuraen05-21` sont conservés. Une partie des liens mène à une recherche de modèle ou de famille, pas à une fiche d’une variante garantie. Aucune destination affiliée n’a été ajoutée ou modifiée. Ce contrôle ne prouve ni le stock, ni le prix, ni la correspondance de chaque résultat marchand. Les offres Coolblue alimentées en production sont vérifiées séparément sur le déploiement, la clé de flux étant absente du build local.

Après correction, le contrôle axe sur les cinq pages à 390 pixels ne remonte aucune violation WCAG A/AA automatisée ; aucun débordement horizontal de la page. Les tableaux peuvent défiler dans leur propre zone. Les captures ont également été examinées. Ce contrôle automatisé n’est pas une certification d’accessibilité exhaustive.

## Mesures mobiles avant / après

Lighthouse 12.6.1 sur la compilation locale, Moto G Power émulé, écran 412 × 823, ralentissement CPU ×4, réseau simulé 150 ms / 1 638,4 kbit/s. Une mesure par page et par état ; les fluctuations du laboratoire ne sont pas une mesure du trafic réel. Aucune donnée CrUX exploitable n’est disponible pour ce lot, et l’INP terrain n’est pas mesuré. Aucune image ni aucun script client n’est ajouté pour le contenu éditorial. Le préchargement automatique des huit nouveaux liens de parcours est désactivé : la mesure intermédiaire avait révélé des requêtes anticipées vers les guides, sans nécessité pour lire le dossier.

| Page | Performance avant → après | LCP avant → après | CLS avant → après | TBT avant → après | Transfert avant → après | Scripts avant → après |
| --- | --- | --- | --- | --- | --- | --- |
| Accueil FR | 91 → 91 | 3.51 → 3.51 s | 0.000 → 0.000 | 2 → 2 ms | 725 → 725 Kio | 203 → 203 Kio |
| Dossier hubs | 93 → 94 | 3.22 → 3.14 s | 0.000 → 0.000 | 3 → 2 ms | 415 → 415 Kio | 202 → 202 Kio |
| Guide box domotique | 95 → 95 | 2.91 → 2.91 s | 0.000 → 0.000 | 4 → 2 ms | 425 → 420 Kio | 204 → 204 Kio |
| Liste du blog FR | 93 → 93 | 3.29 → 3.29 s | 0.000 → 0.000 | 4 → 4 ms | 481 → 481 Kio | 204 → 204 Kio |

## Publication et suivi

Publication par la branche de production du projet `home-nura`, après contrôles CI et prévisualisation. Le commit fusionné, le déploiement effectif, les contrôles du domaine public et la réponse IndexNow sont consignés dans le rapport de livraison privé. IndexNow est limité aux cinq URL réellement révisées ; un HTTP 200 signale la réception, pas l’indexation ni une progression.

Le bilan unique déjà prévu le 5 janvier 2027 doit intégrer ce lot séparément des lots airfryers français et anglais. Comparer les fenêtres complètes du 7 novembre au 4 décembre et du 6 décembre au 2 janvier, avec réexport si possible et date de réexploration. Séparer langues, pages, requêtes, pays, appareils, marque et hors marque, Web et conversation. Les faibles volumes et la saisonnalité interdisent d’attribuer automatiquement une variation à ces révisions.

Le benchmark détaillé est dans [le relevé Bing associé](bing-domotique-benchmark-2026-12-05.md).
