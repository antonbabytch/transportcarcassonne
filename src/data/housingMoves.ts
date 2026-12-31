import type { HighIntentPage } from './highIntentPages';

export type Housing = 'apartment' | 'house';
type Language = 'fr' | 'en';

// A move may start outside Carcassonne or in another type of home.
// Let the customer choose their departure address and property size.
const apartmentQuote = { service: 'demenagement-local', source: 'landing-appartement' };
const houseQuote = { service: 'demenagement-local', source: 'landing-maison' };

const related = {
  fr: [
    { href: '/tarifs/#logements', label: 'Coût du déménagement', text: 'Voyez comment le volume et les accès influent sur le tarif.' },
    { href: '/transport-box-stockage-carcassonne/#carcassonne-montreal', label: 'Un passage par un box ?', text: 'Notre équipe a transporté 30 m³ depuis un box à Carcassonne jusqu’à Montréal, dans l’Aude.' },
    { href: '/services/demenagement-local/', label: 'Déménagement dans les environs', text: 'Ce qui est inclus pour un trajet local autour de Carcassonne.' },
  ],
  en: [
    { href: '/en/removal-prices-carcassonne/#details', label: 'Moving costs', text: 'See how volume and access affect your quote.' },
    { href: '/en/storage-unit-transport-carcassonne/#carcassonne-montreal', label: 'Moving out of storage?', text: 'See how we moved 30 m³ from a unit in Carcassonne to Montréal in the Aude.' },
    { href: '/en/local-removals-carcassonne/', label: 'Moving between nearby towns', text: 'Check what is included in a local move around Carcassonne.' },
  ],
};

export const housingMoves: Record<Language, Record<Housing, HighIntentPage>> = {
  fr: {
    apartment: {
      slug: 'demenagement-appartement-carcassonne',
      eyebrow: 'Du studio au T4 et plus',
      title: 'Déménagement d’appartement à Carcassonne',
      metaTitle: 'Déménagement d’appartement à Carcassonne | Devis gratuit',
      metaDescription: 'Un appartement à déménager à Carcassonne ? Indiquez les étages, les accès et les meubles à transporter. Nous vérifions le passage avant le devis écrit.',
      intro: 'Votre canapé ne rentre pas dans l’ascenseur ? Nous vérifions le passage par l’escalier avant de vous proposer une solution. Nous prenons en charge vos meubles et vos cartons jusqu’aux pièces de votre choix.',
      quote: apartmentQuote,
      primaryCta: 'Devis pour mon appartement',
      ctaTitle: 'À quel étage déménagez-vous ?',
      ctaSubtitle: 'Donnez-nous les deux adresses, les étages et votre date de remise des clés. Nous vous enverrons un devis après vérification des accès.',
      contextTitle: 'Du camion à la porte de l’appartement',
      context: [
        'Dans la Bastide Saint-Louis, le camion ne peut pas toujours s’arrêter devant l’immeuble. Si vous passez par une cour ou une entrée voisine, dites-nous combien de mètres il faut parcourir à pied.',
        'Un ascenseur peut convenir pour les cartons mais pas pour le sommier. Une photo du virage le plus serré de l’escalier et les dimensions du sommier nous aident à vérifier le passage.',
      ],
      profiles: [
        { title: 'Studio meublé', text: 'Le lit et l’armoire restent au propriétaire ? Listez seulement ce qui part, y compris les affaires à la cave.' },
        { title: 'T2 ou T3 sans ascenseur', text: 'Signalez le lave-linge, les meubles lourds et les paliers étroits pour que nous prévoyions le portage à chaque étage.' },
        { title: 'Appartement familial', text: 'Indiquez les lits à remonter en priorité et la pièce de destination de chaque meuble. Le démontage et le remontage se prévoient au devis.' },
      ],
      method: [
        { title: 'Faire la liste', text: 'Comptez les cartons par pièce et mesurez les meubles qui ne se démontent pas.' },
        { title: 'Comparer les deux accès', text: 'Pour chaque immeuble, relevez l’étage, la largeur des portes et les dimensions utiles de la cabine.' },
        { title: 'Fixer le créneau', text: 'Vérifiez les horaires autorisés par la copropriété et l’heure de remise des clés avant de confirmer la date.' },
        { title: 'Organiser la livraison', text: 'Nous protégeons le mobilier, le transportons et le déposons dans les pièces indiquées selon le devis convenu.' },
      ],
      checklistTitle: 'Les détails utiles pour votre devis',
      checklistIntro: 'Pas besoin de connaître le volume en m³ pour nous écrire. Voici un exemple de message :',
      checklist: [
        'Départ : T3 au 3ᵉ sans ascenseur, stationnement à 30 m.',
        'Arrivée : 2ᵉ étage avec ascenseur, clés disponibles à 14 h.',
        'À emporter : 35 cartons, un canapé de 2 m, deux lits et un lave-linge.',
        'Option souhaitée : démonter et remonter les deux lits.',
      ],
      callout: { title: 'Le canapé passe-t-il au palier ?', text: 'Mesurez sa longueur, sa profondeur et sa hauteur. Précisez si les pieds ou les accoudoirs se retirent. La largeur de la porte seule ne suffit pas.' },
      faqs: [
        { q: 'Pouvez-vous monter les cartons au 5ᵉ sans ascenseur ?', a: 'Oui, après vérification des accès et du volume. Nous avons déjà porté environ 200 cartons à la main au cinquième étage à Carcassonne. Signalez séparément les objets lourds.' },
        { q: 'Faut-il réserver l’ascenseur ?', a: 'Demandez au syndic si un créneau ou une protection de cabine est nécessaire. Transmettez-nous les consignes des deux immeubles avant de fixer les horaires.' },
        { q: 'Je rends les clés avant de recevoir les nouvelles. Que faire ?', a: 'Précisez les deux dates. Si vous louez un box entre les deux, nous pouvons chiffrer le dépôt puis la reprise de vos affaires. La location du box reste à votre charge.' },
      ],
      related: related.fr,
    },
    house: {
      slug: 'demenagement-maison-carcassonne',
      eyebrow: 'Maison de ville, villa ou maison de village',
      title: 'Déménagement de maison à Carcassonne',
      metaTitle: 'Déménagement de maison à Carcassonne | Devis gratuit',
      metaDescription: 'De la maison au garage, indiquez ce qui part et où le camion peut se garer. Transport et mise en place à Carcassonne et dans les villages voisins. Devis gratuit.',
      intro: 'Vous devez rendre la maison vide le jour de la remise des clés ? Nous organisons le chargement du mobilier, des cartons et des affaires du garage, puis la livraison pièce par pièce. Précisez ce qui reste sur place et la date à respecter.',
      quote: houseQuote,
      primaryCta: 'Devis pour ma maison',
      ctaTitle: 'Que faut-il emporter en plus des meubles ?',
      ctaSubtitle: 'Décrivez aussi le garage, la remise et le jardin. Nous vérifierons les accès et les options à inclure dans le devis écrit.',
      contextTitle: 'Où le camion peut-il s’arrêter ?',
      context: [
        'Dans une rue de village, le porche peut laisser passer une voiture mais pas un camion. Si le véhicule doit rester sur la route, estimez la distance entre le portail et la porte la plus éloignée.',
        'Pour une maison à étage, précisez aussi par où sortir les gros meubles. Un buffet au rez-de-chaussée et une armoire sous les combles ne demandent pas la même préparation.',
      ],
      profiles: [
        { title: 'Maison de ville', text: 'Indiquez les marches devant la porte, la largeur du couloir et le passage vers la cour. Une photo depuis la rue aide à situer l’entrée.' },
        { title: 'Villa avec garage', text: 'Comptez les étagères, les vélos, les outils et le salon de jardin. Précisez si le garage a une entrée distincte.' },
        { title: 'Maison avec dépendances', text: 'Pour une remise ou un atelier, signalez les machines, leur poids si vous le connaissez et les différences de niveau. Nous vérifions séparément leur manutention.' },
      ],
      method: [
        { title: 'Distinguer ce qui part', text: 'Marquez sur votre liste ce que les prochains occupants gardent et ce que nous devons charger.' },
        { title: 'Faire le tour des annexes', text: 'Ouvrez la cave, le grenier et l’abri de jardin. Notez le contenu de chacun sur une ligne séparée.' },
        { title: 'Prévoir les démontages', text: 'Décidez qui démontera les lits et les armoires. Faites préciser au devis ce qui doit être remonté à l’arrivée.' },
        { title: 'Répartir à l’arrivée', text: 'Repérez les chambres et le garage sur les cartons. Indiquez-nous quelles pièces installer en premier.' },
      ],
      checklistTitle: 'Un inventaire simple, pièce par pièce',
      checklistIntro: 'Si vous ne connaissez pas le volume, envoyez une liste comme celle-ci, en l’adaptant à votre maison :',
      checklist: [
        'Séjour et cuisine : un buffet de 2 m, une table, six chaises et un réfrigérateur.',
        'Étage : trois lits à démonter, deux commodes et 40 cartons.',
        'Garage et jardin : deux vélos, un établi et une table de jardin.',
        'Accès : portail bas au départ, 25 m à pied ; livraison de plain-pied.',
      ],
      callout: { title: 'Une pièce qui ne figure pas sur le plan ?', text: 'Ajoutez une photo de la remise et du chemin jusqu’au camion. Mentionnez toute charge à descendre d’une mezzanine avant de la transporter.' },
      faqs: [
        { q: 'Pouvez-vous déménager seulement une partie de la maison ?', a: 'Oui. Distinguez les meubles à emporter, ceux qui restent et les cartons que vous transportez vous-même. Nous chiffrons uniquement le travail demandé.' },
        { q: 'Faut-il prévoir un autre véhicule pour le garage ?', a: 'Pas systématiquement. Les dimensions et le poids des affaires, ainsi que l’accès du camion, nous permettent de prévoir le véhicule et le nombre de trajets.' },
        { q: 'Peut-on livrer une partie des meubles dans un box ?', a: 'Indiquez les deux points de livraison, les horaires du centre et les meubles destinés au box. Nous vérifierons le détour et les manutentions à prévoir avant de confirmer.' },
      ],
      related: related.fr,
    },
  },
  en: {
    apartment: {
      slug: 'flat-removals-carcassonne',
      eyebrow: 'Studios and family flats',
      title: 'Flat removals in Carcassonne',
      metaTitle: 'Flat and apartment removals in Carcassonne | Free quote',
      metaDescription: 'Moving into or out of a flat in Carcassonne? Tell us the floor, lift access and furniture at each address. We check the route and provide a free written quote.',
      intro: 'Sofa too big for the lift? We check whether it can go up the stairs before suggesting how to move it. We collect your furniture and boxes and take them to the rooms you choose in your new flat.',
      quote: apartmentQuote,
      primaryCta: 'Get a flat move quote',
      ctaTitle: 'Which floor are you moving to?',
      ctaSubtitle: 'Tell us both addresses, the floors and when you get the keys. We’ll check access before sending your written quote.',
      contextTitle: 'From the van to your front door',
      context: [
        'In the Bastide Saint-Louis, the van may have to stop some way from the entrance. If you walk through a courtyard or use a side gate, give us an idea of the distance on foot.',
        'The lift might take your boxes but not your bed base. Send its measurements and a photo of the tightest turn on the stairs so we can check the alternative route.',
      ],
      profiles: [
        { title: 'Furnished studio', text: 'Leaving the bed and wardrobe for the landlord? List only what you’re taking, including anything in the cellar.' },
        { title: 'Flat without a lift', text: 'Tell us about the washing machine, heavy furniture and tight landings so we can plan the carrying at each end.' },
        { title: 'Family apartment', text: 'Which beds do you need first and where should the furniture go? Ask for dismantling and reassembly to be included in the quote.' },
      ],
      method: [
        { title: 'List your belongings', text: 'Count boxes by room and measure large items that cannot be taken apart.' },
        { title: 'Check both buildings', text: 'Note each floor, the door widths and the usable space inside each lift.' },
        { title: 'Agree a time', text: 'Check building rules on moving hours and the key handover time before confirming your date.' },
        { title: 'Plan the delivery', text: 'We protect the furniture and deliver it to the rooms you specify, as agreed in the quote.' },
      ],
      checklistTitle: 'What to put in your request',
      checklistIntro: 'You don’t need to work out the volume in cubic metres. Adapt this example to your move:',
      checklist: [
        'Collection: two-bedroom flat (T3), third floor, no lift, parking 30 m away.',
        'Delivery: second floor with a lift, keys available at 2 pm.',
        'Items: 35 boxes, a 2 m sofa, two beds and a washing machine.',
        'Extra help: dismantle and reassemble both beds.',
      ],
      callout: { title: 'Will the sofa turn on the landing?', text: 'Measure its length, depth and height. Let us know whether the feet or arms come off. The doorway width alone doesn’t tell us if the sofa can turn.' },
      faqs: [
        { q: 'Can you take boxes to the fifth floor without a lift?', a: 'Yes, after checking access and volume. We’ve carried around 200 boxes by hand to a fifth-floor flat in Carcassonne. Tell us separately about any heavy items.' },
        { q: 'Do I need to book the lift?', a: 'Ask the building manager (syndic) about time slots and protective covers. Share any rules for both buildings before we agree a time.' },
        { q: 'What if I hand back my keys before getting the new ones?', a: 'Give us both dates. If you arrange a storage unit, we can quote for taking your things there and collecting them later. Storage rental is separate.' },
      ],
      related: related.en,
    },
    house: {
      slug: 'house-removals-carcassonne',
      eyebrow: 'Townhouses, villas and village homes',
      title: 'House removals in Carcassonne',
      metaTitle: 'House removals in Carcassonne | Free written quote',
      metaDescription: 'Moving house in Carcassonne or a nearby village? Plan collection from the house, garage and outbuildings, then room-by-room delivery. Get a free written quote.',
      intro: 'Need to leave the house empty when you hand over the keys? We plan the collection of furniture, boxes and garage contents, then deliver room by room. Tell us what stays behind and when you need to be out.',
      quote: houseQuote,
      primaryCta: 'Get a house move quote',
      ctaTitle: 'What else needs moving?',
      ctaSubtitle: 'Include the garage, shed and garden in your request. We’ll check access and agree which extras to include in your written quote.',
      contextTitle: 'How close can the lorry get?',
      context: [
        'A gateway on a village street may be wide enough for a car but too narrow for a lorry. If we need to park on the road, estimate the walk from the gate to the furthest entrance.',
        'For a house with several floors, tell us how the larger pieces can come out. A sideboard on the ground floor and a wardrobe in a converted loft need different arrangements.',
      ],
      profiles: [
        { title: 'Townhouse', text: 'Note steps at the entrance, the hall width and the route into the courtyard. A photo from the street helps us locate the entrance.' },
        { title: 'Villa with a garage', text: 'Include shelving, bicycles, tools and garden furniture. Let us know if the garage has a separate entrance.' },
        { title: 'House with outbuildings', text: 'List workshop machinery, approximate weights if known and changes of level. We assess handling for these items separately.' },
      ],
      method: [
        { title: 'Decide what goes', text: 'Mark what the next occupants will keep and what we should load.' },
        { title: 'Walk round the property', text: 'Open the cellar, loft and shed. Give each a separate line on your list.' },
        { title: 'Agree on dismantling', text: 'Decide who will take beds and wardrobes apart. Specify which pieces need reassembling at the new house.' },
        { title: 'Plan where things go', text: 'Label boxes by bedroom or garage and tell us which rooms you need first.' },
      ],
      checklistTitle: 'A simple room-by-room inventory',
      checklistIntro: 'If you don’t know the volume, start with a list like this and adapt it to your home:',
      checklist: [
        'Living room and kitchen: a 2 m sideboard, a table, six chairs and a fridge.',
        'Upstairs: three beds to dismantle, two chests of drawers and 40 boxes.',
        'Garage and garden: two bikes, a workbench and an outdoor table.',
        'Access: low gateway and a 25 m walk at collection; level access at delivery.',
      ],
      callout: { title: 'An extra room off the main house?', text: 'Send a photo of the outbuilding and the route to the lorry. Mention anything heavy that needs bringing down from a mezzanine.' },
      faqs: [
        { q: 'Can you move just part of the house?', a: 'Yes. Separate the furniture to move from the items staying behind and the boxes you’ll take yourself. We quote for the work you need.' },
        { q: 'Will I need a second vehicle for the garage?', a: 'Not necessarily. We use the size and weight of the contents and the available access to plan the vehicle and number of trips.' },
        { q: 'Can some furniture go to a storage unit?', a: 'Give us both delivery addresses, the opening hours of the storage site and a list of items for storage. We’ll check the extra journey and handling before confirming.' },
      ],
      related: related.en,
    },
  },
};
