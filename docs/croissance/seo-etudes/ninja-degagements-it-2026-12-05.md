# Correctif italien — dégagements Ninja, 5 décembre 2026

Le guide Ninja recommandait la SL451EU sous un meuble haut sur la seule base de sa hauteur de 38,5 cm. Des formulations similaires subsistaient dans les comparatifs XXL et simple/double panier. Le correctif distingue l’encombrement de rangement et les distances nécessaires pendant le fonctionnement.

## Six pages corrigées

- `/it/guides/migliore-friggitrice-ad-aria-ninja` : réponse immédiate, recommandations de fiches, paragraphe SL451EU, FAQ de choix et FAQ d’installation. Suppression du conseil fondé sur « 50 cm de largeur » pour l’AF500EU.
- `/it/blog/test-ninja-foodi-flexdrawer` : consigne AF500EU chiffrée, source et FAQ d’installation.
- `/it/blog/test-ninja-foodi-max-dual-zone` : consigne SL400EU chiffrée, source, FAQ rendue et donnée FAQ de repli cohérentes.
- `/it/blog/meilleur-airfryer-xxl-grande-famille` : suppression de l’affirmation selon laquelle 38,5 cm suffisent pour passer sous un meuble ; consigne SL400EU et source.
- `/it/blog/airfryer-simple-vs-double-panier` : retrait de la recommandation de placement fondée sur une moindre hauteur ; distinction entre dimensions et ventilation, consignes AF500EU/SL400EU, source et FAQ.
- `/it/guides/friggitrice-ad-aria-1-o-2-cestelli` : critères de place disponible et FAQ, avec références précises.

Les notices AF500EU, SL400EU et SL451EU demandent au moins **15 cm au-dessus et sur les côtés pendant l’utilisation**. L’ouverture des tiroirs est une vérification supplémentaire ; aucune distance d’ouverture n’est inventée. La mesure n’est pas étendue aux autres références Ninja ni aux autres marques.

## Sources vérifiées

- [Notice Ninja AF500EU, copie hébergée par Unieuro](https://static.unieuro.it/energylabel/mmo_121532427_1750081078_5569_1837128.pdf#page=53) : page PDF 53, pages imprimées 103–104, instruction 18 ; répétée page PDF 54.
- [Notice Ninja SL400EU, copie hébergée par Manuals+](https://manuals.plus/m/a5408420eb84e3a70e5c4f6a9ff098d4ded0060cafb401a56ed3083829dd93db_optim.pdf#page=43) : page PDF 43, pages imprimées 83–84, instruction 19 ; répétée page PDF 44.
- [Notice Ninja SL451EU, copie hébergée par Vieffetrade](https://www.vieffetrade.eu/shop/pdf_articoli/Ninja/577857.pdf#page=53) : consignes de sécurité en italien, espace au-dessus et sur les côtés.

Les anciens liens de pièces jointes `support.ninjakitchen` redirigent vers le portail actuel : une réponse HTTP 200 ne livrait pas la notice. Les copies consultées sont des documents Ninja, liés dans les pages (et présentés comme copies dans les paragraphes des avis). Le texte PDF était exploitable ; l’extraction de captures de pages a échoué. Les extraits et références sont archivés dans `~/Documents/Homenura/seo-ninja-clearance-2026-12-05` après livraison.

## Périmètre et suivi

Correctif limité à l’italien. Titres, descriptions SEO, URL, canoniques, produits, identifiants marchands, photos et autres langues conservés. Les anciens liens internes restent présents. Les deux avis déjà révisés le 5 décembre reçoivent une heure réelle de seconde révision dans le registre, afin que le workflow IndexNow les distingue sans notifier toutes les traductions. Les dates initiales de publication sont conservées.

Cette correction d’usage prime sur la période de stabilité des contenus. Elle couvre six URL dont deux déjà présentes dans le lot italien : le suivi compte **23 URL distinctes**, pas 25. Le bilan reste fixé au 2 janvier 2027, 10 h Europe/Madrid, sans nouvelle automatisation. Distinguer ce correctif des enrichissements éditoriaux antérieurs ; ne lui attribuer aucun gain de classement avant observation.

Les preuves finales de compilation, tests, rendu et publication sont consignées dans le rapport privé de livraison. La branche de publication est `codex/homenura-ninja-clearance-2026-12-05`, depuis le commit de production `ba25a1015c75fdb294bf1240e01c499fcd24edc8`. La publication se confirme par la PR fusionnée et son déploiement, pas par la seule date du registre.

## Validation locale finale

- Compilation de production réussie (18 360 routes générées).
- 2 231 tests unitaires réussis ; après le dernier ajustement de la réponse courte, 489 tests ciblés réussis. Lint : aucune erreur, un avertissement préexistant hors périmètre.
- 192 tests Playwright réussis sur la compilation finale, dont les 23 URL suivies et la correspondance des FAQ visibles avec leur JSON-LD.
- 458 pages italiennes parcourues : toutes HTTP 200, canoniques et H1 cohérents, aucune page orpheline ni ancre interne cassée. Les 48 destinations internes hors sitemap et 284 URL historiques Bing contrôlées répondent également HTTP 200.
- 4 557 URL de sitemap conservées ; seules les six dates de modification concernées changent.
- Six contrôles à 390 pixels : aucun débordement horizontal et aucune violation axe WCAG A/AA détectée. Cela ne remplace pas un audit complet d’accessibilité.
- Offres et images inchangées ; mêmes 13 scripts externes déclarés sur chaque page. HTML gzip : augmentation de 329 à 1 434 octets selon la page. Cet inventaire n’est pas une nouvelle mesure Lighthouse ou de données terrain.

La première exécution Playwright avait signalé deux attentes de résumé « In breve » sur des comparatifs qui n’avaient pas ce composant. Le test a été limité aux pages qui le possèdent ; aucune exigence de contenu ou de FAQ n’a été retirée. La seconde exécution complète est réussie.
