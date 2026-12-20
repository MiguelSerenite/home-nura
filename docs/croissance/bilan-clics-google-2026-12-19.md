# Home Nura — baisse des clics, 19 décembre 2026

## Périmètres

Search Console, recherche Web, domaine complet, tous appareils et pays : comparaison native des 7 derniers jours disponibles (11–17 décembre) et des 7 précédents (4–10 décembre). Dernière journée affichée avant changement de filtre : 17 décembre. Vercel Web Analytics est aligné sur ces journées de Search Console, en heure du Pacifique (08 h UTC), du 4 au 11 puis du 11 au 18 décembre, fin exclue. Les journaux internes complets disponibles couvrent du 5 au 12 puis du 12 au 19 décembre à 08 h UTC. Un visiteur n’est ni une session Google certifiée ni un clic marchand. Les agrégats de chemins sont des comptages par page et ne sont pas dédupliqués entre pages. Aucun ancien événement `/api/click` ne sert à attribuer un lecteur aux États-Unis.

## Google

| Indicateur | 4–10/12 | 11–17/12 | Variation |
|---|---:|---:|---:|
| Clics Search Console | 189 | 171 | −9,5 % |
| Impressions Search Console (arrondies) | 27 600 | 25 100 | −9,1 % |
| CTR affiché | 0,7 % | 0,7 % | stable |
| Position moyenne | 12,8 | 11,7 | +1,1 place |
| Visiteurs Vercel, provenance google.com | 395 | 305 | −22,8 % |
| Visiteurs Vercel, provenance vide | 1 237 | 2 433 | +96,7 % |

Clics Google par pays (Search Console) et visiteurs Vercel google.com :

| Pays | Clics Google avant → après | Visiteurs Vercel avant → après |
|---|---:|---:|
| IT | 36 → 26 | 38 → 31 |
| DE | 13 → 20 | 20 → 26 |
| FR | 31 → 16 | 48 → 22 |
| ES | 17 → 14 | 18 → 12 |
| SE | 5 → 13 | 8 → 12 |
| US | 13 → 12 | 142 → 105 |
| GB | 7 → 7 | 25 → 12 |
| PL | 7 → 5 | 8 → 5 |

La progression des visites sans provenance n’identifie pas des robots à elle seule. La baisse d’impressions et le CTR stable, avec une meilleure position moyenne, ne justifient pas de réécrire en masse les titres. La France et l’Italie ont perdu le plus de clics Google parmi les pays affichés.

## Pages prioritaires

| URL | Clics Google | Impressions | Visiteurs Vercel tous | Visiteurs Vercel google.com | Clics marchands Vercel attribués à la page | Clics journal 05–12 → 12–19 |
|---|---:|---:|---:|---:|---:|---:|
| /fr/guides/couverture-chauffante | 0 → 0* | 0 → 0* | 11 → 6 | 0 → 0 | 4 → 1 | 5 → 7 |
| /es/guides/probleme/balai-aspirateur-led-clignote | 4 → 3 | 175 → 183 | 15 → 4 | 3 → 4 | 0 → 0 | 0 → 0 |
| /it/blog/station-meteo-connectee-comparatif | 6 → 4 | 193 → 164 | 14 → 6 | 7 → 6 | 12 → 1 | 12 → 1 |
| /es/guides/brasero-electrico | 0 → 0* | 0 → 0* | 10 → 7 | 0 → 0 | 11 → 6 | 11 → 7 |
| /en/blog/robot-cuiseur-connecte-comparatif | 8 → 12 | 400 → 395 | 19 → 17 | 11 → 11 | 9 → 1 | 10 → 1 |
| /en/blog/waermepumpentrockner-vergleich | 0 → 0* | 0 → 0* | 13 → 15 | 1 → 3 | 8 → 0 | 9 → 0 |

* Aucune ligne dans le groupe Search Console filtré par les six URL canoniques exactes. Les trois lignes visibles totalisent exactement les 19/18 clics et 742/768 impressions du groupe. Ceci ne prouve pas une désindexation. Une autre source ou un autre périmètre de mesure est possible. Le groupe gagne 1 clic Google, CTR 2,3 → 2,6 %, position 7,5 → 7,6.

## Rectification du 20 décembre

Les deux dernières colonnes ci-dessus conservent les volumes observés pour l’audit. Les semaines ne sont pas comparables. Les 143 et 93 clics du journal du 19 décembre ne permettent pas d’attribuer une baisse à ces pages. La décomposition antérieure entre perte de trafic Google et conversion est retirée. Les chiffres de Search Console restent exploitables séparément.

Dans le relevé glissant du 20 décembre, Web Analytics compte 141 et 85 événements, dont 53 et 3 sous `/api/click`. Les 88 et 82 événements restants ne reconstituent pas les clics perdus lors des changements de collecte. Le journal interne compte séparément 135 et 92 clics. La baisse annoncée de 31,9 % est retirée. Le pays du serveur ne permet aucune attribution au lecteur.

Le passage au navigateur le 13 décembre (fc72aa2) et le retour des emplacements avec e0ab058 séparent les périodes. Sur les 56 événements du 13 au 17, 55 n’avaient pas d’emplacement. Les 29 événements du relevé depuis e0ab058 en ont un. Pour chaque indicateur, attendre deux fenêtres complètes consécutives de sept jours, même source, même collecte, mêmes champs disponibles et mêmes bornes horaires. Signaler les jours manquants et les volumes non attribués. Ne jamais additionner les événements de contexte aux clics.

## Contrôle quotidien Beatbot

Le protocole précédent comptait zéro pour Beatbot. Le nouveau contrôle laisse d’abord le pays ES pendant l'hydratation, puis simule FR, attend la réponse de l'API du marchand et le rendu visible avant de compter. Résultat sur production du 19 décembre : 24 couples page–programme HTTP 200. SharkNinja IT 14, Coolblue DE 6, Beatbot FR 6 (1 robots piscine, 3 comparatif, 2 guide piscine). Aucun bouton principal périmé ni attribut d'affiliation invalide dans cet échantillon. Les autres couples ont zéro première position avec preuve fraîche. La comparaison à l'ancien zéro Beatbot est invalidée ; ce jour constitue la nouvelle référence. Aucun lien marchand cliqué et aucun appel au beacon.

## 26 décembre

Les neuf guides de janvier et le Boxing Day sont soumis aux dates Madrid. Le test de sitemap vérifie l'absence le 25 décembre à 22:59:59 UTC et l'apparition le 25 à 23:00:00 UTC, minuit Madrid. La simulation de rendu du 18 décembre à 00:01 Madrid a trouvé les dix canoniques, 131 liens Amazon correctement tagués et les dix entrées dans les deux sitemaps. Aucun prix futur simulé. Le 19 décembre, les deux tests navigateur passent avec le serveur simulé au 26 décembre à minuit Madrid. Les 2 931 tests unitaires passent également.
