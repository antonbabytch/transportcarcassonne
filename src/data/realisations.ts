/**
 * Source unique des réalisations publiées.
 *
 * Règles éditoriales :
 * - ne jamais publier d'adresse précise ni de nom complet de client ;
 * - obtenir l'accord du client pour le texte ET pour chaque photo ;
 * - ne renseigner que des données vérifiables (volume, durée, équipe, services) ;
 * - passer `status` à `published` uniquement quand les deux consentements sont vrais.
 */

export type RealisationStatus = 'draft' | 'published';

export interface RealisationImage {
  src: string;
  smallSrc?: string;
  alt: string;
  width: number;
  height: number;
  caption?: string;
}

export function storyPhoto(image: RealisationImage) {
  const { src, width, height, alt, smallSrc } = image;
  const srcset = smallSrc ? `${smallSrc} 480w, ${src} ${width}w` : undefined;
  return { src, srcset, width, height, alt };
}

export interface RealisationReview {
  /** Extrait fidèle, jamais réécrit pour en modifier le sens. */
  quote: string;
  /** Prénom ou initiales uniquement, selon l'accord donné. */
  attribution: string;
  sourceLabel?: string;
  sourceUrl?: string;
}

export interface Realisation {
  slug: string;
  status: RealisationStatus;
  title: string;
  shortTitle?: string;
  description: string;
  publishedAt: string;
  updatedAt?: string;
  origin: string;
  destination?: string;
  moveType: string;
  housing?: 'apartment' | 'house';
  volumeM3?: number;
  vehicleCapacityM3?: number;
  clip?: { src: string; caption: { fr: string; en: string } };
  durationLabel?: string;
  teamSize?: number;
  services: string[];
  constraints: string[];
  response: string[];
  images: RealisationImage[];
  review?: RealisationReview;
  /** Accord explicite pour publier le récit sans données personnelles. */
  clientPublicationConsent: boolean;
  /** Accord explicite pour toutes les images listées ci-dessus. */
  imagePublicationConsent: boolean;
  featured?: boolean;
  serviceLink?: { href: string; label: string };
  outcome?: string;
  english?: Pick<Realisation, 'slug' | 'title' | 'shortTitle' | 'description' | 'moveType' | 'services' | 'constraints' | 'response' | 'images' | 'outcome' | 'serviceLink'>;
}

const photo = (name: string, alt: string, caption: string): RealisationImage => ({
  src: `/images/realisations/ginoles/${name}-1080.webp`, smallSrc: `/images/realisations/ginoles/${name}-480.webp`,
  width: 1080, height: 1440, alt, caption,
});

const houseImage = (key: 'camion' | 'mobilier', alt: string, caption: string): RealisationImage => ({
  src: `/images/realisations/moussoulens/${key}-800.webp`, smallSrc: `/images/realisations/moussoulens/${key}-480.webp`,
  width: 800, height: key === 'camion' ? 1041 : 1413, alt, caption,
});

const flatImage = (key: string, alt: string, caption: string): RealisationImage => ({
  src: `/images/realisations/appartement-carcassonne/${key}-720.webp`, smallSrc: `/images/realisations/appartement-carcassonne/${key}-480.webp`,
  width: 720, height: 960, alt, caption,
});

export const REALISATIONS: Realisation[] = [{
  slug: 'demenagement-appartement-carcassonne-sans-ascenseur', status: 'published', publishedAt: '2026-12-12',
  origin: 'Carcassonne', featured: true, clientPublicationConsent: true, imagePublicationConsent: true,
  title: 'À Carcassonne, d’un box à un appartement au 5ᵉ étage',
  shortTitle: 'Appartement au 5ᵉ sans ascenseur',
  moveType: 'Déménagement d’appartement',
  housing: 'apartment',
  description: 'À Carcassonne, notre équipe a déménagé environ 200 cartons depuis un box de stockage vers un appartement au cinquième étage, sans ascenseur.',
  services: ['Enlèvement des cartons au box', 'Transport et portage à l’étage'],
  constraints: ['À l’arrivée, le fourgon pouvait amener les cartons au pied de l’immeuble, mais pas au seuil du logement : cinq étages les séparaient, sans ascenseur.'],
  response: ['Nous avons récupéré les affaires au box, puis déchargé les cartons près de l’entrée de l’immeuble. Notre équipe a porté chaque carton à la main par l’escalier.'],
  outcome: 'Environ 200 cartons ont ainsi rejoint l’appartement de notre cliente au cinquième étage.',
  images: [flatImage('fourgon', 'Cartons empilés dans le fourgon ouvert à Carcassonne', 'Une partie des cartons à décharger au pied de l’immeuble.'), flatImage('palier', 'Cartons sur un palier, près de la rampe d’escalier', 'Du fourgon à l’appartement, le trajet se poursuit par l’escalier.')],
  serviceLink: { href: '/demenagement-appartement-carcassonne/', label: 'Préparer mon déménagement d’appartement' },
  english: {
    slug: 'carcassonne-fifth-floor-flat-move', moveType: 'Flat removal',
    title: 'From a storage unit to a fifth-floor flat in Carcassonne',
    shortTitle: 'Fifth-floor flat with no lift',
    description: 'Our team moved around 200 boxes from a storage unit in Carcassonne to a fifth-floor flat. With no lift in the building, we carried every box upstairs.',
    services: ['Collection from storage', 'Transport and carrying boxes upstairs'],
    constraints: ['At the destination, the van could get the boxes to the building entrance. The flat was five floors above it, with no lift.'],
    response: ['We collected the belongings from storage and unloaded the boxes by the entrance. From there our team carried each box upstairs by hand.'],
    outcome: 'Around 200 boxes made it from the storage unit to our customer’s fifth-floor flat.',
    images: [flatImage('fourgon', 'Moving boxes stacked inside the open van in Carcassonne', 'Some of the boxes ready to unload outside the building.'), flatImage('palier', 'Boxes on a landing next to the stair rail', 'The stairs were the only way up to the flat.')],
    serviceLink: { href: '/en/flat-removals-carcassonne/', label: 'Plan my flat move' },
  },
}, {
  slug: 'demenagement-maison-moussoulens-grazailles', status: 'published', publishedAt: '2026-12-12',
  origin: 'Moussoulens', destination: 'Grazailles, Carcassonne', vehicleCapacityM3: 50, featured: true,
  clientPublicationConsent: true, imagePublicationConsent: true,
  title: 'Déménagement d’une maison de Moussoulens à Grazailles',
  shortTitle: 'Maison de Moussoulens à Grazailles',
  moveType: 'Déménagement de maison',
  housing: 'house',
  description: 'Pour vider une grande maison à Moussoulens, nous avons utilisé un camion d’une capacité de 50 m³. Destination : le quartier de Grazailles, à Carcassonne.',
  services: ['Chargement du mobilier et des cartons', 'Manutention d’un appareil de jeu', 'Transport jusqu’à Grazailles'],
  constraints: ['Il fallait vider toute la maison. L’accès du camion et le stationnement étaient difficiles.', 'Dans la remise, un lourd appareil de jeu se trouvait en hauteur.'],
  response: ['Nous avons descendu l’appareil avant de le charger. Le fauteuil rouge, les chaises en bois et le coffre bleu visibles sur les photos faisaient aussi partie du déménagement.'],
  outcome: 'La maison a été entièrement vidée. Toutes les affaires, y compris l’appareil de jeu, sont arrivées à Grazailles sans dommage.',
  images: [houseImage('mobilier', 'Fauteuil rouge, chaises et meubles en bois dans le camion', 'Une partie du mobilier de la maison de Moussoulens.'), houseImage('camion', 'Vue depuis le hayon : diable, coffre bleu et couvertures', 'Le chargement vu depuis l’arrière du camion.')],
  clip: { src: '/video/realisations/moussoulens-chargement.mp4', caption: { fr: 'Le chargement à bord du camion (extrait sans son).', en: 'A look inside the loaded truck (silent clip).' } },
  serviceLink: { href: '/demenagement-maison-carcassonne/', label: 'Préparer un déménagement de maison à Carcassonne' },
  english: {
    slug: 'house-move-moussoulens-grazailles', moveType: 'House removal',
    title: 'Moving a house from Moussoulens to Grazailles in Carcassonne',
    shortTitle: 'House move from Moussoulens to Grazailles',
    description: 'We used a truck with a capacity of 50 m³ to move the contents of a large house in Moussoulens to Grazailles, a neighbourhood in Carcassonne.',
    services: ['Loading furniture and boxes', 'Handling a heavy games machine', 'Transport to Grazailles'],
    constraints: ['Getting the truck to the property was difficult, and so was finding a place to park.', 'A heavy games machine was stored up high in an outbuilding.'],
    response: ['We brought the machine down before loading it. The red armchair, wooden chairs and blue chest in the photos were also part of the move.'],
    outcome: 'We emptied the entire house. Everything, including the games machine, arrived in Grazailles undamaged.',
    images: [houseImage('mobilier', 'Red armchair, chairs and wooden furniture inside the truck', 'Some of the furniture from the house in Moussoulens.'), houseImage('camion', 'Sack truck, blue chest and blankets seen from the tail lift', 'The load seen from the rear of the truck.')],
    serviceLink: { href: '/en/house-removals-carcassonne/', label: 'Plan a house move in Carcassonne' },
  },
}, {
  slug: 'transport-piano-ginoles', status: 'published', publishedAt: '2026-12-08',
  origin: 'Ginoles (11500)', moveType: 'Transport de piano droit',
  clientPublicationConsent: true, imagePublicationConsent: true, featured: true,
  title: 'Un piano droit blanc au départ de Ginoles',
  description: 'À Ginoles (11500), nous avons chargé puis transporté un piano droit pour un client anglais. Voici le départ en images, du chargement à la protection de l’instrument.',
  services: ['Chargement du piano', 'Protection et arrimage', 'Transport de l’instrument'],
  constraints: ['Ce piano droit a une finition blanche. Il fallait protéger aussi bien ses côtés que la partie qui s’avance au-dessus du clavier.'],
  response: ['Une fois le piano chargé dans le fourgon, nous avons recouvert le meuble de couvertures de déménagement.', 'Sur la dernière photo, on distingue la sangle rouge qui passe par-dessus les couvertures : elle maintient le piano sans toucher directement sa finition.'],
  outcome: 'Notre client nous a fait savoir qu’il était très satisfait du transport.',
  serviceLink: { href: '/services/transport-piano/', label: 'Comment organisons-nous un transport de piano ?' },
  images: [
    photo('chargement-ginoles', 'Piano droit blanc visible par la porte du fourgon devant l’église de Ginoles', 'À Ginoles, le piano vient d’être chargé. On l’aperçoit par la porte latérale du fourgon.'),
    photo('piano-droit-blanc', 'Vue de face du piano blanc dans le fourgon, avec ses trois pédales', 'Avant la pose des couvertures, on voit le meuble et le clavier fermé.'),
    photo('protection-piano', 'Piano recouvert de couvertures matelassées et maintenu par une sangle rouge', 'Le même piano, protégé et arrimé pour le trajet.'),
  ],
  english: {
    slug: 'upright-piano-move-ginoles', moveType: 'Upright piano transport', title: 'Moving a white upright piano from Ginoles',
    description: 'We collected a white upright piano in Ginoles (11500) for an English client. These photos show the instrument in the van, first uncovered and then ready for the journey.',
    services: ['Loading the piano', 'Padding and securing it', 'Transporting the instrument'],
    constraints: ['The piano had a white finish. Both the sides of the cabinet and the section projecting over the keyboard needed protection.'],
    response: ['Once the piano was in the van, we covered the cabinet with padded moving blankets.', 'In the last photo you can see the red strap running over the blankets. It holds the piano in place without rubbing directly against the finish.'],
    outcome: 'Our client let us know that he was very happy with the move.',
    serviceLink: { href: '/en/piano-moving-carcassonne/', label: 'How do we organise a piano move?' },
    images: [
      photo('chargement-ginoles', 'White upright piano seen through the van door outside the church in Ginoles', 'Collection in Ginoles: the piano is on board, visible through the side door.'),
      photo('piano-droit-blanc', 'Front view of the white piano in the van, showing its three pedals', 'The cabinet and the closed keyboard lid before we added the blankets.'),
      photo('protection-piano', 'Piano covered in padded moving blankets with a red strap across them', 'The same piano, padded and secured for the journey.'),
    ],
  },
}];

export const getPublishedRealisations = () =>
  REALISATIONS.filter(
    (item) =>
      item.status === 'published' &&
      item.clientPublicationConsent &&
      (item.images.length === 0 || item.imagePublicationConsent),
  );

export function getWorkStories(lang: 'fr' | 'en') {
  return getPublishedRealisations().flatMap(item =>
    lang === 'fr' ? [item] : item.english ? [{ ...item, ...item.english }] : []);
}
export const workStoryPath = (slug: string, lang: 'fr' | 'en') =>
  `${lang === 'en' ? '/en/our-work' : '/realisations'}/${slug}/`;

export function getLocalMoveStories(lang: 'fr' | 'en') {
  const published = getWorkStories(lang);
  const forHousing = (housing: NonNullable<Realisation['housing']>) => published
    .filter(story => story.housing === housing)
    .map(story => ({ ...story, href: workStoryPath(story.slug, lang) }));
  return { apartment: forHousing('apartment'), house: forHousing('house') };
}

