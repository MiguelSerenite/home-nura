# Homenura — deuxième lot Bing, guides anglais — 5 décembre 2026

## Périmètre et sélection

Référence de départ : `78f965c1e5a737ea8ca4532864c41d6ed94a7698` (PR #93). Travail sur `codex/homenura-bing-en-2026-12-05` dans le dépôt `MiguelSerenite/home-nura`, projet Vercel `home-nura`. Le lot précédent est conservé.

Les trois articles retenus occupent les trois premières lignes par impressions dans l’export Bing Web disponible. Leur dossier anglais complète le parcours. La fenêtre sélectionnée couvre le 7 novembre au 4 décembre 2026, mais les données quotidiennes disponibles s’arrêtent au 2 décembre. Les chiffres de compte, exports et lacunes restent dans les preuves privées ; les jours absents ne sont pas assimilés à zéro. L’export concerne tous pays/appareils et ne fournit pas tous les croisements requête × page × pays × appareil. La page FlexDrawer est conservée malgré une position moyenne légèrement meilleure que le critère indicatif 4–20. Le dossier absent de l’export n’est pas réputé avoir zéro impression.

Quatre URL existantes conservées, y compris leurs slugs historiques français sous `/en` :

- `/en/guides/airfryers` : choix par préparation, disposition, place et entretien ; trois parcours vers les articles, sources datées et six FAQ.
- `/en/blog/histoire-evolution-airfryer` : réponse immédiate, distinction développement de Fred van der Weij, lancement ActiFry et annonce Philips de 2010 ; sources datées et cinq FAQ. Les cartes commerciales sont déplacées après l’explication historique.
- `/en/blog/ninja-vs-philips-quel-choisir` : références exactes et formats plutôt qu’un gagnant universel par marque ; application de recettes versus commande distante, références UK/EU, six FAQ.
- `/en/blog/test-ninja-foodi-flexdrawer` : tiroir commun et séparateur, accès aux zones, lavage, pièces, dimensions divergentes et distinction AF500UK/AF500EU ; six FAQ.

Les nombres non étayés concernant bruit, durée de vie, portions garanties et économies universelles sont retirés des textes révisés. Les conclusions documentaires sont distinguées des mesures et des affirmations du fabricant. Aucun essai, prix actuel, analyse d’avis clients, identité d’auteur ou score de fiabilité n’est inventé. Les identités éditoriales et leur présentation existante restent en place.

## Benchmark et sources

Voir [le benchmark Bing](./bing-airfryers-en-benchmark-2026-12-05.md) : cinq requêtes exactes anglaises, pays GB, quatorze positions naturelles, treize destinations distinctes, annonces séparées. Onze destinations lisibles ; les deux limites d’accès sont consignées. La version anglaise utilise `en_GB`, mais le marché du benchmark ne change pas le périmètre multinational des exports. Les positions ponctuelles observées ne sont pas des gains de classement.

Les sources originales sont liées dans les articles : témoignage BBC, communiqué Philips de septembre 2010, historique Groupe SEB et documentation des références Ninja/Philips. Les dimensions Ninja divergentes ne sont pas transformées en mesure certaine. Le code d’une version britannique ne remplace pas celui d’une offre européenne. Aucun texte ou visuel concurrent n’est copié.

## Vérification du build final

- Sitemap : **4 557 URL avant et après**, aucune ajoutée ou supprimée, exactement les quatre `lastmod` anglais révisés.
- Crawl du build de production local : **454 pages anglaises**, toutes HTTP 200, canoniques propres, H1 uniques, aucune directive noindex, aucune orpheline ni ancre interne cassée sur ce périmètre.
- **48 destinations internes hors sitemap** et **284 URL historiques Bing** vérifiées séparément : HTTP 200. Leur absence éventuelle du sitemap ne prouve pas une erreur.
- **Huit relations internes source-destination nouvelles**, aucune relation interne supprimée sur les quatre pages.
- **Dix destinations Amazon distinctes conservées**, même tag anglais `homaviseuk-21`. Certaines anciennes occurrences sont retirées avec les tableaux, mais les destinations restent dans le lot. Aucun lien marchand nouveau ni destination modifiée. Ce contrôle ne prouve ni disponibilité, ni correspondance de chaque variante chez le marchand ; une destination est une recherche Amazon déjà existante.
- **27 sources d’images conservées**, aucun média ni URL d’image remplacé. Aucun JavaScript client ajouté. La bannière du dossier anglais, située après les parcours de choix, devient différée.
- **23 FAQ** visibles et cohérentes avec leur JSON-LD. Les dates réelles de révision sont localisées ; les autres langues ne sont pas redatées. Vérification automatique de l’absence de modifications des contenus/articles, images et métadonnées des autres langues.
- Compilation Next réussie. Suite locale : **2 227 tests unitaires**, **177 tests navigateur** ; après la dernière retouche de texte, les huit parcours de révision FR/EN et onze tests de métadonnées/dates repassent.
- Lint : aucune erreur, un avertissement préexistant `pickName` inutilisé. Les contrôles CI requis et la preview doivent passer avant fusion.

Les offres et identifiants sont propres à Homenura. Le build local ne dispose pas de `AWIN_DATAFEED_KEY` ; ce lot anglais n’ajoute aucune offre dynamique. Les contrôles du sitemap complet portent sur son inventaire ; le crawl HTTP exhaustif porte sur les pages anglaises, pas sur les 4 557 pages.

## Mesures mobiles

Lighthouse 12.6.1, serveur Next compilé local, émulation mobile et ralentissement simulé par défaut. Une mesure par page et par état : variations sensibles au bruit. Ni données CrUX ni INP terrain disponibles pour cette comparaison. Les scores ne décrivent pas tous les visiteurs ni les performances du domaine public.

| Page | Performance avant → après | LCP avant → après | CLS après | TBT après | Octets avant → après |
|---|---:|---:|---:|---:|---:|
| Dossier | 89 → 93 | 3.75 s → 3.21 s | 0 | 4.0 ms | 567974 → 585532 |
| Histoire | 95 → 95 | 2.92 s → 2.99 s | 0 | 4.5 ms | 460455 → 442038 |
| Accueil | 91 → 91 | 3.52 s → 3.51 s | 0 | 3.0 ms | 739441 → 739421 |
| Liste du blog | 94 → 94 | 3.14 s → 3.14 s | 0 | 4.0 ms | 488877 → 488926 |

Accessibilité Lighthouse inchangée : 100 sur dossier/accueil/liste, 96 sur l’histoire. Le transfert du dossier augmente de 17 558 octets avec le contenu ajouté ; son LCP mesuré diminue. Aucun gain significatif n’est revendiqué sur les trois autres pages.

Les quatre pages révisées passent le contrôle de largeur à 390 pixels, H1, canonique, FAQ visible et identifiant affilié. Contrôle visuel additionnel du dossier et de l’article historique à 390 pixels. Les images conservent leurs dimensions réservées et leurs sources existantes.

## Publication et suivi

La PR, le commit de production, le déploiement exact, les contrôles HTTP publics et la réception IndexNow sont consignés dans le rapport privé de livraison. Le workflow IndexNow existant sélectionne les quatre URL révisées après succès de production ; ne pas soumettre une deuxième fois manuellement.

Les mesures privées sont archivées hors Git, avec l’export initial, les limites d’accès Search Console et le relevé Bing ponctuel. Le bilan déjà prévu compare deux fenêtres complètes de 28 jours à périmètre constant ; réexporter les jours initialement manquants si possible. Séparer Web/conversation, marque/hors marque, pays/appareil, requête/page et relever la réexploration. Aucune progression de trafic, classement ou conversion causée par ce lot n’est encore établie.
