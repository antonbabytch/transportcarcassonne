import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';
import { englishWizardDetails } from '../src/scripts/quote-summary-en.ts';

test('English quote keeps both sets of access details and the actual route choice', () => {
  const project = Object.freeze({
    type_trajet: 'international', distance_prefill: 'local', flexibilite_date: 'plus-moins-3-jours',
    depart_code_postal: ' 09000 ', logement_depart: 't3', surface_depart_m2: '65',
    etage_depart: '5', ascenseur_depart: 'non', stationnement_depart: '10-30m', acces_depart: 'escaliers-complexes',
    arrivee_code_postal_pays: 'SW1A 1AA, UK', logement_arrivee: 'stockage', etage_arrivee: '0',
    ascenseur_arrivee: 'oui-grand', stationnement_arrivee: 'a-verifier',
  });
  assert.deepEqual(englishWizardDetails(project), [
    'Route: International',
    'Date flexibility: ± 3 days',
    'Collection: postcode 09000, 2 bedrooms (T3), 65 m², 5th floor or higher, no lift, parking 10–30 m away, difficult stairs',
    'Delivery: postcode/country SW1A 1AA, UK, Storage unit, ground floor, large lift, parking needs checking',
  ]);
});

test('explicit counts, options and appointment preferences transfer without inventing a load volume', () => {
  assert.deepEqual(englishWizardDetails({
    distance_prefill: 'longue', request_context: 'trajet-groupe', volume_offer_max: '12',
    formule_prefill: 'clé-en-main', nombre_cartons: '80', nombre_meubles_volumineux: '4', nombre_electromenager: '0',
    objet_piano: 'oui', objet_fragile: 'oui', objet_lourd: '', service_cartons: 'non',
    service_demontage: 'oui', service_deballage: 'oui', visite_video: 'oui', creneau_visite_video: ' mardi après 17h ',
    contact_prefere: 'whatsapp', creneau_rappel: '14h-17h',
  }), [
    'Route: Long distance in mainland France', 'Request: Shared trip', 'Shared trip capacity: 12 m³',
    'Requested package: Turnkey', 'Boxes indicated: 80 or more', 'Bulky furniture items: 4', 'Large appliances: 0',
    'Special items: piano, artwork or fragile item', 'Extra services: dismantling and reassembly, unpacking',
    'Video survey: Yes', 'Preferred video time: mardi après 17h', 'Preferred contact: WhatsApp', 'Best time to reach you: 14:00–17:00',
  ]);
  assert.deepEqual(englishWizardDetails({ visite_video: 'non', creneau_visite_video: 'stale', nombre_cartons: '0' }),
    ['Boxes indicated: None', 'Video survey: No']);
});

test('no placeholders, identity, tracking data, shared form answers or duplicate tool output', () => {
  assert.deepEqual(englishWizardDetails({}), []);
  assert.deepEqual(englishWizardDetails({
    depart_ville: 'Bram', arrivee_ville: 'Alzonne', type_demenagement: 'transport-meubles',
    date_souhaitee: '2027-01-05', inventaire_details: 'Notes', urgent_deadline: '5 pm',
    nom: 'Name', telephone: '12345', email: 'name@example.com', consentement_confidentialite: 'oui',
    volume_m3: '23', cartons_total: '23', cartons_petits: '4', cartons_grands: '9', cartons_livres: '10',
    request_context: 'transport-urgent-local', lead_source: 'landing-urgent',
    distance_prefill: 'bad-value', logement_depart: 'constructor', logement_arrivee: '', depart_code_postal: '   ',
    stationnement_arrivee: '', objet_lourd: '', creneau_visite_video: 'stale',
  }), []);
});

test('each wizard choice has an English rendering and an empty choice stays absent', async () => {
  const wizard = await readFile(new URL('../src/components/QuoteWizard.astro', import.meta.url), 'utf8');
  for (const [, name, options] of wizard.matchAll(/<select[^>]* name="([^"]+)"[^>]*>([\s\S]*?)<\/select>/g)) {
    for (const [, value] of options.matchAll(/<option value="([^"]*)"/g)) {
      assert.equal(englishWizardDetails({ [name]: value }).length, value ? 1 : 0, name + '=' + value);
    }
  }
  for (const [, name, value] of wizard.matchAll(/<input type="(?:radio|checkbox)" name="([^"]+)" value="([^"]+)"/g)) {
    if (name !== 'consentement_confidentialite') assert.equal(englishWizardDetails({ [name]: value }).length, 1, name + '=' + value);
  }
});
