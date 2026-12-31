import { ADDITIONAL_SERVICES } from './additionalServices.ts';
import { SERVICES } from './services.ts';

type Language = 'fr' | 'en';

function page<T extends string | null>(fr: string, en: T, french: string, english: string) {
  return { paths: { fr, en }, labels: { fr: french, en: english } };
}

function core(slug: typeof SERVICES[number]['slug'], french: string, english: string) {
  const service = SERVICES.find(item => item.slug === slug)!;
  return page(`/services/${slug}/`, `/en/${service.englishSlug}/`, french, english);
}

function extra(slug: string, french: string, english: string) {
  const service = ADDITIONAL_SERVICES.find(item => item.slug === slug);
  if (!service) throw new Error(`Unknown additional service: ${slug}`);
  return page(`/${slug}/`, `/en/${service.englishSlug}/`, french, english);
}

// Keep route pairs and short navigation labels together. A null translation
// is a French-only service, never an alternate for a loosely related EN page.
const services = {
  flat: page('/demenagement-appartement-carcassonne/', '/en/flat-removals-carcassonne/', 'Appartement', 'Flat removals'),
  house: page('/demenagement-maison-carcassonne/', '/en/house-removals-carcassonne/', 'Maison', 'House removals'),
  small: page('/petit-demenagement/', '/en/small-removals-carcassonne/', 'Petit déménagement', 'Small moves'),
  office: page('/demenagement-entreprise-carcassonne/', '/en/office-removals-carcassonne/', 'Bureaux et entreprises', 'Office moves'),
  student: extra('transport-etudiant-carcassonne', 'Déménagement étudiant', 'Student moves'),
  senior: page('/demenagement-senior-carcassonne/', '/en/senior-removals-carcassonne/', 'Déménagement senior', 'Removals for seniors'),
  local: core('demenagement-local', 'Déménagement local', 'Local removals'),
  distance: core('demenagement-longue-distance', 'Longue distance', 'Long-distance moves'),
  international: core('demenagement-international', 'International', 'International moves'),
  packing: page('/emballage-cartons-carcassonne/', '/en/packing-service-carcassonne/', 'Emballage et cartons', 'Packing and boxes'),
  furniture: core('transport-meubles', 'Transport de meubles', 'Furniture transport'),
  shop: page('/livraison-meubles-magasins-carcassonne/', '/en/furniture-delivery-carcassonne/', 'Retrait en magasin', 'Shop collections'),
  marketplace: extra('livraison-leboncoin-carcassonne', 'Livraison Leboncoin', 'Marketplace collections'),
  storage: extra('transport-box-stockage-carcassonne', 'Transport vers un box', 'Storage unit transport'),
  express: page('/transport-urgent-carcassonne/', '/en/urgent-transport-carcassonne/', 'Transport express', 'Express transport'),
  shared: page('/trajets-groupes/', null, 'Trajets groupés', 'Shared loads'),
  logistics: page('/mission-logistique-longue-distance/', '/en/long-distance-logistics-assistance/', 'Logistique sur mesure', 'Bespoke logistics'),
  bulky: core('evacuation-dechets-metaux', 'Encombrants et métaux', 'Bulky items and scrap metal'),
  retail: page('/prestataire-livraison-magasins-carcassonne/', null, 'Livraison pour les magasins', 'Delivery for retailers'),
  forgotten: page('/objet-oublie-transport-urgent-carcassonne/', null, 'Objet ou document oublié', 'Forgotten items'),
  heavy: page('/monte-escalier-pianoplan-carcassonne/', '/en/pianoplan-stair-climber-carcassonne/', 'Objets lourds dans l’escalier', 'Heavy items on stairs'),
  piano: core('transport-piano', 'Transport de piano', 'Piano moving'),
  safe: page('/transport-coffre-fort-carcassonne/', '/en/safe-moving-carcassonne/', 'Coffre-fort', 'Safe moving'),
  fridge: page('/monter-frigo-americain-escalier/', '/en/american-fridge-stairs/', 'Frigo américain', 'American fridge freezers'),
  stove: page('/transport-poele-bois-insert/', '/en/stove-fireplace-insert-moving/', 'Poêle à bois et insert', 'Stoves and fireplace inserts'),
  professional: page('/manutention-materiel-professionnel/', '/en/heavy-equipment-handling/', 'Matériel professionnel', 'Commercial equipment'),
};

export type ServiceId = keyof typeof services;
export const PIANOPLAN_PATHS = {
  safe: services.safe.paths,
  stove: services.stove.paths,
  fridge: services.fridge.paths,
  professional: services.professional.paths,
};

export const SERVICE_ROUTE_PAIRS = Object.values(services).flatMap(({ paths: { fr, en } }) =>
  en ? [[fr, en] as const] : []
);

const groups = [
  {
    id: 'moving', fr: 'Déménagement', en: 'Removals',
    items: ['flat', 'house', 'small', 'office', 'student', 'senior', 'local', 'distance', 'international', 'packing'],
  },
  {
    id: 'delivery', fr: 'Transport et livraison', en: 'Transport and delivery',
    items: ['furniture', 'shop', 'marketplace', 'storage', 'express', 'shared', 'logistics', 'bulky', 'retail', 'forgotten'],
  },
  {
    id: 'heavy', fr: 'Objets lourds et escaliers', en: 'Heavy items and stairs',
    items: ['heavy', 'piano', 'safe', 'fridge', 'stove', 'professional'],
  },
] as const;

export function serviceLink(id: ServiceId, lang: Language) {
  const { paths, labels } = services[id];
  const fallback = lang === 'en' && !paths.en;
  return {
    href: paths[lang] ?? paths.fr,
    label: fallback ? `${labels.en} (FR)` : labels[lang],
    hreflang: fallback ? 'fr-FR' : undefined,
  };
}

export function serviceDirectory(lang: Language) {
  return groups.map(group => ({
    id: group.id,
    title: group[lang],
    links: group.items.map(id => serviceLink(id, lang)),
  }));
}
