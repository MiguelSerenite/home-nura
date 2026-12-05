# Robots cuiseurs FR/DE — révision du 5 décembre 2026

## Sélection et périmètre

Deux guides existants retenus dans les familles encore non révisées aujourd’hui : `/fr/blog/robot-cuiseur-connecte-comparatif` et `/de/vs/thermomix-oder-monsieur-cuisine`. Le premier totalisait 34 impressions Bing Web et aucun clic, position moyenne 6,06 ; le second 59 impressions, 3 clics, position moyenne 4,36. Ces volumes sont modestes. La fenêtre sélectionnée était le 7 novembre–4 décembre, mais les données quotidiennes disponibles s’arrêtaient au 2 décembre. Tous pays/appareils, langue déduite de l’URL, pas de filtre géographique implicite. Aucune conclusion de hausse de classement.

Le benchmark séparé porte sur cinq recherches FR/DE et leurs trois premiers résultats naturels, avec annonces distinguées. Voir `bing-robots-cuiseurs-benchmark-2026-12-05.md`. Les exports privés restent hors Git. Les quatre lots précédents, soit 17 pages FR/EN/domotique/IT, sont laissés stables.

## Valeur ajoutée

Le comparatif français remplace les affirmations non étayées de supériorité, de fiabilité et de retours d’acheteurs par une méthode documentaire explicite. Il distingue le volume total du remplissage utile, corrige la balance du Companion selon la référence et le pack, précise la compatibilité des accessoires Thermomix, et explique les contraintes du robot pâtissier chauffant. Le conseil générique de mixage de soupe brûlante est remplacé par le respect de la notice du modèle.

Trois nouvelles sections pratiques françaises traitent du repas et des tournées, du coût complet avec un exemple explicitement fictif, puis de l’installation et de l’entretien. Les six réponses FAQ françaises sont révisées. Le duel allemand conserve ses comparaisons et résultats de tests attribués, et reçoit quatre sections : accessoires conservés lors d’un changement de génération, organisation d’un menu, dépenses sur la durée, place et nettoyage. Deux réponses FAQ sont ajoutées, pour dix au total. Les anciennes affirmations datées du duel restent attribuées à leur source et à leur date ; ce lot n’est pas un nouveau test des appareils.

Deux nouvelles relations internes françaises mènent au dossier robots multifonctions et au guide des balances, avec une raison explicite. Aucun ancien lien éditorial n’est retiré. Le duel allemand conserve ses sept lectures complémentaires ; aucun lien artificiel n’est ajouté aux pages déjà stabilisées.

Les sources primaires sont accessibles dans les pages : Vorwerk/Cookidoo, notice Moulinex, Kenwood, Magimix, Cecotec et Lidl. Les tableaux ne mélangent plus des volumes totaux comme s’ils étaient tous des volumes utilisables. Aucun prix courant ou essai Homenura n’a été inventé.

## Préservation

Titres, métadonnées SEO de titre/description, canoniques et URL conservés. L’extrait éditorial français est corrigé pour retirer une méthode fondée sur des avis non documentés. Les autres langues du même article restent identiques, y compris leurs dates. Le duel allemand garde sa publication initiale au 1er novembre et affiche une révision au 5 décembre.

Les quatre destinations marchandes françaises et les deux allemandes sont inchangées. Les identifiants restent `homenuraen05-21` et `homavisede-21`, avec le routage existant du site. Certaines destinations françaises sont des recherches Amazon ; une destination présente ne prouve ni correspondance exacte de variante ni stock. Aucune destination affiliée n’a été ajoutée ou modifiée. Les liens officiels nouveaux servent de sources documentaires. Les photos et catalogues marchands sont inchangés.

`robots-cuiseurs-preservation-2026-12-05.json` conserve les empreintes des 148 autres fichiers éditoriaux identiques au commit `4d1fad51ca8d31e2564d7bbe6a7281d4edb58bb0`. Le texte principal rendu des 17 pages déjà révisées a aussi été comparé : identique. Pour le duel italien, la référence est sa dernière production vérifiée, incluant la correction finale du lien Philips.

## Recette locale avant publication

- 2 230 tests unitaires réussis ; lint sans erreur, un avertissement préexistant `pickName` dans un test.
- Compilation de 18 360 routes ; 188 tests navigateur réussis, dont les 19 pages révisées du jour.
- 4 557 URL de sitemap conservées ; seules les deux dates de révision attendues changent.
- 913 pages FR/DE contrôlées : HTTP 200, canoniques cohérentes, H1 unique, aucune directive noindex inattendue ; aucune ancre interne cassée.
- 96 destinations internes hors sitemap et 284 anciennes URL Bing répondent 200.
- Deux pages saisonnières thermostats sans entrée dans le graphe FR/DE étaient déjà présentes avant ce lot ; aucune nouvelle page orpheline. Les pages sélectionnées disposent de liens entrants.
- Deux pages à 390 pixels : aucun débordement, aucune image sans dimensions et aucune violation axe détectée. FAQ visibles identiques aux données structurées.

## Mobile avant/après

Lighthouse 12.6.1 local, profil mobile Moto G Power, réseau et CPU simulés, une mesure par page avant/après. Le score n’est pas une mesure de tous les visiteurs ; pas de nouvelle donnée terrain CrUX/INP.

| Page | Performance | Accessibilité | LCP avant → après | CLS | TBT avant → après |
| --- | --- | --- | --- | --- | --- |
| Comparatif FR | 95 → 95 | 100 → 100 | 2,916 → 2,987 s | 0 → 0 | 4 → 2,5 ms |
| Duel DE | 92 → 95 | 100 → 100 | 3,419 → 2,988 s | 0 → 0 | 6 → 4 ms |

Le HTML gzip augmente de 1 554 octets en FR et de 4 440 octets en DE. Les 13 scripts externes déclarés par chaque page sont identiques, images conservées. Le poids transféré Lighthouse passe de 434 870 à 436 465 octets en FR et de 392 692 à 397 159 en DE. La variation de score ne démontre pas une amélioration causée par le contenu. Aucun JavaScript client ajouté.

## Publication et bilan

Commit éditorial : `1acda97766801f6d14719cf4575c3a7861d1d04a`, branche `codex/homenura-bing-cooking-2026-12-05`. La livraison exige CI verte, vérification de la préproduction, fusion, contrôle du déploiement exact et des deux pages publiques. Les identifiants réels sont enregistrés dans `~/Documents/Homenura/seo-cooking-2026-12-05/release-identifiers.json`, avec les réponses de production et d’IndexNow. Ne pas prendre le commit éditorial pour une preuve de mise en ligne.

IndexNow doit recevoir uniquement les deux URL modifiées après déploiement, via le workflow existant. Une acceptation n’est pas une preuve d’indexation. Le manifeste `cohortes-seo-2026-12-05.json` et le plan `bilan-seo-4-semaines-2027-01-02.md` définissent le bilan unique du **2 janvier 2027, 10 h Europe/Madrid**, et les limites de comparaison. Aucun gain de trafic attribuable à ce lot n’est encore établi.
