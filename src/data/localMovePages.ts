interface MoveContext {
  en: boolean;
  distance: number;
  price: string;
}

interface LocalMoveCopy {
  postcode: string;
  title: string;
  description: string;
  intro: string;
  flatTitle: string;
  flatText: string;
  houseTitle: string;
  houseText: string;
  parking: string;
  parkingUrl?: string;
  permit: string;
  permitUrl: string;
  permitLabel: string;
  budgetTitle: string;
  budgetText: string;
  faq: { q: string; a: string }[];
}

function limoux({ en, distance, price }: MoveContext): LocalMoveCopy {
  return {
    postcode: '11300',
    title: en ? 'Removals in Limoux | House & flat moves, free quotes' : 'Déménagement à Limoux (11300) | Appartement, maison et devis',
    description: en
      ? 'Moving house or flat in Limoux, or between Limoux and Carcassonne? Check parking, stairs and costs, then request a free written quote in English.'
      : 'Déménageur à Limoux (11300) pour votre appartement ou maison. Trajets Limoux–Carcassonne, accès en centre-ville, tarifs et devis gratuit par écrit.',
    intro: en
      ? `Moving to a flat in the centre or a house with a garden? Our team is based in Carcassonne, about ${distance} km away. We handle moves within Limoux and between the two towns in either direction.`
      : `Un appartement en centre-ville ou une maison avec jardin ? Notre équipe, basée à Carcassonne à environ ${distance} km de Limoux, vous accompagne pour un changement de quartier ou un déménagement entre les deux villes.`,
    flatTitle: en ? 'Moving flat in the town centre' : 'Déménager un appartement en centre-ville',
    flatText: en
      ? 'Will your sofa fit round the turn in the stairs? Tell us the floor at each end, whether there’s a lift and how far the entrance is from the nearest parking space.'
      : 'Votre canapé passe-t-il dans le tournant de l’escalier ? Indiquez l’étage à chaque adresse, la présence d’un ascenseur et la distance entre le camion et l’entrée.',
    houseTitle: en ? 'Moving house in Limoux' : 'Déménager une maison à Limoux',
    houseText: en
      ? 'Look beyond the main rooms. Include tools in the garage, garden furniture and anything in the cellar. Can the van pass through the gate or will we need to carry everything down the drive?'
      : 'Pensez aussi aux outils du garage, au salon de jardin et au contenu de la cave. Le camion peut-il franchir le portail ou faudra-t-il porter les meubles jusqu’au bout de l’allée ?',
    parking: en
      ? 'Moving near Place de la République on a Friday? The market takes place in the square and surrounding streets. Check where the van can stop before agreeing a time.'
      : 'Vous déménagez près de la place de la République un vendredi ? Le marché se tient sur la place et dans le centre. Vérifiez où le camion pourra s’arrêter avant de fixer le créneau.',
    permit: en
      ? 'If you need to reserve public space for the move, Limoux town hall requires a written request and charges a fee. Give your name, the dates, the space you need and any impact on traffic.'
      : 'Pour occuper le domaine public lors du déménagement, la mairie demande une autorisation préalable et applique une redevance. Dans votre demande écrite, précisez votre identité, les dates, l’espace nécessaire et la gêne éventuelle pour la circulation.',
    permitUrl: 'https://www.limoux.fr/votre-mairie/limoux-pratique/occupation-du-domaine-public/',
    permitLabel: en ? 'Limoux town hall: how to apply (in French)' : 'Consulter la démarche sur le site de la mairie de Limoux',
    budgetTitle: en ? 'How much does a Limoux–Carcassonne move cost?' : 'Quel prix pour un déménagement Limoux–Carcassonne ?',
    budgetText: en
      ? `Our local guide starts at ${price} for a studio. This isn’t a flat rate for the route. Two identical flats can cost different amounts to move if one has a lift and the other is three floors up a narrow staircase.`
      : `Notre grille locale commence à ${price} pour un studio. Ce n’est pas un forfait pour ce trajet. À volume égal, un troisième étage sans ascenseur demande plus de temps qu’un rez-de-chaussée accessible au camion.`,
    faq: en ? [
      { q: 'Can you move me from Carcassonne to Limoux as well?', a: 'Yes. We cover both directions and moves within Limoux. Tell us when you get the keys so we can check the loading and delivery times before confirming a date.' },
      { q: 'Can I get a quote without knowing the volume?', a: 'Yes. List the main pieces of furniture and roughly how many boxes you have. If a wardrobe needs taking apart or the stairs are tight, mention that too.' },
      { q: 'What if I only need a few pieces of furniture moved?', a: 'Select “Furniture transport or delivery” in the form. Include the dimensions of each item, the floors and where we can park at both addresses.' },
    ] : [
      { q: 'Faites-vous aussi le trajet Carcassonne–Limoux ?', a: 'Oui, nous intervenons dans les deux sens et pour les déménagements dans Limoux. Précisez l’heure de remise des clés pour que nous puissions vérifier les horaires de chargement et de livraison avant de confirmer la date.' },
      { q: 'Puis-je demander un devis sans connaître le volume en m³ ?', a: 'Oui. Listez les meubles principaux et donnez un nombre approximatif de cartons. Précisez si une armoire doit être démontée ou si le passage dans l’escalier est étroit.' },
      { q: 'Et si je n’ai que quelques meubles à transporter ?', a: 'Sélectionnez « Transport de meubles » dans le formulaire. Indiquez les dimensions de chaque meuble, les étages et les possibilités de stationnement aux deux adresses.' },
    ],
  };
}

function castelnaudary({ en, distance, price }: MoveContext): LocalMoveCopy {
  return {
    postcode: '11400',
    title: en ? 'Removals in Castelnaudary | Free house & flat moving quotes' : 'Déménageur à Castelnaudary (11400) | Devis gratuit',
    description: en
      ? 'Moving house or flat in Castelnaudary or between Castelnaudary and Carcassonne? Check parking, access and costs. Get a free written quote in English.'
      : 'Déménagement à Castelnaudary (11400) : appartement, maison ou trajet vers Carcassonne. Stationnement, accès et tarifs. Demandez votre devis gratuit en ligne.',
    intro: en
      ? `A flat by the Grand Bassin or a house in the Lauragais? Our team is based in Carcassonne, about ${distance} km away. We handle moves within Castelnaudary and between the two towns in either direction.`
      : `Un appartement près du Grand Bassin ou une maison dans le Lauragais ? Notre équipe, basée à Carcassonne à environ ${distance} km, assure les déménagements à Castelnaudary et les trajets entre les deux villes dans les deux sens.`,
    flatTitle: en ? 'A flat in the historic centre' : 'Un appartement dans le centre historique',
    flatText: en
      ? 'Is your front door on the street or across a courtyard? Tell us how far the van will be from the door and which floor you’re on. If there’s no lift, will your sofa fit round the bends in the stairs?'
      : 'L’entrée donne-t-elle sur la rue ou au fond d’une cour ? Précisez l’étage et la distance entre le camion et la porte. Sans ascenseur, votre canapé passe-t-il dans les virages de l’escalier ?',
    houseTitle: en ? 'A house in the Lauragais' : 'Une maison dans le Lauragais',
    houseText: en
      ? 'A workbench in the garage or a freezer in an outbuilding can change the size of van you need. Include these items in your list and tell us whether we can drive up to each door.'
      : 'Un établi dans le garage ou un congélateur dans la remise peut changer le choix du camion. Ajoutez-les à votre liste et précisez si le véhicule peut s’approcher de chaque entrée.',
    parking: en
      ? 'Moving on a Monday? During the weekly market, parking is prohibited on Place de la République and Cours de la République from 5 am to 4 pm. Plan a different loading point or time.'
      : 'Vous déménagez un lundi ? Les jours de marché, le stationnement est interdit de 5 h à 16 h sur la place et le cours de la République. Prévoyez un autre point de chargement ou un autre créneau.',
    parkingUrl: 'https://ville-castelnaudary.fr/fr/informations-pratiques/le-stationnement',
    permit: en
      ? 'If you need to reserve part of the street for the van, Castelnaudary town hall asks for a complete application (IDP) at least 12 days before the move.'
      : 'Si vous devez réserver une partie de la voie publique pour le camion, déposez votre dossier complet d’intervention sur le domaine public (IDP) en mairie au moins 12 jours avant le déménagement.',
    permitUrl: 'https://ville-castelnaudary.fr/fr/mairie/occupation-domaine-public',
    permitLabel: en ? 'Get the town hall application form (in French)' : 'Accéder au formulaire de la mairie de Castelnaudary',
    budgetTitle: en ? 'How much does it cost to move from Castelnaudary to Carcassonne?' : 'Quel prix pour déménager de Castelnaudary à Carcassonne ?',
    budgetText: en
      ? `Our guide for local moves starts at ${price} for a studio flat. This isn’t a fixed fare between the two towns. Carrying furniture down two flights of stairs and across a courtyard takes longer than loading at the front door.`
      : `Pour un studio, nos tarifs locaux commencent à ${price}. Ce n’est pas un forfait entre les deux villes. Descendre deux étages à pied puis traverser une cour prend plus de temps que charger le camion devant la porte.`,
    faq: en ? [
      { q: 'Can you move me from Carcassonne to Castelnaudary?', a: 'Yes. Choose “Carcassonne → Castelnaudary” in the quote form. If you’re collecting the keys on moving day, tell us the earliest time you can get in.' },
      { q: 'What if I’m just changing streets in Castelnaudary?', a: 'Choose “Within Castelnaudary”. Even for a short move, we need to know about stairs, lifts and parking at both homes. A furniture list and an approximate box count are enough to get started.' },
      { q: 'Can you collect just a sofa or a fridge?', a: 'Choose “Furniture transport or delivery” for a sofa or “Moving a heavy item” for a heavy fridge. Include the dimensions, weight if known and any tight turns on the stairs.' },
      { q: 'Can I get a quote for a move to Toulouse or Castres?', a: 'Yes. Enter the two towns yourself instead of choosing a preset route. Add your preferred date, furniture list and access details for both addresses so we can price the journey.' },
    ] : [
      { q: 'Déménagez-vous aussi de Carcassonne à Castelnaudary ?', a: 'Oui. Choisissez « Carcassonne → Castelnaudary » dans le formulaire. Si vous récupérez les clés le jour du déménagement, précisez à partir de quelle heure vous pourrez entrer.' },
      { q: 'Et si je change simplement de rue à Castelnaudary ?', a: 'Choisissez « Dans Castelnaudary ». Même sur un trajet court, indiquez les étages, les ascenseurs et le stationnement aux deux adresses. Une liste des meubles et un nombre approximatif de cartons suffisent pour commencer.' },
      { q: 'Pouvez-vous transporter seulement un canapé ou un réfrigérateur ?', a: 'Choisissez « Transport de meubles » pour un canapé ou « Transport d’un objet lourd » pour un réfrigérateur lourd. Indiquez les dimensions, le poids si vous le connaissez et les éventuels virages dans l’escalier.' },
      { q: 'Comment obtenir un devis pour Toulouse ou Castres ?', a: 'Saisissez directement les deux villes dans le formulaire sans choisir de trajet prédéfini. Ajoutez la date souhaitée, les meubles à transporter et les accès aux deux adresses pour que nous puissions chiffrer le déplacement.' },
    ],
  };
}

export const localMovePages = { limoux, castelnaudary };
