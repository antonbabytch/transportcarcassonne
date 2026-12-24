import { CITIES } from './cities.ts';
import { housingPrices } from './removalPrices.ts';

export const QUOTE_SERVICE_PARAMS = [
  'demenagement-local',
  'demenagement-longue-distance',
  'demenagement-international',
  'transport-meubles',
  'livraison-leboncoin-carcassonne',
  'transport-box-stockage-carcassonne',
  'transport-etudiant-carcassonne',
  'transport-piano',
  'objet-lourd',
  'evacuation-dechets-metaux',
  'mission-logistique',
] as const;

export type QuoteServiceParam = typeof QUOTE_SERVICE_PARAMS[number];
export type QuoteBusinessContext = 'business';

const quoteServiceParams = new Set<string>(QUOTE_SERVICE_PARAMS);

export const HEAVY_ITEMS = [
  { id: 'safe', fr: 'Coffre-fort ou armoire forte', en: 'Safe or security cabinet' },
  { id: 'piano', fr: 'Piano droit, à queue ou numérique', en: 'Upright, grand or digital piano' },
  { id: 'stove', fr: 'Poêle ou insert', en: 'Stove or fireplace insert' },
  { id: 'fridge', fr: 'Frigo, frigo US, congélateur', en: 'Fridge (incl. US) or freezer' },
  { id: 'professional', fr: 'Matériel professionnel', en: 'Professional equipment' },
  { id: 'other', fr: 'Autre objet lourd', en: 'Other heavy item' },
] as const;

// Only public landing-page slugs may travel between languages, never a typed address.
export function getHeavyQuoteTown(params: URLSearchParams) {
  if (params.get('service') !== 'objet-lourd') return null;
  const towns = params.getAll('town');
  if (towns.length !== 1 || !['limoux', 'castelnaudary', 'lezignan-corbieres'].includes(towns[0])) return null;
  return CITIES.find(city => city.slug === towns[0]) ?? null;
}

function toSearchParams(search: string | URLSearchParams) {
  return typeof search === 'string'
    ? new URLSearchParams(search.startsWith('?') ? search.slice(1) : search)
    : search;
}

function normaliseQuotePath(pathname: string) {
  const clean = pathname.split(/[?#]/, 1)[0].replace(/^\/+|\/+$/g, '');
  return clean ? `/${clean}/` : '/';
}

export function getEnglishQuotePrefill(search: string | URLSearchParams = '') {
  const params = toSearchParams(search);
  const requestedService = params.get('service');
  const context: QuoteBusinessContext | null = params.get('context') === 'business' ? 'business' : null;
  const service = requestedService && quoteServiceParams.has(requestedService)
    ? requestedService as QuoteServiceParam
    : context === 'business' ? 'demenagement-local' : null;

  return { service, context };
}

export function resolveQuotePrefill(
  prefilledService: string,
  search: string | URLSearchParams,
  allowQueryPrefill: boolean,
) {
  if (prefilledService) return { service: prefilledService, context: null };
  return allowQueryPrefill ? getEnglishQuotePrefill(search) : { service: null, context: null };
}

// Only forward recognised calculator options, never customer-entered fields.
export function getPriceSelection(search: string | URLSearchParams) {
  const params = toSearchParams(search);
  const source = params.get('source');
  if (source !== 'calculateur-prix' && source !== 'tarifs') return null;
  const housing = housingPrices.find(row => row.id === params.get('logement'));
  const distance = params.get('distance');
  if (!housing || (distance !== 'local' && distance !== 'longue') || params.has('context')) return null;
  const service = distance === 'local' ? 'demenagement-local' : 'demenagement-longue-distance';
  if (params.has('service') && params.get('service') !== service) return null;
  return { source, housing, distance, service };
}

export function getQuoteLanguageSwitchPath(pathname: string, search: string | URLSearchParams = '') {
  const path = normaliseQuotePath(pathname);
  if (path !== '/devis/' && path !== '/en/quote/') return null;

  const english = path === '/en/quote/';
  const destination = english ? '/devis/' : '/en/quote/';
  const source = toSearchParams(search);
  const safe = new URLSearchParams();

  const price = getPriceSelection(source);
  if (price) {
    safe.set('source', price.source);
    safe.set('logement', price.housing.id);
    safe.set('distance', price.distance);
    if (!english) safe.set('service', price.service);
  } else if (english) {
    const prefill = getEnglishQuotePrefill(source);
    if (prefill.service) safe.set('service', prefill.service);
    if (prefill.context === 'business') safe.set('logement', 'bureau');
  } else {
    const requestedService = source.get('service');
    if (requestedService && quoteServiceParams.has(requestedService)) safe.set('service', requestedService);
    if (source.get('logement') === 'bureau') safe.set('context', 'business');
  }

  const item = source.get('item');
  if (safe.get('service') === 'objet-lourd' && item && HEAVY_ITEMS.some(entry => entry.id === item)) {
    safe.set('item', item);
  }
  const town = getHeavyQuoteTown(source);
  if (town) safe.set('town', town.slug);
  const query = safe.toString();
  return query ? `${destination}?${query}` : destination;
}
