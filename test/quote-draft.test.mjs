import test from 'node:test';
import assert from 'node:assert/strict';
import {
  combineDetails, draftKey, projectScope, projectValues, readProject, restoreValues, resumeCalculation, saveProject, shortProject,
} from '../src/scripts/quote-draft.ts';

const url = path => new URL(path, 'https://example.test');
const original = url('/devis/?service=transport-piano&source=tarifs&formule=confort');
const fromTool = url('/devis/?source=calculateur-volume-visuel&volume=6&inventaire=1');
const note = 'Piano au 3e étage, passage étroit';
const example = { scope: projectScope(original), step: 2, inventory: '',
  fields: { inventaire_details: note, formule_prefill: 'confort', lead_source: 'tarifs', objet_piano: 'oui' } };

test('only an intentional handoff bridges different quotes; reloading resumes the same step', () => {
  const values = new Map();
  const storage = () => ({ getItem: key => values.get(key), setItem: (key, value) => values.set(key, value) });
  saveProject(example, storage);
  assert.deepEqual(readProject(original, storage), example);
  assert.equal(readProject(fromTool, storage), null);
  saveProject({ ...example, next: 'volume' }, storage);
  const resumed = readProject(fromTool, storage);
  assert.equal(resumed.step, 2);
  assert.deepEqual(resumed.fields, example.fields);
  saveProject({ ...resumed, next: undefined, scope: projectScope(fromTool) }, storage);
  const updated = url('/devis/?source=calculateur-volume-visuel&volume=9&inventaire=1');
  assert.equal(readProject(updated, storage), null);
  resumeCalculation(storage);
  assert.deepEqual(readProject(updated, storage).fields, example.fields);
  assert.equal(readProject(url('/devis/?service=transport-meubles'), storage), null);
  const target = url('/en/quote/?service=transport-piano#quote');
  saveProject({ ...example, next: projectScope(target) }, storage);
  assert.equal(readProject(target, storage).fields.inventaire_details, note);
  assert.equal(readProject(url('/en/quote/?service=transport-piano&urgent=1'), storage), null);
  values.set(draftKey, '{');
  assert.equal(readProject(original, storage), null);
  assert.equal(saveProject(example, () => { throw Error('disabled'); }), false);
});

test('a tab opened before deployment keeps its wizard answers on the same request or calculator return', () => {
  const storage = () => ({ getItem: () => JSON.stringify({ service: 'transport-piano', fields: { inventaire_details: note } }) });
  assert.equal(readProject(original, storage).fields.inventaire_details, note);
  assert.equal(readProject(url('/devis/?service=transport-meubles'), storage), null);
  assert.equal(readProject(fromTool, storage).next, 'volume');
  assert.equal(readProject(fromTool, storage).fields.type_demenagement, 'transport-piano');
});

test('contact details, consent and honeypots cannot be restored; unchecked options stay off', () => {
  const personal = ['nom', 'telephone', 'email', 'consentement_confidentialite', 'bot-field']
    .map(name => ({ name, value: 'private' }));
  const items = [{ name: 'objet_piano', type: 'checkbox', value: 'oui', checked: false },
    { name: 'inventaire_details', value: note }, ...personal];
  const saved = projectValues(items);
  assert.deepEqual(saved, { objet_piano: '', inventaire_details: note });
  items[0].checked = true;
  items[1].value = '';
  restoreValues(items, { ...saved, nom: 'test' });
  assert.equal(items[0].checked, false);
  assert.equal(items[1].value, note);
  assert.equal(personal[0].value, 'private');
});

test('inventory remains separate from customer notes on retries and recalculations', () => {
  for (const list of ['1 × table', '2 × chaises', '2 × chaises']) {
    assert.equal(combineDetails(note, '', list), note + '\n' + list);
  }
  assert.equal(combineDetails(note, ''), note);
});

test('translated short forms restore only their own project and clear it only on acceptance', () => {
  const data = new Map([[draftKey, 'another active wizard']]);
  const storage = () => ({ getItem: k => data.get(k), setItem: (k, v) => data.set(k, v), removeItem: k => data.delete(k) });
  const open = page => {
    const form = new EventTarget();
    const inputs = {};
    form.elements = { namedItem: name => inputs[name] ??= { name, value: '' } };
    const save = shortProject(form, page, undefined, storage);
    return { inputs, form, save };
  };
  const town = '/demenagement-narbonne/';
  const first = open(town);
  first.inputs.message.value = note;
  first.inputs.depart_ville.value = 'Carcassonne';
  first.inputs.arrivee_ville.value = 'Narbonne';
  first.form.elements.namedItem('telephone').value = 'private';
  first.save();
  first.form.dispatchEvent(new Event('submit'));
  const translation = open(town);
  assert.equal(translation.inputs.message.value, note);
  assert.equal(translation.inputs.arrivee_ville.value, 'Narbonne');
  assert.equal(open('/demenagement-limoux/').inputs.message.value, '');
  assert.ok(!JSON.stringify([...data.values()]).includes('private'));
  translation.form.dispatchEvent(new Event('lead-accepted'));
  assert.equal(open(town).inputs.message.value, '');
  assert.equal(data.get(draftKey), 'another active wizard');
});
