import { CITIES } from './cities.ts';
import { housingPrices } from './removalPrices.ts';
import { quoteVolume } from '../scripts/quote-project.ts';
import type { ServiceId } from './serviceDirectory.ts';

// The short form has fewer choices than the navigation. Keep the existing
// Netlify values separate from the public labels and the landing-page URLs.
export const QUOTE_SERVICES = [
  { id: 'local', value: 'demenagement-local', fr: 'Déménagement local (≤ 50 km)', en: 'Local removal (up to 50 km)' },
  { id: 'distance', value: 'demenagement-longue-distance', fr: 'Déménagement longue distance', en: 'Long-distance removal in France' },
  { id: 'international', value: 'demenagement-international', fr: 'Déménagement international', en: 'International removal' },
  { id: 'furniture', value: 'transport-meubles', fr: 'Transport de meubles', en: 'Furniture transport or delivery' },
  { id: 'marketplace', value: 'livraison-leboncoin-carcassonne', fr: 'Retrait Leboncoin / achat d’occasion', en: 'Marketplace / private-seller collection' },
  { id: 'storage', value: 'transport-box-stockage-carcassonne', fr: 'Transport vers / depuis un box', en: 'Transport to or from a storage unit' },
  { id: 'student', value: 'transport-etudiant-carcassonne', fr: 'Déménagement étudiant', en: 'Student move' },
  { id: 'piano', value: 'transport-piano', fr: 'Transport de piano', en: 'Piano transport' },
  { id: 'heavy', value: 'objet-lourd', fr: 'Transport d’un objet lourd (frigo, poêle, équipement…)', en: 'Moving a heavy item (fridge, stove, equipment…)' },
  { id: 'bulky', value: 'evacuation-dechets-metaux', fr: 'Évacuation déchets / métaux', en: 'Bulky item removal' },
  { id: 'logistics', value: 'mission-logistique', fr: 'Mission logistique longue distance sur mesure', en: 'Bespoke long-distance logistics assistance' },
] as const satisfies readonly { id: ServiceId; value: string; fr: string; en: string }[];

export const QUOTE_SERVICE_PARAMS = QUOTE_SERVICES.map(service => service.value);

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
  if (towns.length !== 1) return null;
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

// Keep the existing transport-meubles submission value. Urgency identifies
// the request, not the contents of the van. Never forward a free-form source.
export function urgentQuote(params: URLSearchParams) {
  if (params.get('urgent') !== '1' || params.getAll('urgent').length !== 1) return null;
  const source = params.get('source');
  return {
    source: source === 'landing-urgent' || source === 'landing-objet-oublie' ? source : null,
    local: params.get('distance') === 'local',
  };
}

// Enrich the submitted form, never the editable draft. A retry or a language
// switch must not paste a second generated line into the customer's notes.
export function setUrgentMessage(data: FormData) {
  if (!data.has('urgent_deadline')) return;
  const deadline = String(data.get('urgent_deadline') ?? '').trim();
  const message = String(data.get('message') ?? '');
  data.delete('urgent_deadline');
  data.set('request_context', 'transport-urgent-local');
  data.set('message', [
    deadline ? `Urgent transport · Deadline: ${deadline}` : 'Urgent transport',
    message,
  ].filter(Boolean).join('\n'));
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
  const tool = source.get('source');
  if (tool === 'calculateur-volume-visuel' || tool === 'calculateur-cartons') {
    safe.set('source', tool);
    const keys = tool === 'calculateur-volume-visuel'
      ? ['volume'] : ['cartons_total', 'cartons_petits', 'cartons_grands', 'cartons_livres'];
    for (const key of keys) {
      const n = source.get(key);
      const valid = key === 'volume' ? quoteVolume(n) : n && /^\d{1,3}$/.test(n) && Number(n) <= 500;
      if (n && valid) safe.set(key, n);
    }
    // Marker only: the actual inventory stays in this tab, never in the link.
    if (tool === 'calculateur-volume-visuel' && source.get('inventaire') === '1') safe.set('inventaire', '1');
  } else if (price) {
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
  const urgent = urgentQuote(source);
  if (urgent && safe.get('service') !== 'objet-lourd') {
    safe.set('urgent', '1');
    if (urgent.source && !safe.has('source')) safe.set('source', urgent.source);
    if (urgent.local) safe.set('distance', 'local');
    return `${destination}?${safe}${english ? '#devis-wizard-title' : '#quote'}`;
  }
  const query = safe.toString();
  return query ? `${destination}?${query}` : destination;
}
