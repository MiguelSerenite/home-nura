# Feuille de route affiliation Home Nura — Noël 2026

Mandat de Miguel du 7 décembre 2026. Améliorer durablement les commissions et la qualité des offres sans fragiliser les visites ni les ventes actuelles. Appliquer les créneaux et exceptions de la recette par publication ci-dessous. Vérifier en production l’ascendance 90c3148, les identifiants Amazon, les liens et les données structurées après chaque déploiement. Modifier les titres et descriptions lorsqu’une raison mesurée le justifie, avec prudence sur les pages qui attirent déjà du trafic. Miguel gère les connexions, codes, inscriptions et secrets. La liste des sites déclarés sur Amazon reste en lecture seule. Homavise est géré dans son propre chat.

## Point de départ

Vercel Web Analytics, 7 novembre–6 décembre, relevé fourni le 7 décembre. 766 événements marchands, 549 visiteurs ayant cliqué. 408 clics sur la réponse rapide (53 %), puis 117 sur les blocs produits, 85 sur les pages de marché, 44 sur les sélections et 36 sur les tableaux. Parmi les marchés des liens, UK et FR 193 chacun, IT 143, ES 71, DE 49 et US 25. Les 1 434 visiteurs américains et les 25 clics vers des liens étiquetés US mesurent deux populations différentes. La suggestion de version est apparue à 939 visiteurs américains ; neuf sélections ont été comptées au total. Les volumes atypiques pour Singapour et la Chine motivent une vérification par signal de bot. Le pays seul ne suffit pas à classer un visiteur.

Rapports Amazon, période de 30 jours observée le 5 décembre, chiffres fournis par Miguel. FR 31,48 €, ES 23,99 €, IT 20,36 €, DE 14,04 €, US 3,72 $, CA 3,73 C$, GB 0,54 £. Ils précèdent le basculement des identifiants par site et n’attribuent pas les ventes US/CA à un identifiant précis.

La production du 7 décembre est le commit b9c03af, parent direct 90c3148. Les identifiants par marché mis en ligne le 6 décembre ont été contrôlés après la bascule sur quatre pages. Le [registre](identifiants-amazon.md) consigne les preuves et les contrôles à compléter.

## Lots et état

| Lot | État actuel | Livraison et contrôle |
| --- | --- | --- |
| 1. Compte Amazon | Accès Partenaires en attente de reprise par Miguel. Registre initial documenté à partir du dépôt. | Relever FR, IT, ES, DE, GB, US, CA sur 30 jours par identifiant, avec clics, articles commandés, articles expédiés et gains. Identifier les tags crédités US/CA. Vérifier Creators API puis Global Earning/OneLink ; seulement ensuite compter les IDs existants et créer les 24 identifiants de famille restants si la limite le permet. |
| 2. États-Unis et Canada | Le choix côté serveur couvre les 103 articles /en/blog/. | Vercel sélectionne l’encadré US ou CA avant envoi du HTML. Les articles et leurs canoniques restent communs. Les réponses publiques des articles anglais excluent la mise en cache partagée. Les liens recherchent la référence locale exacte sur Amazon France avec le tag du marché, selon le circuit Global Earning existant. Mesurer pays, boutique du lien, boutique visée, page et emplacement. Hors blog, le contrôle du 20 décembre couvre les guides d’achat, les duels, les sélections saisonnières et les anciennes pages Black Friday. Sans prix local vérifié, les budgets britanniques renvoient vers les idées cadeaux locales sans afficher de produit sous plafond. |
| 3. Conversion | [Cohorte des 50 URL](cohorte-affiliation-decembre-2026.md) établie sur Vercel. Premier lot de 22 articles transactionnels. Le verdict existant est compacté sur mobile, un mini-tableau reprend les critères des choix et la barre d’achat reprend l’offre du verdict quand elle est disponible. Les deux tableaux de capacité italiens sont conservés. | Réponse utile et bouton dans le premier écran mobile quand approprié, mini-tableau, barre mobile collante. Pour chaque lien /dp/, contrôler l’ASIN et son marché. Les prix, images et notes Amazon dépendent de l’accès approuvé et des règles Creators API. Le plafond de 24 h vaut pour les données éligibles à la mise en cache ; les images Amazon ne sont pas stockées. |
| 4. Noël et janvier | Dix hubs, 50 pages de budget, 20 guides par intérêt et dix guides d’échange. Les prix de budget dépendent d’une offre locale vérifiée. Le guide français des soldes et huit guides de janvier ouvrent le 26 décembre. Le menu canadien pointe ce jour-là vers le guide Boxing Day déjà public. | Au 10 décembre, aucune date limite générale stricte pour les commandes des acheteurs n’a été confirmée. Utiliser l’estimation de livraison affichée pour le produit, le vendeur et l’adresse du destinataire. Vérifier les URL saisonnières au moment de la bascule. |
| 5. Conformité et protection | Mentions officielles Amazon vérifiées dans les dix éditions. BotID Basic filtre les tentatives classées robot dans la mesure des clics. [Pare-feu et protocole](qualite-clics-affilies.md). | Vérifier les mentions lors des changements de blocs marchands. Quantifier les signaux classés et les cas indéterminés. Vérifier que les pages publiques restent accessibles aux robots de recherche et d’IA autorisés. |
| 6. Autres marchands | Coolblue en place. [Ninja IT et eufy FR](awin-ninja-eufy-2026-12.md) intègrent le lot conversion prioritaire. Autres programmes en attente. | Activer au cas par cas après validation Awin : Darty, Boulanger, Fnac, Cdiscount en FR, MediaMarkt en DE, Currys ou AO au UK, Coolblue en BE/NL, puis Walmart ou Target aux US. Vérifier vendeur, modèle, livraison et suivi. |
| 7. Suivi | Contrôle quotidien à 10 h dans le chat Home Nura. Rapport hebdomadaire commun à 8 h le lundi, dès le 14 décembre. | Comparer les sept rapports par site, marchand, marché et identifiant, avec commissions dans leur devise. Chaque jour, contrôler les tags et les fiches publiques sans suivre les liens affiliés. Le rapport BotID indique séparément la part parmi les verdicts déterminés et le nombre indéterminé sur le total observé. |

### Activation des prix de Noël FR et IT

L’intégration Creators API s’active uniquement si les trois variables `AMAZON_CREATORS_CREDENTIAL_ID`, `AMAZON_CREATORS_CREDENTIAL_SECRET` et `AMAZON_CREATORS_CREDENTIAL_VERSION` sont configurées dans **Production du projet Vercel `home-nura`**. Dans Partenaires Amazon, ouvrir **Outils → Creators API**, créer l’application Home Nura et y générer une nouvelle paire dédiée. Saisir l’identifiant, le secret et la version affichée par Amazon, puis redéployer. Les variables de l’application Homavise restent indépendantes.

Les sélections par destinataire n’affichent que les prix du produit exact sur Amazon.fr ou Amazon.it, avec date, heure et conditions. Le cache des offres est partagé par ASIN et marché. Un prix expire une heure après sa vérification. Les routes FR et IT lisent la configuration à chaque requête. Dans les journaux Vercel, `[amazon-creators]` indique le statut de configuration et les codes HTTP du jeton et de GetItems. Ces journaux ne contiennent ni valeurs d’environnement, ni corps de réponse, ni jetons. Une offre indisponible, conditionnelle, non confirmée ou expirée laisse le bouton marchand d’origine. Les guides FR et IT classent les produits dans la première des quatre tranches de 20, 30, 50 ou 100 € qui accepte leur prix Amazon daté. Une tranche vide garde son repère éditorial. Les autres marchés gardent leurs repères et le JSON-LD ne contient aucun prix.

Le quota Creators API est partagé par Home Nura, Homavise et, lors de son raccordement, Deskivio. Les lectures GetItems de Home Nura regroupent au plus dix ASIN par appel. Une limitation met le marché en pause cinq minutes au minimum, puis le délai double si l'essai suivant est limité. Un délai plus long fourni par Amazon s'applique. Aucun nouvel essai dans la requête concernée. Le dernier prix valide reste affichable jusqu'à une heure après son relevé, puis le bouton s'affiche seul. La pause de Home Nura est conservée dans son cache Vercel régional. Les relevés en masse se font après le relevé Homavise, un seul marché à la fois, au plus un appel par seconde. Le 7 décembre, Home Nura attend 14 h 45 (Madrid) si son relevé reste à faire.

Pour le compte rendu horaire, passer l'export complet des journaux Vercel de la plage voulue à `node scripts/amazon-creators-hourly.mjs < journaux.ndjson`. Le résultat contient, en UTC et par marché, le nombre d'appels GetItems, de HTTP 200 et de HTTP 429. Une ligne est signalée au-delà de 10 % de 429. Aucun prix, ASIN, corps de réponse ou secret dans ce journal. Le correctif Home Nura est publié dès validation. Pour Homavise, respecter deux heures entre mises en production, sauf si les HTTP 429 interrompent l’affichage des prix.

Les sélections Père Noël secret exigent aussi un produit exact avec un prix public sous le plafond. La page française répartit les offres dans deux tranches sans doublon, sous 20 € et de 20 € à moins de 30 €. La page italienne garde un plafond strict de 20 € et une offre au plus par idée. Les autres marchés ne réutilisent pas ces prix pour qualifier leur propre budget.

Les dix guides d’hiver reprennent les sélections du marché. Les prix Amazon datés viennent de la Creators API sur les marchés FR, IT et GB. Les prix des partenaires exigent un flux récent et l’ordre des boutons réutilise la règle de gain par clic, avec preuve du stock et de la référence. Les sélections de Boxing Day rejoignent la page canadienne existante le 26 décembre, sans nouvelle URL.

Le menu bascule le 26 décembre à minuit (Madrid) vers le guide local des soldes, ou Boxing Day pour le Canada. Les nouvelles pages de janvier s’ouvrent à la même date. Les sitemaps se régénèrent par revalidation horaire ; le contrôle programmé du 26 décembre vérifie les URL publiques avant leur soumission à IndexNow.

## Décisions Amazon à documenter

- Creators API exige l’inscription à la boutique cible, l’acceptation, au moins 10 ventes qualifiantes sur les 30 derniers jours pour accéder aux opérations produit et une approbation par région. Vérifier dans Associates Central, Outils → Creators API. Si éligible, préparer une application Home Nura. Miguel seul génère les identifiants, puis les saisit dans les variables d’environnement Vercel. [Critères et accès](https://affiliate-program.amazon.com/creatorsapi/docs/) · [Inscription et application](https://affiliate-program.amazon.com/creatorsapi/docs/en-us/onboarding/register-for-creators-api)
- Dans Associates Central, relever les boutiques liées, les préférences et la correspondance par tag. Les gains américains ou canadiens des rapports agrégés n’apportent pas une preuve d’attribution d’un lien direct. Vérifier l’ID dans SiteStripe de la boutique concernée et le lien via les outils Amazon, sans test de clic automatisé ni achat de qualification. [Aide OneLink](https://affiliate-program.amazon.com/help/node/topic/GAGAL4V362SH7EC5)
- Si Amazon.com requiert son propre compte pour le lien direct, Miguel passe par Associates Central US et fournit l’identité légale du bénéficiaire, adresse et téléphone, l’URL homenura.com et le profil éditorial/monétisation. Renseigner les coordonnées de paiement et compléter l’entretien fiscal dans le portail. Pour la revue Amazon, suivre les trois ventes qualifiantes dans les 180 premiers jours. Vérifier le tag attribué avec SiteStripe et le vérificateur de liens avant tout changement en production. [Inscription US](https://affiliate-program.amazon.com/creatorsapi/docs/en-us/onboarding/sign-up-as-an-amazon-associate) · [Revue des candidatures](https://affiliate-program.amazon.com/help/node/topic/G8TW5AE9XL2VX9VM) · [Entretien fiscal Amazon](https://affiliate-program.amazon.com/help/node/topic/GMVSBL86R9337EB6)
- Pour Noël, les calendriers Amazon Shipping France et UK concernent la collecte des colis des expéditeurs. Pour une recommandation aux acheteurs, employer la date affichée par la boutique pour le produit, le vendeur, l’adresse et le mode de livraison. [Amazon Shipping France](https://shipping.amazon.fr/pic) · [Amazon Shipping UK](https://shipping.amazon.co.uk/peak)

## Inscriptions Amazon US et Canada

1. Miguel ouvre [Associates Central US](https://affiliate-program.amazon.com/) et [Associates Central Canada](https://associates.amazon.ca/welcome). Dans chaque portail, vérifier d’abord si une boutique locale associée à son compte existe déjà et si elle donne accès à un identifiant de lien direct.
2. Pour une boutique manquante, lancer l’inscription avec le compte Amazon retenu. Renseigner le bénéficiaire légal et son contact, l’adresse, le téléphone, l’URL publique de Home Nura et le profil d’activité demandé (guides et comparatifs, sources de trafic réelles, modes de monétisation). Miguel saisit lui-même tout code de vérification et toute information fiscale ou bancaire.
3. Compléter les modes de paiement du marché et l’entretien fiscal proposé dans le portail. Suivre la demande de chaque programme, y compris les trois ventes qualifiantes dans les 180 premiers jours lorsque la boutique examine une nouvelle candidature. Les achats personnels ne qualifient pas. [Revue US](https://affiliate-program.amazon.com/help/node/topic/G8TW5AE9XL2VX9VM) · [Revue Canada](https://associates.amazon.ca/help/node/topic/G8TW5AE9XL2VX9VM)
4. Relever l’identifiant public présenté par SiteStripe de chaque boutique et vérifier un lien vers une fiche locale exacte avec les outils Amazon. Contrôler ce que le compte autorise via [OneLink](https://affiliate-program.amazon.com/help/node/topic/G8JHEWQ9GTDUN7EH). Vérifier séparément l’éligibilité de la boutique à Creators API. Le registre conserve seulement le tag public, la boutique et la preuve de contrôle. Les secrets sont saisis par Miguel dans Vercel Production.

Programmes US à examiner pour une candidature distincte, selon le catalogue et les conditions du programme.

| Programme | Point d’entrée |
| --- | --- |
| Best Buy | [Portail officiel vers Impact](https://www.bestbuy.com/site/misc/best-buy-affiliate-program/pcmcat198500050002.c?id=pcmcat198500050002) |
| Walmart | [Programme officiel](https://affiliates.walmart.com/) |
| Target | [Target Partners via Impact](https://partners.target.com/) |
| Home Depot | [Programme officiel via Impact](https://www.homedepot.com/c/SF_MS_The_Home_Depot_Affiliate_Program) |
| Ninja | [SharkNinja via Impact](https://www.sharkninja.com/affiliate.html) |
| Cosori | [Programme de la marque](https://cosori.com/pages/affiliates) |
| Dyson | Vérifier le programme Dyson US dans le réseau avant candidature |

## Recette par publication

Espacer les mises en production d’au moins deux heures et regrouper les lots prêts et testés. Publier immédiatement un correctif qui touche les revenus ou la conformité, par exemple un lien cassé, un identifiant incorrect, une mention absente, une page en erreur ou un prix faux. Vérifier l’ascendance du commit `90c3148` avant toute publication.

Conserver les changements de documentation avec le prochain lot de code. Le contrôle Vercel compare `HEAD` au dernier déploiement réussi **pour la branche**. Il ignore les modifications dans `docs/` et les guides de dépôt `README.md`, `AGENTS.md` et `CLAUDE.md`. Un fichier public, une base Git absente ou divergente, une erreur Git ou un redéploiement du même commit déclenchent une compilation. Aucun réglage du projet Vercel ne fait partie de ce lot.

Contrôler le créneau de production, la base Git, le lint, les tests, la compilation et les liens des pages touchées. Sur le domaine public, vérifier le bon déploiement, titres, descriptions, canoniques, offre, tags, panier d’événements et absence de débordement à 390 px. Les vérifications automatiques d’existence des fiches utilisent leur URL sans tag. IndexNow reçoit seulement les URL modifiées et déjà publiques. Suivre clics qualifiés, part ciblée US/CA, ventes expédiées et commissions par devise. Utiliser des fenêtres comparables après publication et relever les données manquantes.


## Recette locale du lot nord-américain

Les titres, descriptions et canoniques des 103 articles anglais correspondent à la compilation de production du 7 décembre. 2 238 tests unitaires, 195 tests Chromium et 18 360 pages compilées. Le lint signale un avertissement existant. Les trois parcours navigateur GB/US/CA à 390 px contrôlent les liens visibles, sans cliquer vers Amazon. L’audit npm de production est revenu à zéro avis après le passage à Next.js 16.4.5. [Correctif officiel Next.js](https://github.com/vercel/next.js/releases/tag/v16.4.5)


## Publication du lot Noël

Le lot ajoute dix URL /{lang}/christmas-gifts, quatre plafonds d’achat par page et sept parcours par destinataire. La France et le Royaume-Uni relient aussi leurs comparatifs de couvertures chauffantes. Le lot conserve la distinction entre budget d’achat et prix marchand. Les sources disponibles portent sur le délai affiché de l’offre et les conditions propres au service. Aucune échéance générale de commande avant Noël n’a été confirmée. Pour NL, PL, SV et CA, il reste à confirmer une source locale directement pertinente.

Après vérification publique, soumettre explicitement les dix nouvelles URL à IndexNow. Le workflow automatique actuel ne déduit pas la publication à partir d’un nouveau gabarit. Regrouper les URL et utiliser les variantes servies, selon la commande documentée dans scripts/indexnow.ts.


Dans le lot conversion, le premier bouton est testé dans le premier écran mobile sur le comparatif Ninja–Philips (GB, US et IT) et le guide météo français. Les 22 URL figurent dans lib/blog/priority-verdicts.ts. Le complément mesure les rangs du verdict, des fiches, du tableau et de la barre mobile et inscrit la page et l’emplacement dans les références Awin. Les deux tableaux italiens utilisent les capacités du catalogue pour les modèles exacts déjà recommandés. La barre d’achat existante continue de s’afficher selon le défilement. Les pages de dépannage, les contenus historiques et les articles restants de la cohorte nécessitent des choix de présentation adaptés à leur intention.


Le 7 décembre, le lot conversion a été contrôlé en production sur la cohorte Vercel à 1 280 × 723 px. Sur 50 URL en HTTP 200 avant et après, 22 affichent un bouton marchand entier dans le premier écran après publication, contre zéro avant. Sur le duel italien, le bord supérieur du bouton passe de 1 375 à 547 px sur ordinateur. À 390 × 844 px, le bouton apparaît de 748 à 796 px. Les mesures sont des contrôles de rendu et ne démontrent pas un gain de clics ou de commissions.

### Extension de Noël

Sept parcours d’échange de cadeaux, pour US, UK, FR, IT, DE, ES et CA, sont reliés depuis leurs hubs et dans le sitemap. Le sélecteur redirige vers le hub cadeaux local quand le marché ne dispose pas de page d’échange. Les montants indiquent un plafond à respecter au panier. Le complément du 10 décembre étend les budgets et les deux guides par intérêt aux cinq éditions restantes. Le contrôle public des sept nouveaux guides et des dix menus a réussi. Le lot IndexNow des sept guides et de leurs sept hubs a reçu HTTP 200 après contrôle de la clé. Une nouvelle recherche n’a pas confirmé de date limite générale applicable aux achats Noël 2026. Vérifier l’estimation de l’article à l’adresse de livraison. [Amazon UK pour les acheteurs, calendrier antérieur](https://www.aboutamazon.co.uk/news/retail/amazon-last-date-order-christmas-delivery) · [Amazon Shipping UK pour les expéditeurs](https://shipping.amazon.co.uk/peak)

Le fichier court llms.txt renvoie vers les hubs, les index, le sitemap principal et llms-full.txt pour le texte des articles. Les règles des robots et le sitemap principal restent servis sur leurs URL établies. Les vues /sitemap-guides.xml, /sitemap-comparatifs.xml, /sitemap-cadeaux.xml et les dix fichiers accessibles via /sitemap-langues.xml reprennent les URL, dates, images et alternates du sitemap principal.

### Relevé livraison du 10 décembre

Les guides détaillés et échanges complètent les dix éditions. Les sélections par budget exigent toujours un prix local daté. Les autres pages proposent des critères et des guides d’achat pour vérifier le panier. Aucune échéance générale pour les acheteurs n’a été confirmée dans les dix éditions. Amazon recommande de saisir l’adresse et de vérifier la promesse de la fiche et du panier. Les calendriers Amazon Shipping indiquent quand les expéditeurs devraient remettre leurs colis. Les pages de janvier restent programmées au 26 décembre à minuit, heure de Madrid. La date de droit commun des soldes françaises est le 6 janvier 2027 à 8 h.

- [Conseils aux acheteurs Amazon France](https://www.aboutamazon.fr/actualites/nos-boutiques/derniere-date-commande-amazon-noel) et [Amazon UK](https://www.aboutamazon.co.uk/news/retail/amazon-last-date-order-christmas-delivery).
- [Calendrier expéditeurs Amazon Shipping France](https://shipping.amazon.fr/pic), [Italie](https://shipping.amazon.it/picco), [Royaume-Uni](https://shipping.amazon.co.uk/peak).
- [Règle française des soldes d’hiver](https://www.legifrance.gouv.fr/loda/article_lc/LEGIARTI000038524721).

### Critères et données éditoriales

Le duel anglais Ninja–Philips indique les vérifications à faire avant l’achat et renvoie à la méthode éditoriale. Sa date visible, dateModified et son entrée sitemap suivent cette révision. Les dates existantes des autres guides restent fondées sur leurs propres révisions. Le balisage Product du duel italien indique les modèles documentés, la marque et le motif du choix. Les produits du balisage ne portent ni prix Amazon, ni avis, ni note agrégée, ni image attribuée à Creators API. Le contrôle local des 50 URL retrouve les 22 boutons entiers dans le premier écran à 1 280 × 723 px.
