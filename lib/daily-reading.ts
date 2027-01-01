// Reviewed, locale-specific destinations. No network calls or price claims.
export const features = [
  {slug:'test-ninja-foodi-flexdrawer', title:'Un plat familial dans le Ninja FlexDrawer ?', body:'Mesurez votre plat avec les poignées. Comparez ensuite sa largeur au fond de la cuve sans séparateur. Ce contrôle évite de choisir une grande capacité qui ne convient pas à votre recette.', action:'Voir le guide FlexDrawer'},
  {slug:'test-ninja-foodi-max-dual-zone', title:'Deux paniers, combien de portions ?', body:'Répartissez votre dîner habituel sur deux feuilles de papier aux dimensions des paniers. Si les morceaux se chevauchent déjà, prévoyez une seconde cuisson dans votre comparaison.', action:'Découvrir le Ninja Dual Zone'},
  {slug:'ninja-vs-philips-quel-choisir', title:'Ninja ou Philips dans une petite cuisine ?', body:'Mesurez la profondeur disponible sur le plan de travail, puis vérifiez que le tiroir peut sortir entièrement. Pensez aussi aux dégagements indiqués dans la notice du modèle.', action:'Comparer Ninja et Philips'},
  {slug:'airfryer-economies-energie', title:'Quel appareil consomme le moins pour votre dîner ?', body:'Utilisez le même menu pour comparer le four et la friteuse à air. Comptez le préchauffage, puis toutes les fournées nécessaires pour servir le même nombre de personnes.', action:'Comparer le coût par repas'},
  {slug:'test-philips-airfryer-3000-xl', title:'Philips 3000 XL et rangement sous un placard', body:'Avant de choisir une place, faites le geste de retirer puis de poser le panier. Si la seule surface libre est derrière vous, prévoyez un autre emplacement pour la cuisson.', action:'Consulter le guide Philips'},
  {slug:'airfryer-simple-vs-double-panier', title:'Deux cuissons qui terminent ensemble', body:'Notez trois repas de la semaine. Pour chacun, regardez si les deux préparations demandent des températures différentes. Si cela arrive rarement, un panier unique plus large peut être plus utile.', action:'Comparer les configurations'},
  {slug:'meilleur-airfryer-petit-budget', title:'Le petit prix résiste-t-il à une pièce usée ?', body:'Cherchez le panier de remplacement avec le numéro complet du modèle. Ajoutez son prix et les frais de livraison au prix de l’appareil pour comparer deux achats sur la durée.', action:'Examiner les modèles abordables'},
] as const
const dayInParis = new Intl.DateTimeFormat('sv-SE',{timeZone:'Europe/Paris', year:'numeric', month:'2-digit', day:'2-digit'})
export function position(now=Date.now()){
  const days = Date.parse(dayInParis.format(now)+'T00:00:00Z') / 86400000
  return ((days % features.length) + features.length) % features.length
}
