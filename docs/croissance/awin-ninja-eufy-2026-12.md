# Offres Awin Ninja Italie et eufy France

Le lot conversion prioritaire ajoute des liens profonds via l’éditeur Awin 1255925. L’acceptation des deux programmes et l’autorisation des liens profonds ont été confirmées par Miguel via Claude le 7 décembre. Amazon reste proposé. Ninja, eufy ou Coolblue passe en premier lorsque le modèle est exact, le prix du flux date de moins de 24 h, le stock est confirmé et le gain attendu par clic est supérieur.

| Programme | Annonceur | Marché | Lien | Information commerciale |
| --- | --- | --- | --- | --- |
| SharkNinja | 32299 | Italie | Vedi su Ninja | Link remunerato |
| eufy | 103269 | France | Voir chez eufy | Lien rémunéré |

Les correspondances exactes figurent dans lib/merchant-offers/brand-offers.ts. AF500EU, SL400EU et SL451EU sont des fiches différentes. Le kit eufyCam S3 Pro inclut la HomeBase S380. L’offre SoloCam S340 cible la version correspondant au modèle décrit, pas la révision S340 sans eMMC. Le catalogue français consulté et les recommandations actuelles ne fournissent pas de fiche de serrure eufy française correspondante. Aucun lien eufy n’a été ajouté sur la seule base d’une mention de marque.

Le lien Awin contient awinmid, awinaffid et le paramètre ued de la fiche officielle. Le clickref identifie la langue, la page et l’emplacement, par exemple `homenura_it_ninja-vs-philips-quel-rqa1d8_verdict_1`. Une empreinte du chemin distingue les slugs longs en respectant les 50 caractères du rapport Awin. Coolblue conserve le lien et la fiche transmis par le flux, avec un clickref du même format. [Documentation ClickRef d’Awin](https://success.awin.com/articles/en_US/Knowledge/What-is-click-reference-and-what-can-I-use-this-for)

Vercel Web Analytics reçoit le marché et le marchand sur `click_affiliate`. L’emplacement, le pays et la boutique figurent dans `click_affiliate_context` sur Pro. Le journal interne conserve aussi l’identifiant du programme. Son champ conversionPlacement distingue les rangs du verdict (verdict_1, verdict_2…), les cartes (card_1, card_2…), table et sticky. Les dimensions des rapports existants restent disponibles.

## Contrôle local du 7 décembre

Le build renvoie 156 boutons sur 75 URL, vers 16 fiches distinctes. Les sept fiches eufy retournent 200 avec le titre de la fiche attendue. Les neuf fiches Ninja ont été retrouvées sur le site officiel avec leurs références. La sonde directe rencontre la protection Cloudflare (403), donc leur statut 200 dans un navigateur reste à confirmer après publication. [Format officiel du lien Awin](https://success.awin.com/articles/en_US/Knowledge/What-is-deep-linking-and-why-should-I-use-this) · [FlexDrawer AF500EU](https://www.sharkninja.it/friggitrice-ad-aria-ninja-flexdrawer-da-104-l/AF500EU.html) · [Catalogue eufy France](https://fr.eufy.com/sitemap.xml)

## Contrôle après publication

Contrôler le HTML et l’ordre des boutons après chargement du flux, sur le duel italien, les caméras et sonnettes françaises ainsi que les sélections Coolblue des éditions française, allemande et néerlandaise. Comparer les liens Awin au registre et ouvrir seulement les fiches marchandes publiques, sans identifiant de suivi. Une protection anti-robots rend la fiche indéterminée.

Pour Coolblue, une ligne sans date peut reprendre l’heure du dernier import du flux Awin correspondant, si celui-ci confirme le stock. La priorité exige un EAN identique ou un code de référence complet. Deux suffixes de référence différents écartent l’offre quand aucun EAN identique ne permet de trancher. Les liens Coolblue Belgique restent réservés aux visiteurs situés en Belgique.
