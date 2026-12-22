import { ADDITIONAL_SERVICES } from './additionalServices.ts';
import { getPublishedRealisations, workStoryPath } from './realisations.ts';
import { getQuoteLanguageSwitchPath } from './quoteContext.ts';
export { QUOTE_SERVICE_PARAMS, getEnglishQuotePrefill, resolveQuotePrefill } from './quoteContext.ts';

export const PIANOPLAN_PATHS = {
  safe: { fr: '/transport-coffre-fort-carcassonne/', en: '/en/safe-moving-carcassonne/' },
  stove: { fr: '/transport-poele-bois-insert/', en: '/en/stove-fireplace-insert-moving/' },
  fridge: { fr: '/monter-frigo-americain-escalier/', en: '/en/american-fridge-stairs/' },
  professional: { fr: '/manutention-materiel-professionnel/', en: '/en/heavy-equipment-handling/' },
} as const;

export const UPPER_FLOOR_GUIDE = {
  fr: '/blog/monter-objet-lourd-5e-etage-sans-ascenseur/',
  en: '/en/blog/moving-heavy-item-fifth-floor-no-lift/',
} as const;

const ROUTES = [
  [UPPER_FLOOR_GUIDE.fr, UPPER_FLOOR_GUIDE.en],
  ...Object.values(PIANOPLAN_PATHS).map(({ fr, en }) => [fr, en] as const),
  ...getPublishedRealisations().flatMap(item => item.english ? [[workStoryPath(item.slug, 'fr'), workStoryPath(item.english.slug, 'en')] as const] : []),
  ...ADDITIONAL_SERVICES.map(service => [`/${service.slug}/`, `/en/${service.englishSlug}/`] as const),
  ['/', '/en/'],
  ['/devis/', '/en/quote/'],
  ['/contact/', '/en/contact/'],
  ['/aide/', '/en/help/'],
  ['/tarifs/', '/en/removal-prices-carcassonne/'],
  ['/a-propos/', '/en/about-transport-carcassonne/'],
  ['/nos-garanties/', '/en/why-choose-us/'],
  ['/realisations/', '/en/our-work/'],
  ['/monte-escalier-pianoplan-carcassonne/', '/en/pianoplan-stair-climber-carcassonne/'],
  ['/assurance-demenagement/', '/en/removal-insurance/'],
  ['/comment-ca-marche/', '/en/how-it-works/'],
  ['/formules/', '/en/removal-services-carcassonne/'],
  ['/petit-demenagement/', '/en/small-removals-carcassonne/'],
  ['/transport-urgent-carcassonne/', '/en/urgent-transport-carcassonne/'],
  ['/livraison-meubles-magasins-carcassonne/', '/en/furniture-delivery-carcassonne/'],
  ['/demenagement-entreprise-carcassonne/', '/en/office-removals-carcassonne/'],
  ['/demenagement-senior-carcassonne/', '/en/senior-removals-carcassonne/'],
  ['/emballage-cartons-carcassonne/', '/en/packing-service-carcassonne/'],
  ['/mission-logistique-longue-distance/', '/en/long-distance-logistics-assistance/'],
  ['/services/demenagement-local/', '/en/local-removals-carcassonne/'],
  ['/services/demenagement-longue-distance/', '/en/long-distance-removals-france/'],
  ['/services/demenagement-international/', '/en/international-removals-carcassonne/'],
  ['/services/transport-meubles/', '/en/furniture-transport-carcassonne/'],
  ['/services/transport-piano/', '/en/piano-moving-carcassonne/'],
  ['/services/evacuation-dechets-metaux/', '/en/bulky-item-removal-carcassonne/'],
  ['/demenagement-carcassonne/', '/en/removals-carcassonne/'],
  ['/demenagement-trebes/', '/en/removals-trebes/'],
  ['/demenagement-limoux/', '/en/removals-limoux/'],
  ['/demenagement-castelnaudary/', '/en/removals-castelnaudary/'],
  ['/demenagement-narbonne/', '/en/removals-narbonne/'],
  ['/demenagement-lezignan-corbieres/', '/en/removals-lezignan-corbieres/'],
  ['/demenagement-bram/', '/en/removals-bram/'],
  ['/demenagement-capendu/', '/en/removals-capendu/'],
  ['/demenagement-pezens/', '/en/removals-pezens/'],
  ['/demenagement-alzonne/', '/en/removals-alzonne/'],
  ['/blog/', '/en/blog/'],
] as const;

function normalise(pathname: string) {
  const clean = pathname.split(/[?#]/, 1)[0].replace(/^\/+|\/+$/g, '');
  return clean ? `/${clean}/` : '/';
}

const frenchToEnglish = new Map<string, string>(ROUTES.map(([fr, en]) => [fr, en]));
const englishToFrench = new Map<string, string>(ROUTES.map(([fr, en]) => [en, fr]));
export function getLanguageAlternates(pathname: string) {
  const path = normalise(pathname);
  if (path.startsWith('/en/')) {
    const french = englishToFrench.get(path);
    return french ? { french, english: path } : null;
  }

  const english = frenchToEnglish.get(path);
  return english ? { french: path, english } : null;
}

export function getLanguageSwitchPath(pathname: string, search: string | URLSearchParams = '') {
  const quoteSwitch = getQuoteLanguageSwitchPath(pathname, search);
  if (quoteSwitch) return quoteSwitch;
  const alternatives = getLanguageAlternates(pathname);
  if (!alternatives) return null;
  const path = normalise(pathname);
  const english = path.startsWith('/en/');
  return english ? alternatives.french : alternatives.english;
}

export function localizeNavLink(href: string, french: string, english: string, lang: 'fr' | 'en') {
  const translated = lang === 'en' ? frenchToEnglish.get(normalise(href)) : undefined;
  return {
    href: translated ?? href,
    label: lang === 'fr' ? french : translated ? english : `${english} (FR)`,
    hreflang: lang === 'en' ? translated ? 'en-GB' : 'fr-FR' : undefined,
  };
}

export const EN_SERVICE_NAMES = {
  'demenagement-local': 'Local removals',
  'demenagement-longue-distance': 'Long-distance removals',
  'demenagement-international': 'International removals',
  'transport-meubles': 'Furniture transport',
  'transport-piano': 'Piano and heavy items',
  'evacuation-dechets-metaux': 'Bulky and metal item removal',
} as const;
