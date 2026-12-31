import { housingPrices } from '../data/removalPrices.ts';
import { quoteRoute, quoteVolume } from './quote-project.ts';

const properties = {
  'petit-volume': 'A few items of furniture', appartement: 'Flat', bureau: 'Business premises',
  stockage: 'Storage unit', autre: 'Other property',
};
const floors = {
  0: 'ground floor', 1: '1st floor', 2: '2nd floor', 3: '3rd floor', 4: '4th floor', 5: '5th floor or higher',
};
const lifts = {
  non: 'no lift', 'oui-grand': 'large lift', 'oui-petit': 'small lift', inconnu: 'lift availability unknown',
};
const parking = {
  proche: 'parking within 10 m', '10-30m': 'parking 10–30 m away',
  'plus-30m': 'parking over 30 m away', 'a-verifier': 'parking needs checking',
};
const access = {
  standard: 'standard access', 'rue-etroite': 'narrow street', 'escaliers-complexes': 'difficult stairs',
  'cour-chemin': 'courtyard or private drive', inconnu: 'access unknown',
};

function label(value: string, choices: Record<string, string>) {
  return Object.hasOwn(choices, value) ? choices[value] : '';
}

// Only wizard answers missing from the English form. Shared fields and the
// calculator are handled separately, so language switches never append copies.
export function englishWizardDetails(fields: Record<string, string>): string[] {
  const lines: string[] = [];
  const add = (title: string, ...parts: string[]) => {
    const text = parts.filter(Boolean).join(', ');
    if (text) lines.push(title + ': ' + text);
  };
  const text = (key: string) => typeof fields[key] === 'string' ? fields[key].trim() : '';
  const checked = (items: Record<string, string>) => Object.entries(items)
    .filter(([key]) => fields[key] === 'oui').map(([, name]) => name);

  const route = fields.type_trajet || quoteRoute(new URLSearchParams({ distance: text('distance_prefill') }));
  add('Route', label(route, { local: 'Local (up to 50 km)', france: 'Long distance in mainland France', international: 'International' }));
  add('Date flexibility', label(fields.flexibilite_date, {
    'date-fixe': 'Fixed date', 'plus-moins-3-jours': '± 3 days', 'plus-moins-1-semaine': '± 1 week',
    'tres-flexible': 'Very flexible',
  }));
  for (const side of ['depart', 'arrivee']) {
    const collection = side === 'depart';
    const property = fields['logement_' + side];
    const area = collection && text('surface_depart_m2');
    const postcode = text(collection ? 'depart_code_postal' : 'arrivee_code_postal_pays');
    add(collection ? 'Collection' : 'Delivery',
      postcode && (collection ? 'postcode ' : 'postcode/country ') + postcode,
      housingPrices.find(row => row.id === property)?.en ?? label(property, properties),
      area ? area + ' m²' : '',
      label(fields['etage_' + side], floors),
      label(fields['ascenseur_' + side], lifts),
      label(fields['stationnement_' + side], parking),
      label(fields['acces_' + side], access),
    );
  }

  // These two requests do not have a dedicated option in the short form.
  add('Request', label(fields.request_context, { 'petit-demenagement': 'Small move', 'trajet-groupe': 'Shared trip' }));
  const capacity = quoteVolume(text('volume_offer_max'));
  if (capacity) add('Shared trip capacity', capacity + ' m³');
  add('Requested package', label(fields.formule_prefill, {
    essentielle: 'Essential', confort: 'Comfort', 'clé-en-main': 'Turnkey',
  }));
  add('Boxes indicated', label(fields.nombre_cartons, {
    0: 'None', 10: 'About 10', 20: 'About 20', 40: 'About 40', 60: 'About 60', 80: '80 or more',
  }));
  add('Bulky furniture items', text('nombre_meubles_volumineux'));
  add('Large appliances', text('nombre_electromenager'));
  add('Special items', ...checked({
    objet_piano: 'piano', objet_lourd: 'safe or heavy item', objet_fragile: 'artwork or fragile item',
    objet_tres_grand: 'oversized furniture',
  }));
  add('Extra services', ...checked({
    service_cartons: 'boxes and materials', service_emballage: 'packing',
    service_demontage: 'dismantling and reassembly', service_deballage: 'unpacking',
  }));
  add('Video survey', label(fields.visite_video, { oui: 'Yes', non: 'No', 'peut-etre': 'If needed' }));
  if (fields.visite_video === 'oui') add('Preferred video time', text('creneau_visite_video'));
  add('Preferred contact', label(fields.contact_prefere, {
    telephone: 'Phone', sms: 'SMS', whatsapp: 'WhatsApp', email: 'Email',
  }));
  add('Best time to reach you', label(fields.creneau_rappel, {
    'des-que-possible': 'As soon as possible', '8h-12h': '08:00–12:00', '12h-14h': '12:00–14:00',
    '14h-17h': '14:00–17:00', '18h-21h': '18:00–21:00',
  }));
  return lines;
}
