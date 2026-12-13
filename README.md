This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Clics affiliés : lire les clics par emplacement et par marché

Chaque clic sur un lien Amazon envoie une balise à `/api/click` (`lib/analytics.ts`, `trackAffiliateClick`), qui écrit une ligne JSON dans les logs Vercel. Aucune donnée personnelle : ni IP, ni navigateur, ni cookie, ni identifiant.

```json
{"event":"affiliate_click","at":"2026-11-02T10:00:00.000Z","path":"/de/blog/…","articleSlug":"…","lang":"de","market":"de","placement":"table","surface":null,"model":"…","store":"amazon.fr","tag":"<ID de suivi du marché>"}
```

| Champ | Contenu |
| --- | --- |
| `placement` | le bloc cliqué (liste fermée `CLICK_PLACEMENTS` de `lib/affiliate-click.ts`) : `quick_answer`, `picks`, `product_block`, `body_link`, `table`, `card`, `sticky_bar`, `comparator`, `quiz`, `black_friday`, `floor_care`, `market_page`, `category_catalog`, `coolblue_offer` |
| `market` | le marché du lien ou, par défaut, de la page : `fr`, `uk` (version anglaise), `de`, `es`, `it`, `nl`, `pl`, `se` (version suédoise), `us`, `ca` |
| `store` | la boutique du lien : `amazon.fr`, ou `amazon.it` pour l'italien ; `coolblue.nl`, `coolblue.de` ou `coolblue.be` pour une offre Coolblue |
| `targetStore` | la boutique visée par une offre US ou Canada, distincte du premier hôte Amazon FR |
| `country` | le pays de la requête fourni par Vercel, ou `null` |
| `tag` | l'identifiant de suivi du lien, celui des rapports Associates Central ; `awin-1255925` (compte éditeur Awin) pour Coolblue |
| `surface` | l'ancienne dimension (`verdict`, `after-h2`, `bottom`, `sticky`…), seule présente dans les lignes d'avant le 01/11/2026 ; gardée pour comparer avant/après et pour séparer les blocs produit en milieu (`after-h2`) et en fin d'article (`bottom`) ; `null` pour les blocs qui n'en avaient pas (tableaux, cartes, comparateur, quiz) |

**Lire les clics :**

1. Dans Vercel → projet → *Logs*, filtrer sur `affiliate_click` (environnement *Production*).
2. Ou exporter puis compter en ligne de commande (Vercel CLI 50.41, projet lié) :

```bash
vercel logs --environment production --no-branch --query 'affiliate_click' --since 7d --limit 10000 --json > clicks.jsonl
npx tsx scripts/analytics/affiliate-clicks.ts clicks.jsonl
```

`--no-branch` est indispensable : sans lui, la CLI ne garde que les logs de la branche git courante (aucun clic depuis une branche de travail). Le script (`scripts/analytics/affiliate-clicks.ts`, lecture seule) affiche les clics par emplacement, par marché, par boutique, par identifiant de suivi, les croisements emplacement × marché et emplacement × position (`surface`), et les 10 pages les plus cliquées. Il lit aussi l'entrée standard, un export JSON du tableau de bord ou du texte brut. Si l'export atteint la limite, le découper en périodes qui ne se chevauchent pas (`--since 2026-11-01T00:00:00Z --until 2026-11-04T00:00:00Z`, puis la suite) et concaténer les fichiers : une ligne de log n'a pas d'identifiant, deux périodes qui se chevauchent compteraient deux fois les mêmes clics.

Vercel Web Analytics (onglet *Analytics* → *Events* → `click_affiliate`) reçoit un événement du navigateur après validation du clic, avec 2 propriétés sur le plan Pro : `market` et `merchant` (raisons dans `VERCEL_PROPERTIES`, `lib/analytics.ts`). Le détail complet (emplacement, modèle, page, marché, boutique, réseau et identifiant de programme) est dans les logs. Les événements antérieurs conservent leurs dimensions d’origine.

## Offres Coolblue (via Awin : `/nl`, `/de`, Belgique)

Les choix et les cartes du catalogue des hubs affichent sous le bouton Amazon l'offre Coolblue du modèle exact (prix de Coolblue, avec sa date, et bouton qui nomme la boutique), tirée des flux produits Awin du compte éditeur 1255925 : `lib/merchant-offers/`, composant `components/CoolblueOffer.tsx`. La table des boutiques est `lib/merchant-offers/merchants.ts` :

| Boutique | Annonceur Awin | Flux | Pages | Visiteurs |
| --- | --- | --- | --- | --- |
| Coolblue NL (`coolblue.nl`) | 85161 | Full Feed 96636 | `/nl` | tous, sauf en Belgique |
| Coolblue DE (`coolblue.de`) | 85171 | Full Feed DE 95921 | `/de` | tous |
| Coolblue BE (`coolblue.be`) | 85165 | BE (NL) Full Feed 96638 | `/nl` | en Belgique seulement |
| Coolblue BE (`coolblue.be`) | 85165 | BE (FR) Full Feed 96637 | `/fr` | en Belgique seulement |

- **Clé** : `AWIN_DATAFEED_KEY` (Vercel, *Production* et *Preview*), une seule pour tous les programmes, secrète, jamais écrite dans le code ni les logs. Sans elle, ou si Awin ne répond pas, aucune offre et la page reste identique (un avertissement `[merchant-offers]` dans les logs).
- **Flux** : téléchargement Create-a-Feed dans la langue du flux avec nos seules colonnes (flux complet léger), sinon le lien de la liste des flux (feedList). Nombre de produits et taille dans les logs (`[merchant-offers] coolblue-nl: … products (… KB)`, avec une mention au-delà des 2 Mo du cache fetch de Next : le flux reste alors en mémoire seulement). Relus toutes les 6 heures (`next.revalidate`), les pages des hubs qui affichent des offres sont régénérées au même rythme.
- **Belgique sans page dynamique** : la page contient les offres de tous les visiteurs de sa langue ; le pays de connexion (cookie `hn_country` posé par `proxy.ts`, déjà utilisé pour la suggestion de version) est recopié avant l'affichage sur `<html data-hn-country>` par un petit script de `app/[lang]/layout.tsx`, et `app/globals.css` montre Coolblue BE (`data-offer-only="BE"`) aux seuls visiteurs en Belgique et cache Coolblue NL (`data-offer-except="BE"`) pour eux (`lib/merchant-offers/audience.ts`). Ni clignotement, ni décalage, ni cache CDN changé. Sans cookie : visiteur hors Belgique.
- **Correspondance**, du plus sûr au moins sûr : EAN connu (`officialModel` de `data/product-images.json`), puis référence fabricant (« EP3347/90 », « SO6510 », « TRVZB ») du nom de la page, sinon de `officialModel` — le nom Coolblue peut ajouter des mots mais pas être un lot, un pack ou un accessoire —, puis nom exact : marque exacte, tous les mots du modèle, aucun mot en plus sauf couleur (néerlandais, allemand, français), capacité ou référence. Deux produits possibles = aucune offre (`tests/lib/merchant-offers/match.test.ts`, `reference-match.test.ts`, `de-be.test.ts`).
- **Poids côté navigateur** : table des boutiques, flux, correspondance, textes et formats restent côté serveur (`import 'server-only'`) ; la page reçoit des offres déjà rédigées (`lib/merchant-offers/view.ts`) et le petit composant `components/CoolblueOffer.tsx` n'est chargé (`components/CoolblueOfferSlot.tsx`, `lazy`) que là où une offre existe (`tests/lib/merchant-offers/client-boundary.test.ts`).
- **Règles Coolblue** (NL, DE, BE) : Coolblue nommé avant le clic (« Bekijk bij Coolblue », « Bei Coolblue ansehen », « Voir chez Coolblue (Belgique) ») et « Home Nura n'est pas Coolblue », ni image ni texte du flux ou du site Coolblue, ni code promo, cashback, livraison ou retours gratuits mis en avant.

## Liens de communication : toujours la version du pays

Le site a dix versions (France, UK, Deutschland, España, Italia, Nederland, Polska, Sverige, US, Canada). Dans une campagne, une newsletter, un post ou un e-mail, **lien direct vers la version du pays visé**, jamais vers `https://homenura.com/` :

| Public visé | Lien à utiliser |
| --- | --- |
| Acheteurs américains, comparatif Ring / Blink | `https://homenura.com/us/vs/ring-vs-blink` |
| Lecteurs italiens, friggitrici ad aria | `https://homenura.com/it/guides/airfryers` |
| Allemagne, Black Friday | `https://homenura.com/de/black-friday` |
| Canada, aspirateurs (floor care) | `https://homenura.com/ca/guides/floor-care` |
| France, page d'accueil | `https://homenura.com/fr` |

Pourquoi : un lien direct ouvre exactement la page demandée, sans redirection (les liens vers `/{pays}/…` ne redirigent jamais, quel que soit le pays de l'IP ou le choix mémorisé). `https://homenura.com/` est la page d'entrée internationale (choix du pays, x-default des pages d'accueil) : elle ajoute une étape et le visiteur doit choisir. Si un visiteur venu d'un autre pays lit le lien, un bandeau discret lui propose sa version, sans le déplacer.

- Le partage (OpenGraph, `og:url`) et l'URL canonique de chaque page sont toujours l'URL localisée (`lib/seo.ts`, `buildPageMetadata`).
- Ne jamais ajouter `?switched=…` à un lien : ce paramètre sert seulement à l'annonce affichée après un changement de pays et disparaît de la barre d'adresse.
- Les liens Amazon suivent la version affichée (`lib/amazon.ts`) : un lien `/it/…` envoie vers amazon.it avec l'identifiant de suivi italien, un lien `/us/…` vers amazon.fr avec l'identifiant US.

**Lire la page d'entrée et le bandeau dans Vercel Web Analytics** (onglet *Analytics* → *Events*) :

| Événement | Propriétés | Lecture |
| --- | --- | --- |
| `entry_view` | `basis` (`country` / `browser` / `none`), `proposed` (version proposée en premier, `none` sans pays) | vues de la page d'entrée (`/`) |
| `entry_choose` | `locale` (version choisie), `proposed` (`true` si c'était une version proposée) | taux de passage = `entry_choose` ÷ `entry_view` ; part des choix « proposés » = `proposed = true` ÷ `entry_choose` |
| `locale_suggestion` | `action` (`show` / `accept` / `dismiss`), `locale` (version suggérée ; acceptée pour `accept`) | taux d'acceptation = `accept` ÷ `show`, refus = `dismiss` ÷ `show` |

Les visiteurs qui ont déjà choisi un pays ne voient plus `/` (redirection 302 vers leur version, cookie `hn_market`) : la page vue `/` dans *Pages* et `entry_view` ne comptent que les nouveaux visiteurs.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
