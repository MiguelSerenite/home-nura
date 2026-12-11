# Programmes Awin de Home Nura

Le [registre des candidatures](../../lib/merchant-offers/awin-applications.ts) reprend les 108 identifiants distincts du premier relevé du 7 décembre 2026. Le relevé de 12 h 10 a marqué trois de ces candidatures comme refusées et ajouté seize refus. Le registre compte donc 105 candidatures en attente et 19 refus. Le profil de Tado 25066 correspond à un programme commun aux Pays-Bas et à la Belgique. [Profil Tado NL-BE](https://ui.awin.com/merchant-profile/25066?setLocale=nb_NO)

Les programmes branchés sont eufy FR 103269, SharkNinja IT 32299 et Coolblue NL 85161, BE 85165 et DE 85171. La Belgique utilise des flux séparés pour les éditions francophone et néerlandophone. Leur [table d’annonceurs actifs](../../lib/merchant-offers/types.ts) autorise les liens et la mesure des clics. Le relevé du 8 décembre à 9 h ajoute ECOVACS FR 131716 (commission 5 %, liens profonds autorisés, flux Create-a-Feed 119005). Les clics ECOVACS utilisent le marchand `ecovacs_fr`. SIHOO FR 119535 est accepté et sans lien Home Nura, faute de contenu correspondant. Le relevé marque également Levoit FR et ES, Cosori GB et ES, Swan GB, expert DE et Vanden Borre BE comme refusés. Les candidatures en attente et les refus restent désactivés.

Après acceptation, relever le marché du programme et vérifier si Awin autorise les liens profonds. Confirmer le domaine et une fiche correspondant exactement au produit. Brancher uniquement l’annonceur accepté. Utiliser l’identifiant éditeur 1255925 et la référence de page et d’emplacement, dans la limite de 50 caractères du rapport Awin. Garder les liens livrés par un flux approuvé, comme pour Coolblue. [Liens profonds Awin](https://success.awin.com/articles/en_US/Knowledge/What-is-deep-linking-and-why-should-I-use-this) · [Références de clic Awin](https://success.awin.com/articles/en_US/Knowledge/What-is-click-reference-and-what-can-I-use-this-for)

Un prix est affiché à partir du flux confirmé du marchand avec sa date de relevé. Une fiche directe sans prix issu du flux conserve un bouton de visite et la mention d’affiliation. Vérifier la concordance du produit, l’identifiant annonceur, le marché et le suivi avant de publier.

## Priorité des offres et candidatures du 8 décembre

La mesure utilise le même marché, les mêmes 30 jours et les commissions validées. Le rapport du lundi distingue les deux dernières semaines complètes et le classement sur 30 jours. L’événement `click_affiliate` porte `merchant`, `network` et `program_id` (annonceur Awin ou identifiant Amazon). Les commandes et commissions sans attribution au site restent à part. Conserver les devises locales pour les rapports. Pour alimenter le classement dans `lib/merchant-offers/priority.ts`, importer seulement des observations Home Nura comparables en EUR, avec date de fin, clics et commissions validées. À défaut, le code utilise les EPC Awin communiqués le 8 décembre, 0,38 € comme hypothèse ECOVACS et 0,15 € comme référence Amazon.

Le rang principal exige un programme accepté, une référence exacte, un stock confirmé et un prix de moins de 24 heures provenant du flux. Les dates absentes, futures et expirées ne rendent pas un produit éligible. Amazon conserve son URL et ses identifiants. Coolblue Belgique reste réservé aux visiteurs belges. Sihoo et Büromöbel Experte n’ont aucun raccordement actif dans ce lot. Les correspondances ci-dessous sont des pistes par gamme. À l’acceptation, relever l’identifiant, le marché, la référence fabricant et le flux avant d’associer une fiche à un produit.

| Programmes en attente | Produits ou familles à rapprocher |
|---|---|
| Epeda, Bultex, Emma, Camif | Literie et équipement de chambre, uniquement si un guide Home Nura couvre la référence |
| Narwal | Robots aspirateurs et laveurs |
| Beatbot | Robots de piscine |
| Acer, MSI, JBL, Targus | Écrans, informatique, audio et accessoires correspondants |
| Diablo Chairs | Sièges de bureau ou gaming si le catalogue couvre la référence |
| UGREEN | Chargeurs, hubs et accessoires électriques compatibles |
| Zwilling, Joseph Joseph | Appareils et accessoires de cuisine selon le catalogue |
| RueDuCommerce, AliExpress, FNAC PRO, Conrad | Références identiques d’enseignes multimarques, vendeur et marché à contrôler |
| Navimow, Vevor, Decathlon UK | Robots tondeuses, équipement d’atelier ou extérieur et produits compatibles avec le catalogue |
| DREO, Coway | Ventilateurs, chauffage d’appoint et purificateurs selon les gammes réelles |
| Mibro FR | Appareils connectés, seulement sur référence et marché identiques |

Le second relevé du 8 décembre laisse 80 candidatures de ce lot en attente sur dix éditions, ainsi que Mibro FR et Ici Présent FR au statut `joined`. La [correspondance par annonceur, édition et modèles](correspondances-awin-2026-12-08.md) distingue les références Home Nura à rechercher des offres confirmées.

Le relevé du 8 décembre à 15 h 55 confirme Emma IT (21198, EPC réseau 0,23 €) et Lunzo DE (69786, EPC réseau 0,02 €). Les fiches Emma One (EMAON160190CAC) et Emma Original (EMAHE160190AAE), toutes deux en 160 × 190 cm, ont été ouvertes sur le site Emma et permettaient de sélectionner l'achat. Le prix et la priorité du bouton dépendent du flux Awin, du stock et d'un relevé de moins de 24 h. Une offre Amazon exige une preuve pour la même référence.
Lunzo est accepté. Un bouton secondaire reste soumis à la correspondance exacte du produit et à une absence vérifiée de ce produit sur Amazon.de. Aucun produit du catalogue allemand ne remplit ces conditions dans ce relevé.
Tchibo DE (11792) et Conrad FR (127985) sont refusés.

## Relevé du 11 décembre 2026

Vevor FR (28835) est accepté. Le réseau annonce un EPC de 0,19 €, une conversion de 5,9 % et 85,7 % de ventes validées. Aucun modèle Vevor n’est actuellement nommé dans le catalogue Home Nura. Autoriser une fiche seulement après rapprochement d’une référence exacte avec le flux de ce programme et un prix daté avec stock confirmé. Aucun bouton Vevor n’est activé sur la seule base de son EPC.

Bosch Hausgeräte DE (102205) et EURONICS DE (14433) sont refusés.

### Relevé du 11 décembre à 18 h 45 (Madrid)

- **Shelly DE (121792)**. Références européennes retenues : Plug S MTR Gen3 blanc (3800235261842), 1 Gen4 (3800238070687), 1PM Gen4 (3800238070717), 2PM Gen4 (3800238070748) et EM Gen3 avec pince 50 A (3800235261873). L’offre exige une ligne EUR datée, en stock, avec le code exact. [Shelly Allemagne](https://www.shelly.com/de/collections/smart-switches-dimmers)
- **Samsung Canada (18530)**. Le Bespoke AI Jet Ultra VS90F40DMK/AA peut être associé au modèle canadien déjà recommandé. La fiche du fabricant établit la référence. L’offre exige la ligne CAD exacte, datée et en stock. Le registre ne contient pas de téléviseur Samsung CA vérifié. [Fiche Samsung Canada](https://www.samsung.com/ca/vacuum-cleaners/stick/vc9700cl-stick-vacuum-jet-ai-ultra-400w-black-vs90f40dmk-aa/)
- Les offres Shelly et Samsung restent derrière Amazon au gain par clic de référence. Le bouton apparaît dans le pays concerné uniquement.
- Refus en vigueur : Shelly ES 128973, Arlo Security DE 34689, notebooksbilliger DE/AT 11348, Xiaomi FR 22897 et SIEMENS Hausgeräte DE 121642.
