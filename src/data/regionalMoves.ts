import { localizeNavLink } from './i18n';
import type { LocalMoveCopy, MoveContext } from './localMovePages';

function homeGuides(en: boolean) {
  const lang = en ? 'en' : 'fr';
  return {
    flatGuide: localizeNavLink('/demenagement-appartement-carcassonne/', 'Préparer un déménagement en appartement', 'Plan a flat move', lang),
    houseGuide: localizeNavLink('/demenagement-maison-carcassonne/', 'Préparer un déménagement de maison', 'Plan a house move', lang),
  };
}

function castres({ en }: MoveContext): LocalMoveCopy {
  return {
    ...homeGuides(en),
    postcode: '81100',
    title: en ? 'Removals in Castres | Flats and houses in the Tarn' : 'Déménagement à Castres (81100) | Appartement et maison',
    description: en
      ? 'Moving to a riverside flat in Castres or leaving a house in the Tarn for Carcassonne? Tell us about access at both homes for a written quote in English.'
      : 'Déménagement à Castres ou entre Castres et Carcassonne : appartement près de l’Agout, maison avec garage. Demandez un devis adapté aux deux adresses.',
    intro: en
      ? 'Moving into a flat overlooking the Agout? The entrance may be on a different street. Our team travels from Carcassonne and plans the route around the actual loading points at both homes.'
      : 'Vous emménagez dans un appartement avec vue sur l’Agout ? L’entrée peut se trouver dans une autre rue. Notre équipe part de Carcassonne et prépare le trajet selon les accès réels aux deux logements.',
    flatTitle: en ? 'Getting furniture into a riverside flat' : 'Un appartement au bord de l’Agout',
    flatText: en
      ? 'Tell us which floor you’re on and whether the lift starts at street level. A few steps before the lift can make a difference when bringing in a piano.'
      : 'Précisez l’étage et si l’ascenseur est accessible de plain-pied. Pour un piano, quelques marches entre la rue et la cabine peuvent changer la façon de le monter.',
    houseTitle: en ? 'A house with two entrances' : 'Une maison avec deux entrées',
    houseText: en
      ? 'If the garage opens onto another street, list the items kept there separately. We can check whether loading through the garage avoids carrying furniture through the house.'
      : 'Si le garage donne sur une autre rue, listez son contenu à part. Nous verrons si cet accès permet de sortir les meubles sans traverser la maison.',
    parking: en
      ? 'In central Castres, give us the street and building number on the entrance side. If the van has to stop around the corner, estimate the walk from there to the door.'
      : 'Dans le centre de Castres, donnez la rue et le numéro côté entrée. Si le camion doit rester au coin de la rue, estimez la distance à pied jusqu’à la porte.',
    permit: en
      ? 'Need to set aside space on the street? Check with Castres town hall before choosing a loading time.'
      : 'Vous avez besoin de réserver une place dans la rue ? Vérifiez la démarche auprès de la mairie de Castres avant de fixer le créneau.',
    permitUrl: 'https://www.ville-castres.fr/domaine-public/',
    permitLabel: en ? 'Castres town hall: use of public space (in French)' : 'Mairie de Castres : occupation du domaine public',
    budgetTitle: en ? 'What affects the cost of a move in Castres?' : 'Qu’est-ce qui change le prix à Castres ?',
    budgetText: en
      ? 'A longer walk from the van adds up with every trip. A rough box count and the length of the walk help us estimate loading time.'
      : 'Quand le camion est loin de la porte, chaque aller-retour prend plus de temps. La longueur du parcours et le nombre approximatif de cartons nous aident à estimer la durée du chargement.',
    faq: en ? [
      { q: 'What if my flat in Castres is above a shop?', a: 'Tell us whether the flat has a separate entrance and when it is open. If the stairs turn just inside the door, a photo of that corner helps us check whether a sofa will fit.' },
      { q: 'Can I collect the keys in Castres after loading in Carcassonne?', a: 'Give us the handover time and tell us who can open the property. We’ll check the drive and unloading schedule before confirming the date.' },
    ] : [
      { q: 'Mon appartement à Castres est au-dessus d’un commerce. Que préciser ?', a: 'Indiquez si l’entrée est indépendante et à quelles heures elle est accessible. Si l’escalier tourne juste après la porte, une photo du virage aide à vérifier le passage du canapé.' },
      { q: 'Puis-je récupérer les clés à Castres après le chargement à Carcassonne ?', a: 'Précisez l’heure de remise des clés et qui pourra ouvrir le logement. Nous vérifierons le temps de route et le créneau de déchargement avant de confirmer la date.' },
    ],
  };
}

function mazamet({ en }: MoveContext): LocalMoveCopy {
  return {
    ...homeGuides(en),
    postcode: '81200',
    title: en ? 'Mazamet removals | Moving house or flat in the Tarn' : 'Déménagement à Mazamet (81200) | Centre et Hautpoul',
    description: en
      ? 'Moving in Mazamet or near Hautpoul? We check gradients, steps and the route from the van to your door before quoting for a house or flat move.'
      : 'Déménagement à Mazamet, du centre aux hauteurs d’Hautpoul. Décrivez la pente, les marches et le passage des meubles pour un devis personnalisé.',
    intro: en
      ? 'A flat in central Mazamet and a hillside house near Hautpoul need different plans. Our team sets out from Carcassonne and checks the driving route and the last stretch to your door separately.'
      : 'Un appartement au centre de Mazamet et une maison sur les hauteurs d’Hautpoul ne se préparent pas de la même façon. Au départ de Carcassonne, nous étudions le trajet routier puis les derniers mètres jusqu’à votre porte.',
    flatTitle: en ? 'A flat with a half-landing' : 'Un appartement avec un demi-palier',
    flatText: en
      ? 'Does the lift stop between floors? Count the remaining steps and measure the space opposite the lift doors. This is often where a tall fridge needs to turn.'
      : 'L’ascenseur s’arrête entre deux étages ? Comptez les marches qui restent et mesurez le recul devant la cabine. C’est souvent là qu’il faut faire pivoter un grand réfrigérateur.',
    houseTitle: en ? 'A hillside home near Hautpoul' : 'Une maison à flanc de colline près d’Hautpoul',
    houseText: en
      ? 'Show us where the path starts and ends. A garden gate higher up the slope might lead straight to the living room and avoid the stairs from the garage.'
      : 'Montrez-nous le début et la fin du chemin. Un portillon en haut du jardin peut donner directement sur le séjour et éviter l’escalier du garage.',
    parking: en
      ? 'On a hillside road, identify the nearest level stopping point and tell us whether there’s room to turn. A photo looking back towards the road helps us assess the approach.'
      : 'Sur une route en pente, repérez l’endroit plat le plus proche et précisez s’il est possible de faire demi-tour. Une photo prise depuis le portail vers la route nous aide à évaluer l’approche.',
    permit: en
      ? 'If you need space on a public road, give Mazamet town hall the street name and proposed date to check what to arrange.'
      : 'Si le camion a besoin d’un emplacement réservé sur la voie publique, communiquez la rue et la date envisagée à la mairie de Mazamet pour connaître les démarches.',
    permitUrl: 'https://www.ville-mazamet.com/carte-interactive/mairie-de-mazamet/',
    permitLabel: en ? 'Contact Mazamet town hall (in French)' : 'Coordonnées de la mairie de Mazamet',
    budgetTitle: en ? 'How does a slope affect the quote?' : 'Quel effet a la pente sur le devis ?',
    budgetText: en
      ? 'A level path and a stepped path of the same length can call for different equipment. Tell us which heavy items need to go all the way up or down.'
      : 'À longueur égale, une allée plate et un chemin en escalier peuvent demander du matériel différent. Signalez les objets lourds à monter ou à descendre sur tout le parcours.',
    faq: en ? [
      { q: 'What if a van can’t reach my door in Hautpoul?', a: 'Send the nearest possible stopping point, the walking route and a photo of the narrowest passage. We’ll check what can be carried from there before accepting the move.' },
      { q: 'Can I request just a piano move from Mazamet to Carcassonne?', a: 'Yes. Tell us the type of piano, its dimensions, where it stands now and where it needs to go. Include any steps outside both buildings.' },
    ] : [
      { q: 'Et si le camion ne peut pas arriver devant ma porte à Hautpoul ?', a: 'Indiquez où le camion peut s’arrêter et décrivez le chemin à pied. Une photo du passage le plus étroit nous aidera à vérifier quels meubles peuvent passer avant de confirmer.' },
      { q: 'Puis-je faire transporter seulement un piano de Mazamet à Carcassonne ?', a: 'Oui. Précisez le type de piano, ses dimensions, sa pièce de départ et son emplacement à l’arrivée. Comptez aussi les marches extérieures des deux logements.' },
    ],
  };
}

function revel({ en }: MoveContext): LocalMoveCopy {
  return {
    ...homeGuides(en),
    postcode: '31250',
    title: en ? 'Revel removals | House and flat moves in Haute-Garonne' : 'Déménagement à Revel (31250) | Maison et appartement',
    description: en
      ? 'Moving near the market hall in Revel, Haute-Garonne? Plan loading around the Saturday market or request a quote for a house move to or from Carcassonne.'
      : 'Vous déménagez à Revel près de la halle ou dans une maison avec atelier ? Préparez le chargement autour du marché et demandez un devis sur mesure.',
    intro: en
      ? 'Getting the keys to a flat near the market hall in Revel on a Saturday? Let us know the time. Our team plans the route from Carcassonne around access to your street and the handover.'
      : 'Vous récupérez les clés d’un appartement près de la halle de Revel un samedi ? Précisez l’heure. Notre équipe organise le trajet depuis Carcassonne en fonction de l’accès à votre rue et de la remise des clés.',
    flatTitle: en ? 'A flat overlooking the market square' : 'Un appartement sur la place de la halle',
    flatText: en
      ? 'If your front door is under the arcades, tell us how far it is from the kerb and whether any steps lead to the stairwell. Is there another entrance on a side street?'
      : 'Si la porte se trouve sous les arcades, précisez la distance depuis la chaussée et les marches avant la cage d’escalier. Existe-t-il une autre entrée dans une rue voisine ?',
    houseTitle: en ? 'Moving a house and workshop' : 'Une maison avec un atelier',
    houseText: en
      ? 'List any workbenches, shelving and tool cabinets that are coming with you. For a solid wooden bench, tell us its length and whether the legs come off.'
      : 'Distinguez les établis, rayonnages et armoires à outils qui vous suivent de ceux qui restent. Pour un établi en bois massif, précisez sa longueur et si les pieds se démontent.',
    parking: en
      ? 'The Saturday morning market takes place around the hall. Check access to your street before relying on a loading point in the square.'
      : 'Le marché du samedi matin se tient autour de la halle. Vérifiez l’accès à votre rue avant de prévoir un chargement sur la place.',
    parkingUrl: 'https://www.mairie-revel.fr/affichage-legal/reglementation-de-la-circulation-et-le-stationnement-en-centre-ville-samedis-et-jours-de-marche/',
    permit: en
      ? 'A short-stay bay may not allow enough time to load a flat. If you need longer, ask Revel town hall about reserving space for the van.'
      : 'Une place « arrêt minute » risque de ne pas suffire pour charger un appartement. Demandez à la mairie de Revel comment réserver un emplacement pour la durée nécessaire.',
    permitUrl: 'https://www.mairie-revel.fr/ma-ville/me-deplacer/stationnements/',
    permitLabel: en ? 'Revel town hall: parking options (in French)' : 'Consulter les possibilités de stationnement à Revel',
    budgetTitle: en ? 'What if the van has to park further away?' : 'Et si le camion doit rester à distance ?',
    budgetText: en
      ? 'If the market means carrying boxes from a side street, we can compare that option with loading closer to the door at a different time.'
      : 'Si le marché oblige à porter les cartons depuis une rue voisine, nous pouvons comparer cette solution avec un autre créneau où le camion se rapprocherait de la porte.',
    faq: en ? [
      { q: 'Can I still move on market day in Revel?', a: 'It depends on the street and the time. Tell us when you have to leave your old home. We’ll check whether a different loading point or a later start could work.' },
      { q: 'Can you collect a sideboard in Revel as part of my move to Carcassonne?', a: 'Include the collection address, opening hours and dimensions of the sideboard. We can then check whether the extra stop fits the route and whether the piece will fit through your new doorway.' },
    ] : [
      { q: 'Puis-je déménager à Revel le jour du marché ?', a: 'Cela dépend de la rue et de l’heure. Indiquez à quel moment vous devez libérer votre ancien logement. Nous étudierons un autre point de chargement ou un départ plus tardif.' },
      { q: 'Peut-on récupérer un buffet à Revel en déménageant vers Carcassonne ?', a: 'Ajoutez l’adresse de retrait, les horaires et les dimensions du buffet. Nous pourrons vérifier si cet arrêt s’intègre au trajet et si le meuble passe par la porte du nouveau logement.' },
    ],
  };
}

function labruguiere({ en }: MoveContext): LocalMoveCopy {
  return {
    ...homeGuides(en),
    postcode: '81290',
    title: en ? 'Removals in Labruguière | Flat and house moves' : 'Déménagement à Labruguière (81290) | Devis sur mesure',
    description: en
      ? 'Moving in the historic centre of Labruguière or from a house near Castres? Plan access for bulky furniture and get a quote from our Carcassonne team.'
      : 'Déménagement à Labruguière : vérifiez le passage des meubles dans le centre ancien ou préparez le départ d’une maison avec dépendances. Devis personnalisé.',
    intro: en
      ? 'Moving a wardrobe out of a townhouse in the old centre of Labruguière? Our Carcassonne team checks the approach to your street and the route through the house before planning the move.'
      : 'Une armoire à sortir d’une maison de ville dans le centre ancien de Labruguière ? Notre équipe basée à Carcassonne étudie l’itinéraire jusqu’à votre rue et le passage dans le logement avant d’organiser le déménagement.',
    flatTitle: en ? 'A flat in the old town' : 'Un appartement dans la ville ronde',
    flatText: en
      ? 'Near Rue des Lombards, check the tightest turn between the front door and the stairs. For a long sofa, the space opposite the doorway matters as much as the width of the door.'
      : 'Près de la rue des Lombards, repérez le virage le plus serré entre le porche et l’escalier. Pour un canapé long, le recul en face de la porte compte autant que sa largeur.',
    houseTitle: en ? 'Furniture spread over several floors' : 'Des meubles répartis sur plusieurs niveaux',
    houseText: en
      ? 'List large pieces by floor, including anything in the attic or a separate store room. Tell us which pieces were originally assembled in the room.'
      : 'Listez les grands meubles par étage, sans oublier le grenier ou la remise. Précisez lesquels ont été montés directement dans la pièce.',
    parking: en
      ? 'In the historic centre, tell us which side of the block gives access to the entrance. A covered passage may be wide enough for a trolley but too low for the van.'
      : 'Dans le centre ancien, indiquez de quel côté du bâtiment se trouve l’entrée. Un porche peut laisser passer un chariot sans être assez haut pour le camion.',
    permit: en
      ? 'If loading would take up part of the street, contact Labruguière town hall with the address and the time you expect to need.'
      : 'Si le chargement doit occuper une partie de la rue, précisez l’adresse et la durée envisagée à la mairie de Labruguière pour connaître les modalités.',
    permitUrl: 'https://www.labruguiere.com/contact/',
    permitLabel: en ? 'Contact Labruguière town hall (in French)' : 'Contacter la mairie de Labruguière',
    budgetTitle: en ? 'Will a wardrobe need taking apart?' : 'Faut-il prévoir le démontage d’une armoire ?',
    budgetText: en
      ? 'Send its height, width and depth along with a photo of the landing. If it needs taking apart, let us know whether you’d also like it reassembled at the new address.'
      : 'Indiquez sa hauteur, sa largeur et sa profondeur avec une photo du palier. Si le démontage s’impose, précisez si vous souhaitez aussi le remontage à l’arrivée.',
    faq: en ? [
      { q: 'I’m moving within Labruguière. Do you need details of both staircases?', a: 'Yes. A bookcase that comes down a straight flight may not turn on the new landing. A photo of each turn and the width between the wall and handrail help us check.' },
      { q: 'Can you collect furniture from a second address in Castres?', a: 'List the pieces to collect in Castres separately from those in Labruguière. Give us any time constraints at each stop so we can work out the loading order.' },
    ] : [
      { q: 'Je reste à Labruguière. Faut-il décrire les deux escaliers ?', a: 'Oui. Une bibliothèque qui descend un escalier droit peut bloquer sur le palier d’arrivée. Une photo des virages et la largeur libre entre le mur et la rampe nous aident à vérifier.' },
      { q: 'Peut-on ajouter un retrait de meubles à Castres ?', a: 'Distinguez les meubles à prendre à Castres de ceux à charger à Labruguière. Indiquez les contraintes horaires de chaque adresse pour que nous puissions organiser l’ordre de chargement.' },
    ],
  };
}

function aussillon({ en }: MoveContext): LocalMoveCopy {
  return {
    ...homeGuides(en),
    postcode: '81200',
    title: en ? 'Aussillon removals | Moving from a flat or village house' : 'Déménagement à Aussillon (81200) | Village et plaine',
    description: en
      ? 'Moving between a flat in La Falgalarié and a house in the old village of Aussillon? Plan lift access, outdoor steps and the loading point with our team.'
      : 'Déménagement à Aussillon, de la Falgalarié au vieux village : ascenseur, marches extérieures, accès au camion. Préparez votre devis avec notre équipe.',
    intro: en
      ? 'Moving from the plain to the old village of Aussillon? Tell us which building or lane to look for at each end. Our team travels from Carcassonne and plans each journey around the two entrances.'
      : 'Vous quittez la plaine pour le vieux village d’Aussillon ? Indiquez le bâtiment ou la ruelle à chaque adresse. Notre équipe se déplace depuis Carcassonne et adapte son itinéraire aux deux accès.',
    flatTitle: en ? 'A flat in La Falgalarié' : 'Un appartement à la Falgalarié',
    flatText: en
      ? 'If several buildings share a car park, tell us the entrance number and how far it is from the barrier. Check with the building manager when the lift can be used for furniture.'
      : 'Si plusieurs immeubles partagent le parking, précisez le numéro de l’entrée et la distance depuis la barrière. Vérifiez avec le gardien ou le syndic les horaires d’utilisation de l’ascenseur pour les meubles.',
    houseTitle: en ? 'A house in the old village' : 'Une maison dans le vieux village',
    houseText: en
      ? 'Count the steps from the lane to the front door as well as those inside. If a terrace gives you another way in, show us the width of the gate and the path beyond it.'
      : 'Comptez les marches entre la ruelle et le seuil en plus de l’escalier intérieur. Si la terrasse offre une seconde entrée, indiquez la largeur du portillon et celle du chemin qui suit.',
    parking: en
      ? 'For a shared car park, check who can open the barrier on the day. In the village, identify a spot with room to open the rear doors without blocking the lane.'
      : 'Pour un parking collectif, vérifiez qui pourra ouvrir la barrière le jour du départ. Au village, repérez un emplacement où ouvrir les portes arrière sans bloquer la ruelle.',
    permit: en
      ? 'If the van needs a reserved space on the street rather than private parking, ask Aussillon town hall which arrangements apply.'
      : 'Si le camion doit disposer d’une place réservée dans la rue plutôt que sur le parking privé, demandez à la mairie d’Aussillon quelle démarche prévoir.',
    permitUrl: 'https://www.ville-aussillon.fr/contact',
    permitLabel: en ? 'Contact Aussillon town hall (in French)' : 'Contacter la mairie d’Aussillon',
    budgetTitle: en ? 'Moving just a few streets away?' : 'Un déménagement à quelques rues de là ?',
    budgetText: en
      ? 'Even on a short move to Mazamet, a lift that won’t take the largest pieces can change the time needed. Compare the lift door and cabin dimensions with your bulkiest item.'
      : 'Même pour un court trajet vers Mazamet, passer par l’escalier peut allonger le déménagement. Comparez les dimensions de la porte et de la cabine de l’ascenseur à celles du meuble le plus encombrant.',
    faq: en ? [
      { q: 'Aussillon and Mazamet share a postcode. How should I describe the route?', a: 'Give the town as well as the postcode for each address. If you’re moving between the two, say which town we’re collecting from and which one we’re delivering to.' },
      { q: 'The shop will only deliver my fridge to the entrance in Aussillon. Can you take it upstairs?', a: 'You can request just the move upstairs. Send the fridge model, the delivery window and the dimensions of the lift or stair turns. We’ll check access and availability before you book.' },
    ] : [
      { q: 'Aussillon et Mazamet ont le même code postal. Comment préciser le trajet ?', a: 'Ajoutez le nom de la commune au code postal pour chaque adresse. Pour un trajet entre les deux, précisez dans quelle ville charger et dans laquelle livrer.' },
      { q: 'Le magasin livre mon frigo au pied de l’immeuble à Aussillon. Pouvez-vous le monter ?', a: 'Vous pouvez demander uniquement la montée. Indiquez le modèle du frigo, le créneau de livraison et les dimensions de la cabine ou des virages de l’escalier. Nous vérifierons le passage et nos disponibilités avant réservation.' },
    ],
  };
}

export const regionalMoves = { castres, mazamet, revel, labruguiere, aussillon };
