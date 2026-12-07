# Qualité des clics affiliés

## État relevé le 7 décembre 2026

Le pare-feu de home-nura est activé. Il comporte zéro règle personnalisée. La protection gérée des bots défie les requêtes classées non conformes. Le groupe Vercel ai_crawlers est actif en refus et le groupe ai_assistants est inactif. La catégorie Vercel ai_crawler inclut au moins un indexeur de recherche utilisé pour générer des réponses, Meta Web Indexer. OAI-SearchBot et PerplexityBot sont classés ai_assistant. Le contrôle des véritables accès doit se faire dans les logs Vercel sur leurs signatures vérifiées, avec le code de réponse. [Répertoire Vercel des bots vérifiés](https://vercel.com/docs/bot-management)

Le rapport transmis fait apparaître des volumes atypiques. Les 418 clics en provenance de Singapour et les 1 041 visiteurs en Chine ne suffisent pas à déterminer un taux de robot. Le dénominateur pertinent sera l’ensemble des tentatives de POST mesurables, avec une catégorie séparée pour les verdicts manquants.

## Changement à préparer après Noël

1. Mettre BotID Basic en observation sur POST /api/click. Suivre la documentation du client et vérifier l’envoi de la preuve avec une requête keepalive. Le statut indéterminé doit rester visible dans les mesures de la recette. [Vercel BotID](https://vercel.com/docs/botid)
2. Contrôler que les clics souris, clavier et tactiles déclenchent au plus un événement, et que la navigation vers l’URL Amazon publique est immédiate. Exclure les événements synthétiques évidents et les requêtes classées bot du décompte click_affiliate. Éviter les essais qui ouvrent des liens Amazon tagués.
3. Vérifier les logs de recherche et le fichier robots.txt avant de modifier le groupe géré. Quand un indexeur de recherche voulu se trouve dans le groupe refusé, passer ce groupe en observation ou appliquer une exception avec une identité vérifiée. Suivre séparément les décisions sur les robots d’entraînement. Les pages éditoriales et la mesure des clics ont des besoins distincts.
4. Suivre pendant au moins une journée les signaux classés, les indéterminés et les échecs de mesure. Vérifier les pages indexables aux trois principaux moteurs avant de considérer le filtre prêt. Un visiteur ou un script qui ouvre le lien chez Amazon hors de Home Nura est en dehors de ce contrôle.
