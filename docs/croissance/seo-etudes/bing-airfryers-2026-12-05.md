# Homenura — premier lot Bing airfryers — 5 décembre 2026

## Périmètre et état initial

Dépôt `MiguelSerenite/home-nura`, production Vercel `home-nura`. Référence initiale `ef519b4275b93166f7eaffdd50ef6be73eace34a` (PR #85). Travail isolé sur `codex/homenura-bing-2026-12-05`, sans modifier le checkout de travail existant.

Quatre URL conservées et révisées en français :

- `/fr/guides/airfryers` : décision par besoin avant les produits, quatre parcours vers les guides, critères de capacité/surface, énergie, entretien, sources et six FAQ.
- `/fr/blog/comment-choisir-airfryer-famille` : repas réel plutôt que litres par personne, encombrement, zones, entretien et cinq FAQ.
- `/fr/blog/airfryer-economies-energie` : distinction W/kWh, calcul explicitement hypothétique, mesure d’une cuisson complète, fournées et cinq FAQ.
- `/fr/blog/airfryer-simple-vs-double-panier` : espaces séparés versus zone continue, SL400EU/AF500EU, synchronisation, dimensions incertaines signalées et cinq FAQ.

Les valeurs non étayées de bruit, longévité, quantités garanties, économies universelles et seuils de puissance ont été retirées des textes révisés. La nature documentaire est affichée, sans revendiquer des essais réalisés par Home Nura. Les extraits et descriptions français sont alignés. Les autres langues n’ont pas été réécrites ni redatées.

## Benchmark et choix du lot

Voir [le relevé Bing](./bing-airfryers-benchmark-2026-12-05.md) : cinq intentions françaises, treize destinations examinées, annonces séparées. La position ponctuelle de Homenura sur « airfryer simple ou double panier » ne représente pas une moyenne. Les faibles volumes français disponibles ne permettent pas d’estimer un gain de clics fiable ; le lot traite une lacune de fiabilité et un parcours cohérent.

Les exports privés Bing restent hors Git. Ils distinguent tableaux Web et agrégat « Web et conversation », requêtes de marque et hors marque. Search Console a été consultée mais l’export personnalisé n’a pas abouti lors de cette session ; les chiffres de son écran trois mois ne sont pas assimilés à une référence sur 28 jours.

## Sources des nouveaux faits

- [Xiaomi MAF05 — fiche technique](https://www.mi.com/global/product/xiaomi-smart-air-fryer-pro-4l/specs/) : 4 L, 1 600 W.
- [Ninja SL400EU](https://www.sharkninja.fr/air-fryer-ninja-doublestack-xl-verticale--9.5l-6-en-1-gris/SL400EU.html) : 2 × 4,75 L, 2 470 W, 28 × 47 × 38,5 cm et fonctionnement décrit par le fabricant.
- [Ninja AF500EU — FAQ](https://support.sharkninja.fr/fr/article/SC3A9rie-AF500EU-Friteuse-sans-huile-Ninja-Foodi-Flex-FAQ-fr) : 10,4 L ou 2 × 5,2 L. Les dimensions contradictoires des pages officielles ne sont pas transformées en valeur certaine.
- [Xiaomi — entretien](https://www.mi.com/global/support/faq/details/KA-12824/) : consignes de nettoyage, avec réserve sur les versions locales.
- [Cosori Dual Blaze](https://cosori.com/products/dual-blaze-air-fryer) : illustration officielle du format à panier unique ; version américaine signalée, sans recommandation d’achat d’un appareil à mauvaise tension.

## Vérification technique avant publication

- Sitemap : **4 557 URL avant et après**, aucune URL retirée ou ajoutée ; exactement quatre `lastmod` modifiés.
- Crawl local du build de production : **457 pages françaises**, HTTP 200, H1 unique, canonique propre, aucune directive noindex sur ce périmètre.
- **48 destinations internes hors sitemap** contrôlées séparément : HTTP 200. Leur absence du sitemap n’est pas assimilée à un lien cassé.
- Aucune ancre interne cassée dans le crawl final. Sept relations source-destination internes nouvelles sur les quatre pages ; certains anciens liens moins directement utiles sont remplacés.
- Aucune page du lot orpheline. Une page saisonnière orpheline préexistante reste hors lot : `/fr/black-friday/thermostats`. Il ne s’agit donc pas d’un certificat « zéro orpheline sur tout le site ».
- **9 destinations Amazon distinctes et 27 sources d’images** sur l’ensemble du lot conservées. Quelques anciennes occurrences marchandes de tableaux ont disparu avec leur réécriture, mais aucune destination globale ni identifiant n’est remplacé. Aucun lien marchand nouveau ; disponibilité et stock non réaudités.
- Configuration et code des offres Coolblue/Awin conservés. Le build local ne dispose pas de `AWIN_DATAFEED_KEY` ; il ne valide pas les offres dynamiques de production.
- Dates localisées cohérentes entre métadonnées, affichage, sitemap et version texte des articles. FAQ JSON-LD identique au texte visible. Ni données structurées ni `llms.txt` ne constituent une promesse de classement.
- IndexNow : les modifications de modèles partagés ne déclenchent plus la soumission du site entier ; le registre des révisions sélectionne les quatre URL de ce lot. Réception à vérifier après déploiement, sans la confondre avec indexation.
- Aucun JavaScript client, visuel ou routage ajouté. La bannière du dossier, désormais sous les parcours de choix, passe en chargement différé uniquement en français.

## Mesures mobiles locales

Lighthouse **12.6.1**, émulation mobile et ralentissement simulé par défaut, serveur Next de production local. Une mesure par page/état, donc sensible au bruit. Aucune mesure CrUX ni INP terrain ; Search Console affichait « aucune donnée » pour les Core Web Vitals. Les chiffres ci-dessous ne décrivent pas la population réelle ni le serveur public.

| Page | Performance avant → après | LCP avant → après | CLS après | TBT après | Octets transférés avant → après |
|---|---:|---:|---:|---:|---:|
| Dossier airfryers | 85 → 93 | 4.33 s → 3.29 s | 0 | 3.0 ms | 572846 → 511326 |
| Guide familial | 89 → 95 | 3.77 s → 2.98 s | 0 | 2.0 ms | 437350 → 431135 |
| Accueil | non mesuré → 91 | non mesuré → 3.51 s | 0 | 3.5 ms | non mesuré → 741970 |
| Liste du blog | non mesuré → 87 | non mesuré → 4.06 s | 0 | 3.5 ms | non mesuré → 492489 |

L’accueil et la liste n’ont pas de mesure initiale comparable : aucun gain n’est revendiqué sur ces deux pages. Accessibilité Lighthouse : dossier/accueil/liste 100, guide familial 96 avant et après. Les quatre pages du lot passent également le contrôle de débordement à 390 pixels, H1, canonique, FAQ affichée et identifiant affilié.

## Tests et limites

Compilation Next réussie. 2 226 tests unitaires passent. Lint : aucune erreur ; avertissement préexistant `pickName` inutilisé dans `tests/lib/market-pages/components.test.ts`. Audit npm au seuil high/critical réussi ; une vulnérabilité de niveau modéré préexistante dans Next est signalée par npm, sans modification de dépendances dans ce lot.

La première exécution de la suite navigateur après installation de Chromium a donné 171 réussites et deux erreurs 429 provenant exclusivement de `/api/vitals` après les visites synthétiques. Les tests de parcours isolent maintenant cette télémétrie, comme les tests de dossiers le faisaient déjà. Aucun assouplissement du rate limit de production. Résultat final et publication consignés dans la PR et le rapport privé de livraison.

L’accès HTTP direct depuis le poste reçoit un challenge Vercel 429 ; le contrôle public Firecrawl obtient HTTP 200 avec une récupération fraîche. Le crawl exhaustif décrit ici concerne le build local, pas 4 557 requêtes publiques.

## Mesurer la suite

Comparer des périodes complètes de 28 jours à filtres constants, en conservant séparément Web/conversation, marque/hors marque, pays, appareil, requête et page. Relever la réexploration des quatre URL. Les variations faibles, saisonnières ou liées à un changement de requêtes ne sont pas une preuve d’effet causal. Aucun gain de position ou de conversion causé par cette révision n’est établi le jour de publication.
