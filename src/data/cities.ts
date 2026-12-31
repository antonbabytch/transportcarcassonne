// Town landing pages, not branch offices. Related towns follow practical routes,
// not the difference between two distances measured from Carcassonne.
// Municipal populations: geo.api.gouv.fr, snapshot December 2026.
const towns = [
  { slug: 'carcassonne', name: 'Carcassonne', distance: 0, population: 46080, page: 'guide',
    related: ['trebes', 'limoux', 'castelnaudary', 'lezignan-corbieres', 'mazamet', 'castres'] },
  { slug: 'trebes', name: 'Trèbes', distance: 8, population: 5361, page: 'residential',
    related: ['carcassonne', 'capendu', 'lezignan-corbieres'],
    localMove: { postcode: '11800', councilUrl: 'https://ville-trebes.com/contact/' } },
  { slug: 'limoux', name: 'Limoux', distance: 25, population: 10532, page: 'dedicated',
    related: ['carcassonne', 'bram', 'castelnaudary'] },
  { slug: 'castelnaudary', name: 'Castelnaudary', distance: 38, population: 12151, page: 'dedicated',
    related: ['bram', 'alzonne', 'carcassonne', 'revel'] },
  { slug: 'narbonne', name: 'Narbonne', distance: 60, population: 57587, page: 'standard',
    related: ['lezignan-corbieres', 'capendu', 'trebes', 'carcassonne'],
    note: 'légèrement au-delà des 50 km mais desservi' },
  { slug: 'lezignan-corbieres', name: 'Lézignan-Corbières', distance: 35, population: 10343, page: 'residential',
    related: ['narbonne', 'capendu', 'trebes', 'carcassonne'],
    localMove: { postcode: '11200', councilUrl: 'https://www.lezignan-corbieres.fr/6916-la-police-municipale.htm' } },
  { slug: 'bram', name: 'Bram', distance: 23, population: 3233, page: 'standard',
    related: ['castelnaudary', 'alzonne', 'pezens', 'carcassonne'] },
  { slug: 'capendu', name: 'Capendu', distance: 18, population: 1453, page: 'standard',
    related: ['trebes', 'lezignan-corbieres', 'carcassonne', 'narbonne'] },
  { slug: 'pezens', name: 'Pezens', distance: 10, population: 1611, page: 'residential',
    related: ['carcassonne', 'alzonne', 'bram'],
    localMove: { postcode: '11170', councilUrl: 'https://pezens.fr/contact/' } },
  { slug: 'alzonne', name: 'Alzonne', distance: 15, population: 1586, page: 'standard',
    related: ['pezens', 'bram', 'castelnaudary', 'carcassonne'] },
  // Geo API (geo.api.gouv.fr): population and straight-line distance from
  // Carcassonne, rounded to the nearest km. Never use as a road mileage.
  { slug: 'castres', name: 'Castres', distance: 46, population: 42505, page: 'dedicated', department: 'Tarn',
    related: ['labruguiere', 'mazamet', 'revel', 'carcassonne'] },
  { slug: 'mazamet', name: 'Mazamet', distance: 29, population: 10085, page: 'dedicated', department: 'Tarn',
    related: ['aussillon', 'labruguiere', 'castres', 'carcassonne'] },
  { slug: 'revel', name: 'Revel', distance: 41, population: 9762, page: 'dedicated', department: 'Haute-Garonne',
    related: ['castelnaudary', 'castres', 'carcassonne'] },
  { slug: 'labruguiere', name: 'Labruguière', distance: 34, population: 6584, page: 'dedicated', department: 'Tarn',
    related: ['castres', 'aussillon', 'mazamet', 'carcassonne'] },
  { slug: 'aussillon', name: 'Aussillon', distance: 32, population: 5527, page: 'dedicated', department: 'Tarn',
    related: ['mazamet', 'labruguiere', 'castres', 'carcassonne'] },
] as const;

export type CitySlug = typeof towns[number]['slug'];
export const CITIES = towns.map(city => ({
  department: 'Aude',
  ...city,
  fr: `/demenagement-${city.slug}/` as const,
  en: `/en/removals-${city.slug}/` as const,
}));

export function relatedCities(city: { related: readonly CitySlug[] }) {
  return city.related.map(slug => CITIES.find(town => town.slug === slug)!);
}
