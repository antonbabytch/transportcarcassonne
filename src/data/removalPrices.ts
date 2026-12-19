// The price guides and both calculators use the same starting amounts in euros.
export const housingPrices = [
  { id: 'studio', fr: 'Studio / T1', en: 'Studio / T1', area: '≤ 30 m²', local: 450, longue: 950 },
  { id: 't2', fr: 'T2', en: '1 bedroom (T2)', area: '31–55 m²', local: 650, longue: 1800 },
  { id: 't3', fr: 'T3', en: '2 bedrooms (T3)', area: '56–75 m²', local: 950, longue: 1800 },
  { id: 't4', fr: 'T4 / T5', en: '3–4 bedrooms (T4 / T5)', area: '76–100 m²', local: 1400, longue: 2800 },
  { id: 'maison', fr: 'Maison', en: 'House', area: '> 100 m²', local: 1900, longue: 2800 },
] as const;
