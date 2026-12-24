import { localizeNavLink, PIANOPLAN_PATHS } from './i18n';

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
  flatGuide: { href: string; label: string };
  houseTitle: string;
  houseText: string;
  houseGuide: { href: string; label: string };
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
      ? 'House and flat removals in Limoux and to or from Carcassonne. Moving a piano upstairs without a lift? Get a free written quote in English.'
      : 'Déménageur à Limoux (11300) : appartement, maison, piano à monter sans ascenseur. Trajets vers ou depuis Carcassonne et devis gratuit par écrit.',
    intro: en
      ? `Moving from a town-centre flat to a house with a garden? Our team is based in Carcassonne, about ${distance} km away. We cover moves within Limoux and between the two towns in either direction.`
      : `Vous quittez un appartement du centre pour une maison avec jardin ? Notre équipe de Carcassonne, à environ ${distance} km, assure les déménagements dans Limoux ainsi que les trajets aller et retour entre les deux villes.`,
    flatTitle: en ? 'Moving flat in the town centre' : 'Déménager un appartement en centre-ville',
    flatText: en
      ? 'Moving near Place de la République? Tell us which floor you’re on and where the van can stop. For a piano, a photo of the tightest turn helps us check the route from the street to your flat.'
      : 'Près de la place de la République, indiquez l’étage et où le camion peut s’arrêter. Pour un piano, une photo du virage le plus serré nous aide à vérifier le passage jusqu’à votre appartement.',
    flatGuide: localizeNavLink('/services/transport-piano/', 'Préparer le transport d’un piano', 'Plan a piano move', en ? 'en' : 'fr'),
    houseTitle: en ? 'Moving house in Limoux' : 'Déménager une maison à Limoux',
    houseText: en
      ? 'Include garden furniture, tools and the contents of the cellar. Is there a separate way out to the garden? For a heavy safe, that route may avoid the indoor stairs.'
      : 'Ajoutez à votre inventaire le salon de jardin, les outils et le contenu de la cave. Une porte donne sur le jardin ? Pour sortir un coffre-fort, cet accès peut éviter l’escalier intérieur.',
    houseGuide: localizeNavLink(PIANOPLAN_PATHS.safe.fr, 'Prévoir la sortie d’un coffre-fort', 'Plan a safe move from a cellar', en ? 'en' : 'fr'),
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
      { q: 'Can you take just a piano upstairs in Limoux without a lift?', a: 'Yes, you can ask for the stair move alone. Tell us whether it’s an upright or a grand, its dimensions, the number of steps and the size of the landings. Our stair climber is rated for up to 600 kg, but we need to check each turn before confirming the job.' },
      { q: 'Can you move me from Carcassonne to Limoux as well?', a: 'Yes. We cover both directions and moves within Limoux. Tell us when you get the keys so we can check the loading and delivery times before confirming a date.' },
      { q: 'Can I get a quote without knowing the volume?', a: 'Yes. List the main pieces of furniture and roughly how many boxes you have. If a wardrobe needs taking apart or the stairs are tight, mention that too.' },
      { q: 'What if I only need a few pieces of furniture moved?', a: 'Select “Furniture transport or delivery” in the form. Include the dimensions of each item, the floors and where we can park at both addresses.' },
    ] : [
      { q: 'Pouvez-vous monter un piano sans ascenseur à Limoux, sans autre meuble à déplacer ?', a: 'Oui, vous pouvez demander uniquement la montée. Précisez le type de piano (droit ou à queue), ses dimensions, le nombre de marches et la taille des paliers. Notre monte-escalier peut porter jusqu’à 600 kg, mais nous vérifions chaque virage avant de confirmer le passage.' },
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
      ? 'Moving house or flat in Castelnaudary or to Carcassonne? Get a free quote in English for your move or for taking an American-style fridge upstairs.'
      : 'Déménagement à Castelnaudary (11400) : maison, appartement ou trajet vers Carcassonne. Devis gratuit aussi pour monter un frigo américain à l’étage.',
    intro: en
      ? `A flat by the Grand Bassin or a house in the Lauragais? Our team is based in Carcassonne, about ${distance} km away. We handle moves within Castelnaudary and between the two towns in either direction.`
      : `Un appartement près du Grand Bassin ou une maison dans le Lauragais ? Notre équipe, basée à Carcassonne à environ ${distance} km, assure les déménagements à Castelnaudary et les trajets entre les deux villes dans les deux sens.`,
    flatTitle: en ? 'A flat in the historic centre' : 'Un appartement dans le centre historique',
    flatText: en
      ? 'Is there a courtyard between the street and your flat? Tell us the distance and floor. If a shop only delivers to the kerb, we can quote for taking your fridge from there to the kitchen.'
      : 'L’entrée est au fond d’une cour ? Indiquez la distance depuis la rue et l’étage. Si le magasin livre sur le trottoir, nous pouvons chiffrer le passage du réfrigérateur jusqu’à la cuisine.',
    flatGuide: localizeNavLink(PIANOPLAN_PATHS.fridge.fr, 'Monter un frigo américain à l’étage', 'Taking an American-style fridge upstairs', en ? 'en' : 'fr'),
    houseTitle: en ? 'A house in the Lauragais' : 'Une maison dans le Lauragais',
    houseText: en
      ? 'Include the workbench in the garage and the freezer in the outbuilding. Moving a cast-iron stove as well? Let us know its weight, whether it’s already disconnected and how close the van can get.'
      : 'Comptez aussi l’établi du garage et le congélateur de la remise. Vous emportez un poêle en fonte ? Indiquez son poids, s’il est déjà déconnecté du conduit et jusqu’où le camion peut avancer.',
    houseGuide: localizeNavLink(PIANOPLAN_PATHS.stove.fr, 'Préparer le transport d’un poêle ou d’un insert', 'Moving a stove or fireplace insert', en ? 'en' : 'fr'),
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
      { q: 'My American-style fridge won’t fit in the lift. Can you take it upstairs in Castelnaudary?', a: 'Before delivery, tell us the model or dimensions and the clear width between the handrail and the wall. You can send photos of the turns separately by WhatsApp or email. Once we’ve checked the route to your kitchen, we can quote for taking it upstairs alone or include collection from the shop.' },
      { q: 'Can I get a quote for a move to Toulouse or Castres?', a: 'Yes. Enter the two towns yourself instead of choosing a preset route. Add your preferred date, furniture list and access details for both addresses so we can price the journey.' },
    ] : [
      { q: 'Déménagez-vous aussi de Carcassonne à Castelnaudary ?', a: 'Oui. Choisissez « Carcassonne → Castelnaudary » dans le formulaire. Si vous récupérez les clés le jour du déménagement, précisez à partir de quelle heure vous pourrez entrer.' },
      { q: 'Et si je change simplement de rue à Castelnaudary ?', a: 'Choisissez « Dans Castelnaudary ». Même sur un trajet court, indiquez les étages, les ascenseurs et le stationnement aux deux adresses. Une liste des meubles et un nombre approximatif de cartons suffisent pour commencer.' },
      { q: 'Mon frigo américain ne rentre pas dans l’ascenseur à Castelnaudary. Que faire ?', a: 'Avant la livraison, indiquez le modèle ou les dimensions et la largeur libre entre la rampe et le mur. Vous pouvez envoyer les photos des virages séparément par WhatsApp ou par e-mail. Après vérification du passage jusqu’à la cuisine, nous chiffrons la montée seule ou le retrait en magasin avec livraison à l’étage.' },
      { q: 'Comment obtenir un devis pour Toulouse ou Castres ?', a: 'Saisissez directement les deux villes dans le formulaire sans choisir de trajet prédéfini. Ajoutez la date souhaitée, les meubles à transporter et les accès aux deux adresses pour que nous puissions chiffrer le déplacement.' },
    ],
  };
}

export const localMovePages = { limoux, castelnaudary };
