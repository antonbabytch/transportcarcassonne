const opens = '08:00';
const closes = '18:00';
const timeRange = `${opens}–${closes}`;

export const SITE = {
  name: 'Transport Carcassonne',
  legalName: 'Andriy KARPOV',
  legalForm: 'Entrepreneur individuel',
  tradeName: 'Transport Carcassonne',
  url: 'https://transportcarcassonne.fr',
  phone: '+33680873047',
  phoneDisplay: '06 80 87 30 47',
  phoneWhatsapp: '33680873047',
  email: 'contact@transportcarcassonne.fr',
  opens, closes, timeRange,
  hours: `Lundi au samedi · ${timeRange}`,
  hoursEn: `Monday to Saturday · ${timeRange}`,
  siret: '104 166 780 00015',
  siren: '104 166 780',
  rcs: '104 166 780 R.C.S. Carcassonne',
  registrationDate: '2026-04-24',
  foundingDate: '2026-04-23',
  hq: {
    city: 'Carcassonne',
    region: 'Occitanie',
    country: 'FR',
  },
  serviceRadius: 50,
} as const;
