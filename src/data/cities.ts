// Town landing pages, not branch offices. Related towns follow practical routes,
// not the difference between two distances measured from Carcassonne.
const towns = [
  { slug: 'carcassonne', name: 'Carcassonne', distance: 0, population: 47000, page: 'guide',
    related: ['trebes', 'limoux', 'castelnaudary', 'lezignan-corbieres'] },
  { slug: 'trebes', name: 'Trèbes', distance: 8, population: 5500, page: 'residential',
    related: ['carcassonne', 'capendu', 'lezignan-corbieres'],
    localMove: { postcode: '11800', councilUrl: 'https://ville-trebes.com/contact/' } },
  { slug: 'limoux', name: 'Limoux', distance: 25, population: 9700, page: 'dedicated',
    related: ['carcassonne', 'bram', 'castelnaudary'] },
  { slug: 'castelnaudary', name: 'Castelnaudary', distance: 38, population: 11700, page: 'dedicated',
    related: ['bram', 'alzonne', 'carcassonne'] },
  { slug: 'narbonne', name: 'Narbonne', distance: 60, population: 54000, page: 'standard',
    related: ['lezignan-corbieres', 'capendu', 'trebes', 'carcassonne'],
    note: 'légèrement au-delà des 50 km mais desservi' },
  { slug: 'lezignan-corbieres', name: 'Lézignan-Corbières', distance: 35, population: 11000, page: 'residential',
    related: ['narbonne', 'capendu', 'trebes', 'carcassonne'],
    localMove: { postcode: '11200', councilUrl: 'https://www.lezignan-corbieres.fr/6916-la-police-municipale.htm' } },
  { slug: 'bram', name: 'Bram', distance: 23, population: 3500, page: 'standard',
    related: ['castelnaudary', 'alzonne', 'pezens', 'carcassonne'] },
  { slug: 'capendu', name: 'Capendu', distance: 18, population: 1500, page: 'standard',
    related: ['trebes', 'lezignan-corbieres', 'carcassonne', 'narbonne'] },
  { slug: 'pezens', name: 'Pezens', distance: 10, population: 1700, page: 'residential',
    related: ['carcassonne', 'alzonne', 'bram'],
    localMove: { postcode: '11170', councilUrl: 'https://pezens.fr/contact/' } },
  { slug: 'alzonne', name: 'Alzonne', distance: 15, population: 1400, page: 'standard',
    related: ['pezens', 'bram', 'castelnaudary', 'carcassonne'] },
] as const;

export type CitySlug = typeof towns[number]['slug'];
export const CITIES = towns.map(city => ({
  ...city,
  fr: `/demenagement-${city.slug}/` as const,
  en: `/en/removals-${city.slug}/` as const,
}));

export function relatedCities(city: { related: readonly CitySlug[] }) {
  return city.related.map(slug => CITIES.find(town => town.slug === slug)!);
}
