import type { PIANOPLAN_PATHS } from './i18n';

export type HandlingItem = keyof typeof PIANOPLAN_PATHS;
type TextPair = [heading: string, text: string];

interface ServiceCopy {
  title: string;
  description: string;
  label: string;
  heading: string;
  lead: string;
  intro: string;
  quoteLabel: string;
  situationsTitle: string;
  situations: [TextPair, TextPair, TextPair];
  accessTitle: string;
  checklist: string[];
  limits: string;
  faq: TextPair[];
  nextStep: string;
}

export const handlingServices: Record<HandlingItem, Record<'fr' | 'en', ServiceCopy>> = {
  safe: {
    fr: {
      title: 'Transport de coffre-fort à Carcassonne | Escaliers et étages',
      description: 'Un coffre-fort à descendre ou une armoire forte à monter à Carcassonne ? Déplacement sur place ou transport sur devis après étude des accès.',
      label: 'Coffres-forts et armoires fortes',
      heading: 'Transport de coffre-fort à Carcassonne',
      lead: 'Votre coffre doit quitter la cave ou changer d’étage ?',
      intro: 'Nous étudions le passage d’un coffre vide et non fixé, du premier seuil au dernier palier. Vous pouvez nous confier le déplacement dans le bâtiment ou le transport vers un autre site.',
      quoteLabel: 'Devis pour un coffre',
      situationsTitle: 'Où faut-il déplacer le coffre ?',
      situations: [
        ['Sortie de sous-sol', 'Une porte au pied de l’escalier peut limiter la place pour tourner. Précisez l’espace disponible entre cette porte et la première marche.'],
        ['Livraison à l’étage', 'Le vendeur livre au rez-de-chaussée ? Indiquez où il laissera le coffre, avec ou sans palette, et dans quelle pièce il doit arriver.'],
        ['Transfert de bureaux', 'Pour une armoire forte, nous étudions aussi les seuils, les couloirs et les horaires d’accès aux deux sites afin de coordonner le transfert avec votre équipe.'],
      ],
      accessTitle: 'Préparer un devis en toute discrétion',
      checklist: [
        'Marque et modèle si connus, poids à vide et dimensions hors tout, poignées et charnières comprises.',
        'Étage de départ et d’arrivée, largeur des passages et espace pour tourner sur les paliers.',
        'Présence d’une fixation au sol ou au mur et date à laquelle le coffre sera prêt à déplacer.',
      ],
      limits: 'Ne communiquez ni code, ni contenu, ni emplacement des clés. Pour un premier échange, des mesures ou un croquis des passages suffisent. Évitez les photos des serrures et des dispositifs de sécurité.',
      faq: [
        ['Mon coffre est encore scellé. Puis-je demander un devis ?', 'Oui, précisez-le dès la demande. L’ouverture, le descellement et la fixation à l’arrivée ne font pas partie de notre prestation. Le coffre doit être vide et libéré de ses fixations avant notre intervention.'],
        ['Je n’ai pas la fiche technique. Que donner à la place ?', 'Indiquez les dimensions connues et la référence du modèle si vous l’avez. Nous préciserons comment confirmer le poids avant de valider la manutention.'],
        ['Comment est calculé le prix du déplacement ?', 'Le devis tient compte du poids, des passages, des étages, de la distance à parcourir dans le bâtiment et du trajet éventuel entre les sites.'],
      ],
      nextStep: 'Indiquez la commune, le modèle et les étages. Inutile de préciser le contenu du coffre.',
    },
    en: {
      title: 'Safe moving in Carcassonne | Stairs and upper floors',
      description: 'Need to move a safe out of a cellar or take a security cabinet upstairs in Carcassonne? Ask for an access assessment and a quote, with or without transport.',
      label: 'Safes and security cabinets',
      heading: 'Moving a safe in Carcassonne',
      lead: 'Is your safe in the cellar or on the wrong floor?',
      intro: 'We check the route for an empty, unanchored safe, from the first threshold to the last landing. We can move it within the building or take it to another address.',
      quoteLabel: 'Get a safe moving quote',
      situationsTitle: 'Where does your safe need to go?',
      situations: [
        ['Out of a cellar', 'A doorway at the bottom of the stairs can leave very little turning room. Tell us how much space there is between the door and the first step.'],
        ['Upstairs after delivery', 'If the seller delivers to the ground floor, tell us where they will leave the safe, whether it will be on a pallet and which room it needs to reach.'],
        ['Between offices', 'For a security cabinet, we check thresholds, corridors and access hours at both sites so we can coordinate the move with your team.'],
      ],
      accessTitle: 'What to share while keeping your details private',
      checklist: [
        'Make and model if known, empty weight and overall dimensions, including handles and hinges.',
        'Starting and finishing floors, clear widths and turning space on the landings.',
        'Whether the safe is fixed to a floor or wall and when it will be ready to move.',
      ],
      limits: 'Never send codes, details of the contents or key locations. Measurements or a sketch of the route are enough for a first enquiry. Avoid photos of locks and security systems.',
      faq: [
        ['My safe is still bolted down. Can I request a quote?', 'Yes. Please mention this when you enquire. We do not open, unbolt or anchor safes. Yours must be empty and free of fixings before our visit.'],
        ['What if I don’t have a data sheet?', 'Send any measurements you have and the model reference if available. We will discuss how to confirm the weight before agreeing to the move.'],
        ['How do you price the move?', 'The quote takes account of weight, clearances, floors, the distance to cover inside the building and any journey between the two sites.'],
      ],
      nextStep: 'Tell us the town, model and floors involved. Keep the contents of the safe private.',
    },
  },
  stove: {
    fr: {
      title: 'Transport de poêle à bois et d’insert | Carcassonne et Aude',
      description: 'Montée d’un poêle en fonte ou descente d’un insert déjà déposé. Manutention sur place ou transport dans l’Aude, à Narbonne et Toulouse sur devis.',
      label: 'Poêles et inserts',
      heading: 'Monter un poêle à bois ou descendre un insert',
      lead: 'Le vendeur livre devant la maison, mais le salon est à l’étage ?',
      intro: 'Depuis Carcassonne, nous pouvons prendre le relais du livreur jusqu’à la pièce prévue, après vérification de l’escalier. Votre installateur se charge de la pose et du raccordement.',
      quoteLabel: 'Devis poêle ou insert',
      situationsTitle: 'À quel moment faut-il intervenir ?',
      situations: [
        ['À la livraison', 'Si le poêle à bois ou à granulés arrive sur palette, indiquez le point de déchargement et le créneau du livreur. Nous étudions le passage depuis ce point.'],
        ['Avant un remplacement', 'Un ancien insert en fonte doit redescendre ? Nous pouvons étudier la sortie une fois que votre professionnel l’a déposé et préparé pour le transport.'],
        ['Entre deux adresses', 'Pour un achat d’occasion, demandez au vendeur le modèle et les conditions d’accès. Les marches au départ comptent autant que celles de votre logement.'],
      ],
      accessTitle: 'Les détails utiles pour le passage en escalier',
      checklist: [
        'Référence du poêle ou de l’insert, poids et dimensions dans son état de transport, avec emballage le cas échéant.',
        'Perron, marches intérieures, virages, passage sous une poutre et espace devant la porte de la pièce.',
        'Jour de livraison ou de dépose et moment où l’installateur souhaite retrouver l’appareil sur place.',
      ],
      limits: 'L’appareil doit être froid, débranché, désolidarisé du conduit et prêt à déplacer. Nous ne réalisons ni dépose de cheminée, ni pose, ni raccordement, ni mise en service.',
      faq: [
        ['Pouvez-vous intervenir uniquement pour les marches ?', 'Oui. Si l’appareil est déjà livré, précisez le point de départ sur place et la pièce à atteindre. Il n’est pas nécessaire de réserver un transport entre deux adresses.'],
        ['Faut-il prévoir le passage avant la venue du poseur ?', 'Mieux vaut préciser les deux créneaux dès le devis. Nous vérifions avec vous quand l’appareil sera disponible et où il devra être remis à l’installateur.'],
        ['Pouvez-vous sortir l’ancien poêle et rentrer le nouveau ?', 'Nous pouvons étudier les deux mouvements sur un même devis. Donnez le poids et les dimensions de chaque appareil ainsi que la destination de l’ancien. La descente seule ne comprend pas le traitement en déchèterie.'],
      ],
      nextStep: 'Précisez le modèle, le lieu de livraison et le créneau prévu avec votre installateur.',
    },
    en: {
      title: 'Wood stove and fireplace insert moving | Carcassonne',
      description: 'Move a cast-iron stove upstairs or bring a detached fireplace insert down. On-site handling or transport in the Aude, Narbonne and Toulouse by quotation.',
      label: 'Stoves and fireplace inserts',
      heading: 'Moving a wood stove or fireplace insert on stairs',
      lead: 'Does delivery stop at the doorstep when your living room is upstairs?',
      intro: 'Our Carcassonne team can take over from the delivery driver and move the appliance to the agreed room once we have checked the route. Your installer handles fitting and connection.',
      quoteLabel: 'Get a stove moving quote',
      situationsTitle: 'When do you need us?',
      situations: [
        ['On delivery day', 'If your log burner or pellet stove arrives on a pallet, tell us where the driver will unload it and when. We assess the route from that point.'],
        ['Before a replacement', 'Need an old cast-iron insert brought downstairs? We can plan the move for after your installer has removed it from the fireplace and prepared it for transport.'],
        ['Between addresses', 'Buying second-hand? Ask the seller for the model and access details. Steps at the collection address matter just as much as the stairs in your home.'],
      ],
      accessTitle: 'What we need to know about the route',
      checklist: [
        'Stove or insert model, weight and dimensions as it will be moved, including packaging where relevant.',
        'Entrance steps, indoor stairs, bends, low beams and space in front of the room door.',
        'Delivery or removal date and when the installer needs the appliance in position.',
      ],
      limits: 'The appliance must be cold, disconnected, detached from the flue and ready to move. We do not dismantle fireplaces, fit appliances, connect flues or commission stoves.',
      faq: [
        ['Can you help with just the stairs?', 'Yes. If the appliance has already arrived, tell us where it is and which room it needs to reach. You do not need to book transport between addresses.'],
        ['Do you need to come before the installer?', 'Give us both time slots when you request a quote. We can then agree when the appliance will be ready and where the installer needs it.'],
        ['Can you take the old stove down and bring the new one up?', 'We can assess both moves in one quote. Include the dimensions and weight of each appliance and where the old one needs to go. Moving it downstairs does not include disposal.'],
      ],
      nextStep: 'Tell us the model, where the delivery ends and when your installer is due.',
    },
  },
  fridge: {
    fr: {
      title: 'Monter un frigo américain par l’escalier à Carcassonne',
      description: 'Votre frigo américain ne rentre pas dans l’ascenseur ? Étude des portes, virages et paliers à Carcassonne, avec ou sans transport depuis le magasin.',
      label: 'Frigos américains',
      heading: 'Monter un frigo américain par l’escalier',
      lead: 'Vous venez d’acheter un frigo américain. Comment le ramener et le monter chez vous ?',
      intro: 'Nous pouvons le retirer en magasin ou chez un particulier et le livrer jusqu’à votre cuisine après vérification des accès. Si le livreur s’arrête en bas, vous pouvez nous confier la montée seule.',
      quoteLabel: 'Devis pour un frigo',
      situationsTitle: 'À quel moment faut-il intervenir ?',
      situations: [
        ['À la livraison', 'Avant de fixer le créneau du magasin, vérifiez si le livreur dépose le frigo sur le trottoir, dans le hall ou au pied des marches. Nous pouvons alors convenir d’un point de relais.'],
        ['Devant un escalier tournant', 'Même si l’appareil passe la porte, le palier peut être trop court pour tourner. Une photo du virage avec la rampe et les portes nous aide à étudier le passage.'],
        ['Lors d’un déménagement', 'Pour descendre votre réfrigérateur et le remonter à la nouvelle adresse, décrivez les deux escaliers. Précisez aussi si un autre appareil doit quitter la cuisine.'],
      ],
      accessTitle: 'Les mesures utiles avant la livraison',
      checklist: [
        'Référence, poids, hauteur, largeur et profondeur avec les poignées et les charnières. Pour un appareil neuf, ajoutez les dimensions du colis.',
        'Largeur libre des portes et de l’escalier entre le mur et la rampe, profondeur des paliers et hauteur sous plafond dans les virages.',
        'Étage, lieu de dépose du magasin, date envisagée et photos du trajet jusqu’à la cuisine.',
      ],
      limits: 'Un appareil déjà en service doit être vidé et débranché, arrivée d’eau déconnectée. La manutention ne comprend ni le raccordement ni la mise en service.',
      faq: [
        ['Pouvez-vous récupérer mon achat au magasin ?', 'Oui, sur rendez-vous. Indiquez la commune du magasin, le créneau de retrait, les dimensions du colis et l’étage de votre cuisine. Vérifiez avec le vendeur ce qu’il demande pour un retrait par un tiers.'],
        ['Dois-je retirer les portes du frigo ?', 'Non, pas pour demander un devis. Envoyez la fiche du modèle. Si un démontage paraît nécessaire, il faudra le valider avec le vendeur ou un technicien avant l’intervention.'],
        ['Pouvez-vous intervenir si l’ascenseur est trop petit ?', 'Nous pouvons étudier un passage par l’escalier. La largeur seule ne suffit pas : la place dans les virages et la hauteur disponible comptent aussi.'],
        ['Faut-il prévoir un camion si le frigo est déjà sur place ?', 'Non. Précisez simplement où se trouve l’appareil et la pièce à atteindre. Le devis peut porter uniquement sur cette manutention.'],
      ],
      nextStep: 'Indiquez le modèle du frigo, l’étage et le point où s’arrête la livraison.',
    },
    en: {
      title: 'Moving an American fridge upstairs in Carcassonne',
      description: 'American fridge too large for the lift? We assess doors, turns and landings in Carcassonne, with stair handling alone or collection from the shop.',
      label: 'American fridge freezers',
      heading: 'Moving an American fridge upstairs',
      lead: 'Bought an American-style fridge freezer? How do you get it home and up the stairs?',
      intro: 'We can collect it from a shop or private seller and deliver it to your kitchen after checking access. If the driver stops at the entrance, you can book just the move upstairs.',
      quoteLabel: 'Get a fridge quote',
      situationsTitle: 'When do you need a hand?',
      situations: [
        ['Meeting a delivery', 'Before booking the delivery slot, check whether the shop will leave the fridge at the kerb, in the hall or at the foot of the stairs. We can then agree where to take over.'],
        ['Getting round a bend', 'A fridge can fit through the door but still be too deep to turn on a landing. A photo showing the handrail and doors at the bend helps us assess the space.'],
        ['Moving home', 'If the fridge needs to go downstairs at one address and upstairs at the next, describe both staircases. Tell us if another appliance also needs to come out of the kitchen.'],
      ],
      accessTitle: 'What to measure before delivery',
      checklist: [
        'Model, weight, height, width and depth including handles and hinges. For a new appliance, include the packaged dimensions too.',
        'Clear door widths, space between wall and handrail, depth of landings and headroom on bends.',
        'Floor, shop drop-off point, proposed date and photos of the route to the kitchen.',
      ],
      limits: 'An appliance already in use must be empty and unplugged, with any water supply disconnected. Plumbing and setting up the appliance are not included.',
      faq: [
        ['Do I need to remove the fridge doors?', 'Not for a quote. Send the model specifications first. If removing doors looks necessary, check with the retailer or a technician before the move.'],
        ['Can you collect my fridge from the shop?', 'Yes, by arrangement. Tell us the shop location, collection slot, packed dimensions and which floor your kitchen is on. Check what the shop requires for someone else to collect your order.'],
        ['Can you help if the fridge won’t fit in the lift?', 'We can assess the stairs as an alternative. As well as width, we need to check turning space and headroom.'],
        ['Do I need to book a van if the fridge is already here?', 'No. Let us know where the appliance is and which room it needs to reach. We can quote for that move alone.'],
      ],
      nextStep: 'Tell us the model, floor and where the shop will leave the fridge.',
    },
  },
  professional: {
    fr: {
      title: 'Manutention de matériel professionnel | Carcassonne',
      description: 'Renfort en escalier pour installateurs, magasins et déménageurs à Carcassonne, Narbonne et Toulouse. Intervention ponctuelle ou créneau dédié sur devis.',
      label: 'Matériel professionnel',
      heading: 'Manutention de matériel professionnel',
      lead: 'Votre équipe livre ou installe, mais un escalier bloque le passage ?',
      intro: 'Basés à Carcassonne, nous pouvons prendre en charge une seule étape de votre chantier : monter un équipement, le descendre ou le transférer entre deux locaux.',
      quoteLabel: 'Devis professionnel',
      situationsTitle: 'Un renfort pour votre équipe',
      situations: [
        ['Installateurs et artisans', 'Pour un poêle ou une machine d’atelier, convenons du point de prise en charge et de la zone de dépose. Votre technicien garde la main sur la préparation, la pose et les raccordements.'],
        ['Magasins et distributeurs', 'Pour une vitrine réfrigérée, un distributeur ou un appareil de jeu, précisez le mode de livraison. Nous pouvons étudier un relais au camion pour la montée chez votre client.'],
        ['Entreprises de déménagement', 'Un photocopieur ou une armoire forte ne passe pas dans le monte-charge ? Demandez un renfort ponctuel sur cet objet pendant que votre équipe poursuit le transfert.'],
      ],
      accessTitle: 'Préparer un créneau de manutention',
      checklist: [
        'Liste des appareils avec poids, dimensions, points de prise et consignes de transport du fabricant.',
        'Photos des escaliers et paliers, dimensions des portes, accès du camion ou du quai et éventuelles contraintes de charge au sol.',
        'Jour, plage horaire, responsable sur place et répartition des tâches entre les équipes, de la réception à la dépose.',
      ],
      limits: 'L’équipement doit être préparé pour son déplacement par votre équipe technique. Déconnexion, démontage technique, fixation et mise en service ne sont pas inclus.',
      faq: [
        ['Peut-on prévoir plusieurs appareils sur le même créneau ?', 'Oui, sur devis. Indiquez chaque appareil et son parcours. Nous vérifions les accès et le temps à prévoir pour l’ensemble avant de confirmer le créneau.'],
        ['Un imprévu sur un chantier : pouvez-vous venir en renfort ?', 'Appelez-nous avec la commune, le modèle, l’étage et votre contrainte horaire. Nous vérifions la faisabilité et la disponibilité de l’équipe avant tout déplacement.'],
        ['Proposez-vous une collaboration régulière ?', 'Nous pouvons étudier vos besoins récurrents à partir d’un premier dossier. Les conditions d’accès et le périmètre de chaque intervention restent à valider avec vous.'],
      ],
      nextStep: 'Décrivez le matériel, le chantier et l’étape à confier à notre équipe.',
    },
    en: {
      title: 'Heavy equipment handling for businesses | Carcassonne',
      description: 'Stair handling support for installers, retailers and movers in Carcassonne, Narbonne and Toulouse. Request a quote for a single item or a dedicated slot.',
      label: 'Commercial equipment',
      heading: 'Heavy equipment handling for businesses',
      lead: 'Are stairs holding up a delivery or installation?',
      intro: 'Our Carcassonne team can take on just one part of a job: moving equipment up or down stairs or transferring it between premises.',
      quoteLabel: 'Get a business quote',
      situationsTitle: 'Where we can support your team',
      situations: [
        ['Installers and trades', 'For a stove or workshop machine, agree a handover point and final position with us. Your technician remains responsible for preparing, installing and connecting the equipment.'],
        ['Retailers and suppliers', 'For a refrigerated display, vending machine or arcade cabinet, tell us how it will arrive. We can assess taking over at the lorry and moving it upstairs for your customer.'],
        ['Removals firms', 'If a copier or safe won’t fit in the goods lift, ask us to handle that item while your crew carries on with the rest of the move.'],
      ],
      accessTitle: 'Planning a handling slot',
      checklist: [
        'List each item with its weight, dimensions, lifting points and manufacturer’s transport instructions.',
        'Photos of stairs and landings, doorway measurements, lorry or loading bay access and any floor load restrictions.',
        'Date, time window, site contact and who will be responsible at each stage from handover to set-down.',
      ],
      limits: 'Your technical team must prepare the equipment for the move. Disconnection, technical dismantling, fixing in place and commissioning are not included.',
      faq: [
        ['Can you handle several machines in one visit?', 'Yes, subject to a quote. List each machine and the route it needs to take. We check access and the time needed for the whole job before confirming a slot.'],
        ['Can you provide backup if we run into a problem on site?', 'Call with the town, model, floor and time constraints. We check feasibility and crew availability before travelling.'],
        ['Can we work together on repeat deliveries?', 'We can discuss your regular requirements using a first job as an example. Access and the scope of each visit still need to be agreed with you.'],
      ],
      nextStep: 'Describe the equipment, site and the part of the job you want us to handle.',
    },
  },
};
