# Programmes Awin de Home Nura

## Annuaire du 25 décembre 2026, toutes régions

Le [registre](../../lib/merchant-offers/awin-applications.ts) compte 311 identifiants distincts, dont 51 adhésions, 115 refus, 143 candidatures en attente, une suspension et une fermeture. Les 33 programmes sélectionnés par Home Nura sont tous actifs. Les 17 nouvelles candidatures en Espagne, Pologne, Suède, aux États-Unis et sur plusieurs territoires ne génèrent aucun lien. Aucun changement dans les refus.

[Meross UK](./meross-uk-2026-12-25.md) est la seule nouvelle adhésion depuis le relevé précédent. Les preuves de prix utilisées pour le classement doivent correspondre à la devise du marché et à un stock cohérent. Un import périmé ne peut être rajeuni par la date de la fiche produit. Le contrôle des liens HTML locaux ne couvre pas à lui seul les boutons géolocalisés, les flux conditionnels ou les pages rendues à la demande.

## Historique du 24 décembre 2026

[Relevé complet du 24 décembre 2026 par pays et par marchand](./awin-2026-12-24.md) · 50 actifs, 32 autorisés par Home Nura, 115 refusés, 127 en attente, un suspendu et un fermé.

## Historique du 7 décembre 2026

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
- Shelly DE reste derrière Amazon. Avec un gain réseau de 1,00 CAD par clic, Samsung Canada peut passer devant Amazon si la référence est exacte et si le prix et le stock datent de moins de 24 heures. Le bouton apparaît dans le pays concerné uniquement.
- Refus en vigueur : Shelly ES 128973, Arlo Security DE 34689, notebooksbilliger DE/AT 11348, Xiaomi FR 22897 et SIEMENS Hausgeräte DE 121642.

## Relevé du 21 décembre 2026 et choix du vendeur

Dans [Mes programmes Awin](https://ui.awin.com/awin/affiliate/1255925/merchant-directory/index/tab/active/page/1), le compte éditeur 1255925 affiche 47 accords actifs, dont 39 avec un flux. Home Nura reconnaît 31 identifiants dans [la liste des magasins](../../lib/merchant-offers/types.ts). Une adhésion ne prouve ni la présence du modèle dans un flux ni sa disponibilité locale.

| Marché | Priorité de développement | Vérification à effectuer |
|---|---|---|
| Italie | Ninja SL400EU, AF500EU et SmartLid OL750EU dans les tableaux, comparateurs et quiz | Pour le SmartLid, conserver B09N3VQBMX et viser la [fiche OL750EU](https://www.sharkninja.it/multicooker-ninja-smartlid-da-75-l/OL750EU.html). L’OP500EU est un produit distinct. |
| Allemagne, Pays-Bas, Belgique | Comparer aussi Coolblue pour chaque sélection, y compris les résultats personnalisés | Exiger la référence exacte et le flux du pays. En Belgique, distinguer les deux langues. |
| France | Robots Narwal et ECOVACS, caméras eufy et Arlo | Vérifier les accessoires livrés, le nombre de caméras, la couleur et le code du kit. |
| Royaume-Uni | Arlo et Shelly en complément du magasin de marque | Chercher la référence Arlo ou le nom du modèle Shelly britannique sur Amazon UK. Une recherche ne garantit aucune disponibilité. |
| France, à développer | Vevor 28835 pour l’atelier et le jardin | Partir du code fabricant et vérifier la variante électrique et le contenu du colis avant d’associer une fiche Amazon. |
| France et Allemagne, à examiner | AliExpress FR 26009 et Lunzo DE 69786 | Garder le vendeur et la référence vérifiables. Pas de lien générique. Lunzo reste réservé aux articles indisponibles sur Amazon. |

Les gains par clic affichés par le réseau le 21 décembre incluent Coolblue DE (1,70 €), Narwal FR (1,07 €), eufy FR (0,58 €), SharkNinja IT (0,25 €) et Arlo FR (0,18 €). L’ordre utilise les commissions validées du site si elles sont disponibles pour une période comparable. À défaut, il utilise les [repères du réseau](../../lib/merchant-offers/priority.ts). Le repère Amazon reste 0,15 €. Xiaomi conserve sa restriction au second rang tant que la comparaison par catégorie manque. Aucun gain du site ne se déduit de ces moyennes.

Pour comparer les résultats, segmenter les clics par page, emplacement, pays et marchand sur des périodes de mesure identiques. Contrôler les commissions validées après le délai d’annulation. Le nombre de boutons disponibles sert à vérifier la couverture des offres.
