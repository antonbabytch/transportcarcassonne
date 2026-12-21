import type { HandlingItem } from './handlingServices';

type Translation = Record<'fr' | 'en', string>;

function photo(name: string, width: number, height: number, alt: Translation, caption: Translation) {
  const base = `/images/equipement/pianoplan-${name}`;
  const src = `${base}-${width}.webp`;
  return {
    image: { src, srcset: `${base}-512.webp 512w, ${src} ${width}w`, width, height },
    alt, caption,
  };
}

export const safe = photo('coffre-fort-entree', 1024, 663, {
  fr: 'Coffre-fort sanglé sur un Pianoplan au passage de la porte d’entrée',
  en: 'Safe strapped to a Pianoplan as it passes through an entrance',
}, {
  fr: 'Exemple de passage de porte avec un coffre-fort sur Pianoplan.',
  en: 'Example of a safe passing through a doorway on a Pianoplan.',
});

export const stairs = photo('piano-protege-escalier', 1024, 785, {
  fr: 'Piano protégé et sanglé sur un Pianoplan dans un escalier intérieur',
  en: 'A padded piano strapped to a Pianoplan on an indoor staircase',
}, {
  fr: 'Le Pianoplan en escalier, ici avec un piano sous protection.',
  en: 'The Pianoplan on stairs, shown here carrying a padded piano.',
});

export const upright = photo('piano-droit-exterieur', 768, 666, {
  fr: 'Piano droit sur un Pianoplan guidé dans un escalier extérieur',
  en: 'An upright piano on a Pianoplan being guided along outdoor steps',
}, {
  fr: 'Exemple de transport d’un piano droit sur des marches extérieures.',
  en: 'Example of moving an upright piano on outdoor steps.',
});

export const handling = photo('manutention-pianos', 1024, 530, {
  fr: 'Un piano sur Pianoplan et un second sur un chariot dans un local',
  en: 'One piano on a Pianoplan and another on a trolley indoors',
}, {
  fr: 'Exemple de manutention sur site : déplacement de pianos dans un local.',
  en: 'Example of on-site handling: moving pianos inside a building.',
});

// Show the relevant constraint (doorway or stairs), not a claim about a specific job.
export const servicePhotos = {
  safe: { hero: safe, detail: stairs },
  fridge: {
    hero: { ...safe, caption: {
      fr: 'Pour un frigo comme pour le coffre-fort illustré ici, nous vérifions la largeur de passage de chaque porte.',
      en: 'For a fridge, as for the safe shown here, we check the clear width of every doorway.',
    } },
    detail: stairs,
  },
  stove: {
    hero: { ...stairs, caption: {
      fr: 'Pour un poêle comme pour le piano illustré ici, nous vérifions la place pour tourner sur le palier.',
      en: 'For a stove, as for the piano shown here, we check there’s room to turn on the landing.',
    } },
    detail: safe,
  },
  professional: { hero: handling, detail: safe },
} satisfies Record<HandlingItem, { hero: ReturnType<typeof photo>; detail: ReturnType<typeof photo> }>;
