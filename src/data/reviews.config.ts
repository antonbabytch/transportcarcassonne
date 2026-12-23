import googleRating from './google-rating.json';

/**
 * Source unique des avis Google affichés sur le site.
 *
 * Règle structurée impérative — voir `docs/AVIS-CLIENTS.md` :
 * ces avis ne doivent JAMAIS être ajoutés aux données structurées sous
 * forme de `Review` ou `AggregateRating`. Google n'accorde pas de rich
 * result à une entreprise qui balise ses propres avis ou ceux repris
 * d'une plateforme tierce. Les avis restent du contenu affiché, rien de plus.
 *
 * Règles éditoriales :
 * - ne recopier que des avis réellement publiés sur la fiche Google ;
 * - ne jamais réécrire un avis pour en modifier le sens ;
 * - une coupe est signalée par « […] », jamais par une reformulation ;
 * - prénom ou initiales uniquement, jamais le nom complet ;
 * - ne pas trier pour n'afficher que les meilleurs si d'autres existent.
 */

/**
 * Lien officiel « Demander des avis » copié depuis le profil Google Business
 * avec le compte administrateur. Ne jamais le deviner à partir du nom.
 */
export const REVIEWS = {
  googleReviewUrl: 'https://g.page/r/CfkVxczuGs8VEBM/review',
} as const;

export const hasGoogleReviewUrl = REVIEWS.googleReviewUrl.startsWith('https://');

/** Lien public vers la fiche Google, pour vérifier les avis à la source. */
export const GOOGLE_PROFILE_URL = 'https://g.page/r/CfkVxczuGs8VEBM';

export const hasGoogleProfileUrl = GOOGLE_PROFILE_URL.startsWith('https://');

/**
 * Note moyenne et nombre d'avis issus du dernier snapshot Google validé.
 * `count: 0` masque toute mention chiffrée sur le site.
 *
 * La fonction Netlify quotidienne met à jour ces chiffres dans le navigateur,
 * et chaque nouvelle compilation rafraîchit ce snapshot de secours.
 */
export const GOOGLE_RATING = {
  average: googleRating.ratingValue,
  count: googleRating.reviewCount,
  updatedAt: googleRating.lastUpdated,
} as const;

export const hasGoogleRating = GOOGLE_RATING.count > 0 && GOOGLE_RATING.average > 0;

interface ReviewDetails {
  /** Prénom ou initiales, selon ce qui est affiché publiquement sur Google. */
  author: string;
  /** Note laissée par le client, de 1 à 5. */
  rating: 1 | 2 | 3 | 4 | 5;
  /** Mois affiché par Google, au format `YYYY-MM`. Google ne donne pas le jour. */
  month: string;
  /** Prestation concernée, si elle ressort clairement de l'avis. */
  service?: string;
}

interface ReviewText {
  quote: string;
  /** Suite intégrale, accessible en dépliant la carte. */
  continuation?: string;
}

export type ReviewPlacement = 'piano' | 'heavy-items' | 'apartment';

export interface GoogleReview extends ReviewDetails {
  placements?: ReviewPlacement[];
  originalLang: 'fr' | 'en';
  fr: ReviewText;
  en: ReviewText;
}

// Captures du propriétaire et fiche Google Maps : original et traduction Google.
export const GOOGLE_REVIEWS: GoogleReview[] = [
  {
    author: 'Andy B.',
    rating: 5,
    month: '2026-12',
    originalLang: 'en',
    placements: ['piano', 'heavy-items'],
    fr: {
      quote: "Andreiy et son équipe ont travaillé sans relâche pour ce déménagement particulièrement difficile. Ils ont dû composer avec des travaux routiers devant chez moi et un accès très limité. Ils ont travaillé sans relâche pour charger le tout, y compris le transport d'un poêle à granulés très lourd et d'un piano à queue.",
      continuation: "Ils possèdent un tracteur impressionnant, capable de déplacer des montagnes, et ils ont manipulé l'instrument sans problème. Leur tarif était très raisonnable. Pas bon marché, certes, mais tout à fait correct. Je n'aurais jamais pu m'en sortir sans eux. Ils ont ensuite dû tout transporter jusqu'à une maison de type villa où la plupart des meubles se trouvaient au premier étage, y compris le piano ! Grâce à leur ingéniosité, ils ont réussi à faire traverser le jardin détrempé au piano et à l'installer dans le salon sans l'abîmer, ni le piano ni quoi que ce soit d'autre ! J'espère ne plus jamais avoir à déménager.",
    },
    en: {
      quote: 'Andreiy and his team worked really hard on a very difficult move. They had to contend with roadworks outside my house and very limited access. They worked without a break to get loaded including moving a very heavy pellet burner and a baby grand piano.',
      continuation: 'They have an amazing tractor machine that can move a mountain I would think and handled the instrument without a problem. They were a very reasonable price. Not inexpensive but not unreasonable. I could never have done it without them. They then had to bring everything to a villa type house where most things were on the first floor including the piano!! Through ingenuity they got the piano over a wet garden and into the salon without any damage to it or anything else!! I hope I never have to move again.',
    },
  },
  {
    author: 'Valerie I.',
    rating: 5,
    month: '2026-11',
    originalLang: 'fr',
    placements: ['apartment'],
    fr: {
      quote: "Nous sommes très satisfaits de Transport Carcassonne Déménagement ! Toute l'équipe a été vraiment sympathique, souriante et professionnelle. Un déménagement réalisé rapidement et efficacement, avec une équipe dynamique qui n'a pas hésité à monter les meubles et les cartons aux étages.",
      continuation: 'Toujours de bonne humeur et avec beaucoup de gentillesse. Un grand merci à tous pour votre travail et votre efficacité ! Nous recommandons sans hésitation !',
    },
    en: {
      quote: "We are extremely satisfied with Transport Carcassonne Moving! The entire team was incredibly friendly, cheerful, and professional. The move was completed quickly and efficiently, with a dynamic team who didn't hesitate to carry the furniture and boxes upstairs.",
      continuation: 'They were always in good spirits and very kind. A huge thank you to everyone for your hard work and efficiency! We highly recommend them!',
    },
  },
];

// Avis de l'activité partenaire : jamais intégré à GOOGLE_REVIEWS ni à sa note.
// Attribution Débarras Carcassonne confirmée par le propriétaire.
export const PARTNER_REVIEW: ReviewDetails & { quote: string; continuation: string } = {
  author: 'Louis C.',
  rating: 5,
  month: '2026-09',
  quote: 'Un immense merci à Débarras Carcassonne !\nIntervention réalisée dans un appartement qui demandait énormément de travail, et le résultat est tout simplement impressionnant. Je ne reconnais plus les lieux.',
  continuation: 'Au-delà de la qualité du travail, j’ai surtout apprécié le professionnalisme, la disponibilité, la gentillesse et le sérieux du début à la fin. Communication parfaite, devis clair, travail efficace et soigné.\n\nOn sent vraiment quelqu’un qui prend son travail à cœur et qui cherche à rendre service à ses clients. C’est suffisamment rare pour être souligné.\n\nJe recommande sans aucune hésitation. Encore merci pour votre travail exceptionnel !',
};

export const hasGoogleReviews = GOOGLE_REVIEWS.length > 0;
