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
  description: string;
  publishedAt: string;
  updatedAt?: string;
  origin: string;
  destination?: string;
  moveType: string;
  volumeM3?: number;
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
  english?: Pick<Realisation, 'slug' | 'title' | 'description' | 'moveType' | 'services' | 'constraints' | 'response' | 'images' | 'outcome' | 'serviceLink'>;
}

const photo = (name: string, alt: string, caption: string): RealisationImage => ({
  src: `/images/realisations/ginoles/${name}-1080.webp`, smallSrc: `/images/realisations/ginoles/${name}-480.webp`,
  width: 1080, height: 1440, alt, caption,
});

export const REALISATIONS: Realisation[] = [{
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

