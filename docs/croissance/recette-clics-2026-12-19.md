# Recette des clics marchands et maillage ciblé — 19 décembre 2026, soir

## Rendu des versions de la semaine du 5 au 12 décembre

Les arbres Git 253ad30 (9/12, avant BotID) et 30ee16a (11/12) ont été reconstitués localement. Nous avons comparé au commit publié f47279d sous Chrome, fenêtres 390 × 844 et 1440 × 900. Le pays est fourni au serveur dans chaque cas. Aucun appel à un marchand ou à son lien tagué. Les archives utilisent les dépendances disponibles localement et n'ont pas accès aux secrets ou au cache historique de l'API Amazon. Ces mesures décrivent le rendu reconstitué, non une capture réelle de chaque visite de la semaine.

Bas du premier bouton, en pixels, pour le lectorat de l'édition :

| Guide | 9/12 mobile | 11/12 mobile | 19/12 mobile | 9/12 bureau | 11/12 bureau | 19/12 bureau |
|---|---:|---:|---:|---:|---:|---:|
| Météo IT (IT) | 637 | 637 | 598 | 595 | 595 | 576 |
| Robot cuiseur EN (GB) | 683 | 683 | 673 | 655 | 655 | 576 |
| Sèche-linge EN (GB) | 1405 | 637 | 635 | 1288 | 595 | 576 |

Sur les 20 combinaisons (météo IT pour IT/FR, deux articles EN pour GB/FR/US/CA, deux tailles), tous les ensembles de boutons visibles, leurs libellés, emplacements et destinations sont identiques au 11 décembre. Le verdict mobile reste dans les 844 px dans toutes les combinaisons actuelles, y compris FR, US et CA.

- Météo IT : 20 liens dans le rendu local, Ecowitt HP2551 en premier, « Vedi su Amazon », amazon.it avec homenurait-21.
- Robot cuiseur EN : 17 liens pour GB et FR, Moulinex i-Companion Touch XL en premier, « Check price on Amazon ». Pour US/CA, six liens vers la sélection régionale et Thermomix TM7 en premier.
- Sèche-linge EN : 20 liens, Bosch WRB247C40 en premier pour GB/FR, Bosch WQB245B0UC en premier pour US/CA, libellé régional « View on Amazon » en Amérique du Nord.
- GB utilise amazon.co.uk avec homenurauk-21. FR utilise amazon.fr avec homenuraen05-21. Les lecteurs US et CA utilisent les recherches exactes amazon.fr Global Earning avec homenuraus-21 et homenuraca-21. Aucun identifiant local -20 supposé.

Les prix historiques ne sont pas reconstituables à partir des sources, car les offres Amazon sont dynamiques. La lecture publique du 19/12 (lecteur ES) donne 23 liens Amazon dont deux prix datés sur la météo IT (249,99 € et 149,99 €, relevés 17:37 UTC), 20 liens sur le robot cuiseur EN et 22 sur le sèche-linge EN, sans prix daté sur ces deux derniers. Aucun écart prouvé de l'ancien placement, marchand ou libellé à rétablir. On conserve les corrections du 18 décembre et les URLs.

## Mesure et BotID

Fenêtre 17/12 17:40 UTC au 19/12 17:40 UTC, Vercel production, requêtes de six heures sans chevauchement. 15 verdicts BotID humains, 0 bot, 0 inconnu. Le dénominateur comprend les requêtes classifiées, sans opt-outs ou requêtes perdues avant réception. Ce relevé ne prouve donc pas à lui seul l'absence de perte avant la classification.

La recette navigateur locale fait six clics synthétiques à deux tailles, sur les véritables boutons Amazon ouvrant un nouvel onglet. Playwright intercepte intégralement la navigation externe et fournit une destination neutre sans contacter Amazon/Awin. Six POST au serveur local, six réponses 204 qualifiées, un seul POST par bouton, placement, boutique et tag vérifiés. Aucun événement de production. Le test existant du bouton Arlo dans le même onglet vérifie que le beacon précède la navigation neutre. Un essai exploratoire où l'on a forcé devant le navigateur les liens Amazon à ouvrir dans le même onglet a perdu des POST. Ce n'est pas le comportement publié de ces trois pages, donc aucun changement de cible n'est apporté. Les tests de route BotID couvrent les humains acceptés, bots exclus, échecs de vérification classés inconnus mais acceptés et signaux de confidentialité. Le contrat de qualification et attribution de Vercel est testé en unité. Une recette locale n'exerce pas le service BotID hébergé lui-même.

## Maillage vers les trois URL non indexées

Trafic Vercel du 5/12 08:00 au 19/12 08:00 UTC, pages proches effectivement visitées :

| Page source | Visiteurs | Destination | Amélioration |
|---|---:|---|---|
| /fr/blog/radiateur-electrique-connecte-guide | 4 | /fr/guides/couverture-chauffante | lien contextuel dans l'introduction |
| /es/confort-air/chauffages-appoint | 4 | /es/guides/brasero-electrico | lien contextuel après le verdict, en complément de la liste de guides |
| /en/blog/lave-linge-connecte-guide | 8 | /en/blog/waermepumpentrockner-vergleich | déplacement du lien vers le début du guide et contexte capacité/coût |
| /en/blog/centrale-vapeur-comparatif | 8 | /en/blog/waermepumpentrockner-vergleich | déplacement vers les lectures complémentaires près du tableau |

Les quatre liens directs sont contrôlés au rendu, les dates réelles de modification sont mises à jour. Aucun titre ou réglage de robots modifié et aucune demande d'indexation soumise. L'empreinte de contenu FR change uniquement pour le lien et sa phrase, les offres commerciales de la fixture historique restent identiques.
