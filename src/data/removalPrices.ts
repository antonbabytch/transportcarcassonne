// Legacy calculator links still identify a property; no rates travel with them.
export const housingPrices = [
  { id: 'studio', fr: 'Studio / T1', en: 'Studio / T1', area: '≤ 30 m²' },
  { id: 't2', fr: 'T2', en: '1 bedroom (T2)', area: '31–55 m²' },
  { id: 't3', fr: 'T3', en: '2 bedrooms (T3)', area: '56–75 m²' },
  { id: 't4', fr: 'T4 / T5', en: '3–4 bedrooms (T4 / T5)', area: '76–100 m²' },
  { id: 'maison', fr: 'Maison', en: 'House', area: '> 100 m²' },
] as const;
