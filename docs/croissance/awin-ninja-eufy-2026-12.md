# Offres Awin Ninja Italie et eufy France

Le lot conversion prioritaire ajoute des liens profonds via l’éditeur Awin 1255925. L’acceptation des deux programmes et l’autorisation des liens profonds ont été confirmées par Miguel via Claude le 7 décembre. Les offres Amazon restent en première position.

| Programme | Annonceur | Marché | Lien | Information commerciale |
| --- | --- | --- | --- | --- |
| SharkNinja | 32299 | Italie | Voir chez Ninja | Link remunerato |
| eufy | 103269 | France | Voir chez eufy | Lien rémunéré |

Les correspondances exactes figurent dans lib/merchant-offers/brand-offers.ts. AF500EU, SL400EU et SL451EU sont des fiches différentes. Le kit eufyCam S3 Pro inclut la HomeBase S380. L’offre SoloCam S340 cible la version correspondant au modèle décrit, pas la révision S340 sans eMMC. Le catalogue français consulté et les recommandations actuelles ne fournissent pas de fiche de serrure eufy française correspondante. Aucun lien eufy n’a été ajouté sur la seule base d’une mention de marque.

Le lien Awin contient awinmid, awinaffid et le paramètre ued de la fiche officielle. Le clickref identifie la langue, la page et l’emplacement, par exemple `homenura_it_ninja-vs-philips-quel-choisir_verdict_1`. Une empreinte du chemin distingue les slugs longs en respectant les 50 caractères du rapport Awin. Coolblue conserve le lien et la fiche transmis par le flux, avec un clickref du même format. [Documentation ClickRef d’Awin](https://success.awin.com/articles/en_US/Knowledge/What-is-click-reference-and-what-can-I-use-this-for)

Les boutons Ninja et eufy gardent placement=brand_offer et merchant dans Vercel Web Analytics. Le journal interne conserve également le pays, la boutique et l’identifiant éditeur. Son champ conversionPlacement distingue les rangs du verdict (verdict_1, verdict_2…), les cartes (card_1, card_2…), table et sticky. Les dimensions des rapports existants restent disponibles.

## Contrôle local du 7 décembre

Le build renvoie 156 boutons sur 75 URL, vers 16 fiches distinctes. Les sept fiches eufy retournent 200 avec le titre de la fiche attendue. Les neuf fiches Ninja ont été retrouvées sur le site officiel avec leurs références. La sonde directe rencontre la protection Cloudflare (403), donc leur statut 200 dans un navigateur reste à confirmer après publication. [Format officiel du lien Awin](https://success.awin.com/articles/en_US/Knowledge/What-is-deep-linking-and-why-should-I-use-this) · [FlexDrawer AF500EU](https://www.sharkninja.it/friggitrice-ad-aria-ninja-flexdrawer-da-104-l/AF500EU.html) · [Catalogue eufy France](https://fr.eufy.com/sitemap.xml)

## Contrôle après publication

Compiler l’arbre exact et attendre que homenura.com pointe sur le déploiement. Depuis ce checkout, exécuter `npx tsx scripts/analytics/check-brand-offers.ts --production --merchants`. L’audit compare chaque ancre Awin publique au build, puis ouvre chaque destination officielle une seule fois sans tag de suivi. Un code 2 signale au moins une fiche encore à confirmer. Confirmer les éventuelles réponses de protection par une consultation ordinaire de la fiche, et indiquer les cas restant indéterminés. Vérifier également l’ordre Amazon puis marque et le rendu à 390 px sur le duel italien et le comparatif de caméras français.
