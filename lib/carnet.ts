import {brandOfferFor} from './merchant-offers/brand-offers'
import {freshEcovacsPrice, type EcovacsPrice} from './merchant-offers/ecovacs-price'
const windows = 'Robots lave-vitres'
const windowGuide = '/fr/blog/robot-lave-vitre-comparatif'
const cleaners = 'Robots aspirateurs'
const floorGuide = '/fr/blog/comparatif-robot-aspirateur-laveur'
export const stories = [
 {day:'2027-01-01',slug:'winbot-w1-pro-petits-carreaux',model:'Ecovacs Winbot W1 Pro',mid:'131716',group:windows,guide:windowGuide,
 title:'Winbot W1 Pro, combien de carreaux pourra-t-il vraiment laver ?',
 intro:'Compter les fenêtres surestime souvent la surface accessible au robot. Une porte-fenêtre à petits bois peut représenter huit carreaux à manipuler séparément. Le W1 Pro exige au moins 30 × 40 cm de verre libre par élément.',
 question:'Les croisillons coupent-ils la surface ?',
 method:'Regardez si les baguettes sont prises entre les deux vitres ou si elles forment un relief sur la face à laver. Mesurez ensuite chaque zone plane entre joints. Pour six carreaux de 28 × 45 cm et deux de 50 × 80 cm, seuls les deux grands passent ce premier filtre. Vérifiez ensuite les autres conditions de la notice, notamment la forme et les bords.',
 limit:'Si la plupart des carreaux demandent toujours une intervention manuelle, estimez les minutes économisées sur les deux grands avant d’acheter. Le W1 Pro fonctionne sur secteur. Sa batterie de secours ne permet pas de planifier un lavage autonome.'},
 {day:'2027-01-02',slug:'e220-camera-deux-portes',model:'Eufy Indoor Cam E220',mid:'103269',group:'Caméra intérieure',guide:'/fr/blog/camera-interieure-sans-abonnement',
 title:'Une eufy E220 peut-elle couvrir deux portes dans le séjour ?',
 intro:'Une caméra qui pivote à 360 degrés peut regarder dans plusieurs directions. Au moment où elle filme une porte, l’autre peut se trouver hors champ. Le placement compte donc autant que la rotation.',
 question:'Quel angle essayer avant l’achat ?',
 method:'Dessinez le séjour vu du dessus. Placez la caméra à trois endroits possibles et tracez vers chaque porte une ligne qui évite l’armoire, le canapé et les montants. Observez la pièce depuis ces points, à la hauteur de l’objectif. Un smartphone aide à repérer les obstacles sans reproduire exactement l’angle de la E220. Vérifiez aussi que le cadrage peut exclure les espaces que vous souhaitez garder hors image.',
 limit:'Si vous devez voir les deux accès au même instant et qu’un mur les sépare, le suivi motorisé ne résout pas la contrainte. Comparez alors deux positions fixes ou recentrez la couverture sur l’accès prioritaire.'},
 {day:'2027-01-03',slug:'x8-pro-omni-tapis-couloir',model:'Ecovacs Deebot X8 Pro Omni',mid:'131716',group:cleaners,guide:floorGuide,
 title:'Deebot X8 Pro Omni et tapis de couloir, quel trajet vérifier ?',
 intro:'Un tapis placé entre la station et la cuisine change toute la décision. Même si vous voulez laver seulement le carrelage, le robot peut devoir retraverser le textile avec son rouleau humide.',
 question:'Le détour est-il praticable ?',
 method:'Sur un plan du logement, tracez le trajet aller et le retour. Entourez les bords relevés et les franges. Le relevage du rouleau annoncé à 10 mm sur le X8 Pro Omni ne garantit pas la garde au sol sur chaque tapis. Vérifiez dans la notice les possibilités d’exclusion et les modes d’aspiration seule. Cherchez ensuite un trajet entièrement dégagé vers la base.',
 limit:'Si l’exclusion du couloir coupe l’accès à plusieurs pièces, commencez par étudier une autre place pour la station. Un meilleur emplacement peut être plus utile qu’un modèle plus coûteux.'},
 {day:'2027-01-04',slug:'winbot-w2-omni-temps-par-baie',model:'Ecovacs Winbot W2 Omni',mid:'131716',group:windows,guide:windowGuide,
 title:'Winbot W2 Omni, que valent 110 minutes pour trois baies vitrées ?',
 intro:'Ecovacs annonce jusqu’à 110 minutes sur une charge de la station du W2 Omni. Pour comparer ce chiffre avec votre usage, commencez par compter les faces à traiter et les déplacements entre les vitrages.',
 question:'Quel budget de temps par face ?',
 method:'Avec trois baies de deux panneaux et deux faces accessibles par panneau, le total atteint douze faces. Diviser 110 par douze donne un plafond théorique proche de neuf minutes par face. Ce calcul ne prédit aucune vitesse de nettoyage. Il indique le rythme maximal moyen à respecter pour une seule charge, sans marge. Ajoutez à votre planning les manipulations et le changement de patins.',
 limit:'Si vous pouvez répartir les baies sur deux jours ou travailler près d’une prise, chiffrez d’abord l’intérêt de la station autonome. Une grande autonomie ne dispense jamais des conditions d’utilisation prévues par le fabricant.'},
 {day:'2027-01-05',slug:'e340-colis-seuil-porte',model:'Eufy Video Doorbell E340',mid:'103269',group:'Sonnette vidéo',guide:'/fr/blog/sonnette-video-sans-abonnement',
 title:'eufy E340, le colis sera-t-il visible derrière le seuil ?',
 intro:'Une sonnette à deux objectifs peut montrer le visiteur et la zone de dépôt. Un renfoncement de porte, un muret ou un pot de fleurs suffit cependant à masquer le bas d’un paquet.',
 question:'Où le livreur pose-t-il réellement les colis ?',
 method:'Placez une boîte vide aux deux endroits où vous trouvez habituellement vos livraisons. Depuis le futur emplacement de la sonnette, observez si une marche coupe la vue vers le bas. Recommencez porte ouverte et porte fermée. Comparez cette géométrie au schéma d’installation du fabricant. L’objectif inférieur ne voit pas à travers le montant qui cache une boîte.',
 limit:'Si le seul emplacement envisageable donne une vue trop large sur l’extérieur ou masque le seuil, cherchez d’abord un angle mieux délimité. Un espace de dépôt clairement indiqué peut suffire à résoudre votre problème.'},
 {day:'2027-01-06',slug:'eufy-x10-pro-omni-frais-annuels',model:'eufy X10 Pro Omni',mid:'103269',group:cleaners,guide:floorGuide,
 title:'X10 Pro Omni, comment chiffrer un an de consommables ?',
 intro:'Le prix du carton de départ ne suffit pas pour comparer deux stations. Un lot annoncé avec plusieurs accessoires peut contenir des pièces que vous remplacerez à des rythmes très différents.',
 question:'Combien de lots entiers faut-il commander ?',
 method:'Relevez d’abord la référence complète du robot et le contenu du coffret. Pour chaque famille de pièces, retirez les unités déjà fournies du besoin estimé, puis arrondissez le nombre de lots au supérieur. Exemple fictif, si vous prévoyez sept sacs et en recevez deux, il en manque cinq. Avec des boîtes de trois, vous devrez budgéter deux boîtes. Gardez le sac restant pour l’année suivante.',
 limit:'Écartez les kits qui annoncent seulement « compatible Omni » sans citer le X10 Pro Omni. Si vous ne trouvez aucune fréquence indicative dans la documentation, comparez deux scénarios de consommation au lieu de présenter un montant annuel certain.'},
 {day:'2027-01-07',slug:'winbot-mini-placard-appartement',model:'Ecovacs Winbot Mini',mid:'131716',group:windows,guide:windowGuide,
 title:'Winbot Mini en appartement, quelle place prévoir dans le placard ?',
 intro:'Un appareil compact devient vite encombrant lorsque les patins, le câble et les accessoires restent répartis dans trois tiroirs. Avant de choisir le Mini, faites l’inventaire du rangement complet.',
 question:'Qu’est-ce qui devra rester accessible ?',
 method:'Prenez les dimensions du robot sur sa fiche et reproduisez son empreinte sur une feuille. Ajoutez la place nécessaire aux accessoires de fixation et au câble, sans les comprimer. Réservez séparément un espace pour le séchage des textiles. Essayez ensuite de sortir le gabarit avec les produits d’entretien déjà présents dans le placard. Ce geste prédit mieux la fréquence d’utilisation que la seule largeur du robot.',
 limit:'Si votre priorité est le lavage de petites vitres, confirmez séparément les dimensions minimales de verre indiquées pour le Mini. Le format du boîtier ne permet pas de déduire la zone nécessaire à ses déplacements.'}
]
export type Story = typeof stories[number]
export type Prices = Record<string,Record<string,EcovacsPrice>>
export function match(story:Story,prices:Prices,now:number) {
 if(!stories.includes(story))return null
 const offer=brandOfferFor(story.model,'fr','/fr/carnet/'+story.slug)
 if(!offer || offer.advertiserId!==story.mid || offer.secondaryOnly || offer.feedOnly)return null
 const fresh=freshEcovacsPrice(prices[story.mid]?.[new URL(offer.destination).pathname],now)
 return fresh && fresh.amount<100000 ? {url:offer.url,price:fresh.amount,at:Date.parse(fresh.checkedAt)} : null
}
