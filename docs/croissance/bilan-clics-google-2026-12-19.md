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

Le journal interne sur les deux semaines complètes passe de 143 à 93 (−50). Les pages météo IT, robot cuiseur EN et sèche-linge EN expliquent respectivement −11, −9 et −9, soit 29 clics de la baisse de 50. Elles ont déjà reçu le 18 décembre le correctif mobile du commit 4d92d63 (674 → 598, 749 → 673, 711 → 635 px sur Chrome 390 px). Le bilan n'a pratiquement pas de période après ce correctif. Sur couverture chauffante, le journal montre une progression de 5 à 7. Sur le problème de voyant espagnol, les visites Google n’ont pas baissé dans Vercel et la page ne produisait aucun clic affilié sur les deux semaines complètes. Aucune nouvelle réécriture fondée sur ces faibles volumes.

## Part de la perte de provenance Google

Pour le sous-ensemble des clics Vercel avec page visible (exclusion de `/api/click`), le referrer google.com est associé à 44 puis 12 clics marchands, pour 395 puis 305 visiteurs. À taux initial constant (44/395 soit 11,1 clics pour 100 visiteurs), 305 visiteurs auraient associé environ 34 clics. La baisse de volume correspond ainsi à environ 10 clics sur 32 perdus (31 %), le résidu à environ 22 (69 %), sans preuve de causalité. Le taux observé passe à 3,9 clics pour 100 visiteurs. Ce calcul compare des agrégats d'une provenance et exclut le trafic serveur non attribuable. Il ne représente pas un entonnoir individuel ni une attribution fiable de tous les 50 clics perdus. Les changements de collecte, de mix des pages, de provenance et d'intention peuvent modifier le résidu. La baisse ne s'explique pas entièrement par la perte de visibilité Google, particulièrement sur les robots cuiseurs et sèche-linge EN.

## Contrôle quotidien Beatbot

Le protocole précédent comptait zéro pour Beatbot. Le nouveau contrôle laisse d’abord le pays ES pendant l'hydratation, puis simule FR, attend la réponse de l'API du marchand et le rendu visible avant de compter. Résultat sur production du 19 décembre : 24 couples page–programme HTTP 200. SharkNinja IT 14, Coolblue DE 6, Beatbot FR 6 (1 robots piscine, 3 comparatif, 2 guide piscine). Aucun bouton principal périmé ni attribut d'affiliation invalide dans cet échantillon. Les autres couples ont zéro première position avec preuve fraîche. La comparaison à l'ancien zéro Beatbot est invalidée ; ce jour constitue la nouvelle référence. Aucun lien marchand cliqué et aucun appel au beacon.

## 26 décembre

Les neuf guides de janvier et le Boxing Day sont soumis aux dates Madrid. Le test de sitemap vérifie l'absence le 25 décembre à 22:59:59 UTC et l'apparition le 25 à 23:00:00 UTC, minuit Madrid. La simulation de rendu du 18 décembre à 00:01 Madrid a trouvé les dix canoniques, 131 liens Amazon correctement tagués et les dix entrées dans les deux sitemaps. Aucun prix futur simulé. Le 19 décembre, les deux tests navigateur passent avec le serveur simulé au 26 décembre à minuit Madrid. Les 2 931 tests unitaires passent également.
