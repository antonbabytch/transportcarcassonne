import { SERVICE_ROUTE_PAIRS } from './serviceDirectory.ts';
import { CITIES } from './cities.ts';
export { PIANOPLAN_PATHS } from './serviceDirectory.ts';
import { getPublishedRealisations, workStoryPath } from './realisations.ts';
import { getQuoteLanguageSwitchPath } from './quoteContext.ts';
export { QUOTE_SERVICE_PARAMS, getEnglishQuotePrefill, resolveQuotePrefill } from './quoteContext.ts';


export const UPPER_FLOOR_GUIDE = {
  fr: '/blog/monter-objet-lourd-5e-etage-sans-ascenseur/',
  en: '/en/blog/moving-heavy-item-fifth-floor-no-lift/',
} as const;

const ROUTES = [
  [UPPER_FLOOR_GUIDE.fr, UPPER_FLOOR_GUIDE.en],
  ...SERVICE_ROUTE_PAIRS,
  ...getPublishedRealisations().flatMap(item => item.english ? [[workStoryPath(item.slug, 'fr'), workStoryPath(item.english.slug, 'en')] as const] : []),
  ...CITIES.map(city => [city.fr, city.en] as const),
  ['/', '/en/'],
  ['/devis/', '/en/quote/'],
  ['/contact/', '/en/contact/'],
  ['/aide/', '/en/help/'],
  ['/tarifs/', '/en/removal-prices-carcassonne/'],
  ['/a-propos/', '/en/about-transport-carcassonne/'],
  ['/nos-garanties/', '/en/why-choose-us/'],
  ['/realisations/', '/en/our-work/'],
  ['/assurance-demenagement/', '/en/removal-insurance/'],
  ['/comment-ca-marche/', '/en/how-it-works/'],
  ['/formules/', '/en/removal-services-carcassonne/'],
  ['/outils-demenagement/', '/en/moving-tools/'],
  ['/calculateur-volume-demenagement/', '/en/moving-volume-calculator/'],
  ['/calculateur-cartons-demenagement/', '/en/moving-box-calculator/'],
  ['/checklist-demenagement/', '/en/moving-checklist/'],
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
