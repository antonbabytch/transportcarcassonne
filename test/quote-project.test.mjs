import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';
import { englishToolDetails, prepareQuoteForm, quoteRoute, quoteTools, quoteVolume } from '../src/scripts/quote-project.ts';

test('a type of property, service or vehicle capacity cannot set a project volume or route', () => {
  for (const service of ['transport-box-stockage-carcassonne', 'transport-etudiant-carcassonne',
    'livraison-leboncoin-carcassonne', 'transport-meubles', 'objet-lourd', 'transport-piano', 'petit-demenagement', 'trajet-groupe']) {
    const params = new URLSearchParams({ service, logement: 'petit-volume', volume_max: '5' });
    assert.equal(quoteTools(params).volume, '');
    assert.equal(quoteRoute(params), '');
    params.set('distance', 'international');
    assert.equal(quoteRoute(params), 'international');
  }
  assert.equal(quoteRoute(new URLSearchParams('service=demenagement-longue-distance')), 'france');
  assert.equal(quoteRoute(new URLSearchParams('distance=local')), 'local');
  for (const raw of [null, '', '0', '-30', 'Infinity', '1e100', 'hi']) assert.equal(quoteVolume(raw), '');
  for (const raw of ['0.25', '30', '130']) assert.equal(quoteVolume(raw), raw);
});

test('both quote forms use the volume tool without copying user text from query parameters', () => {
  const params = new URLSearchParams('source=calculateur-volume-visuel&volume=30&inventaire=1');
  const inventory = '1 × armoire, 2 × "tables"';
  const tools = quoteTools(params, () => inventory);
  assert.deepEqual(tools, { volume: '30', inventory, cartons: {} });
  assert.equal(englishToolDetails(tools), 'Volume: 30 m³\nInventory: ' + inventory);
  assert.equal(englishToolDetails(quoteTools(params, () => { throw Error('Storage disabled'); })), 'Volume: 30 m³');
  for (const query of ['source=calculateur-volume-visuel&volume=30&inventaire=private', 'inventaire=1&volume=30', 'source=calculateur-volume-visuel&inventaire=1']) {
    const data = quoteTools(new URLSearchParams(query), () => inventory);
    assert.equal(data.inventory, '');
  }
});

test('box counts survive the short English form as editable details without a removal type', () => {
  const counts = { cartons_total: '30', cartons_petits: '10', cartons_grands: '15', cartons_livres: '5' };
  const params = new URLSearchParams({ source: 'calculateur-cartons', ...counts });
  assert.equal(quoteRoute(params), '');
  assert.deepEqual(quoteTools(params).cartons, counts);
  assert.equal(englishToolDetails(quoteTools(params)), 'Estimated boxes: 30 (10 small, 15 large, 5 for books)');
  params.set('cartons_livres', 'private');
  assert.doesNotMatch(englishToolDetails(quoteTools(params)), /private/);
});

test('date and phone validation works in French and English without submitting a lead', () => {
  for (const lang of ['fr', 'en']) {
    const date = {};
    const phone = Object.assign(new EventTarget(), {
      value: '   ', setCustomValidity(message) { this.error = message; },
    });
    prepareQuoteForm({ querySelector: selector => selector.includes('date') ? date : phone }, lang);
    assert.match(date.min, /^\d{4}-\d{2}-\d{2}$/);
    assert.match(phone.error, lang === 'fr' ? /téléphone/ : /phone/);
    phone.value = '+33 (0)6 00 00 00 00';
    phone.dispatchEvent(new Event('input'));
    assert.equal(phone.error, '');
    phone.value = 'hello000000';
    phone.dispatchEvent(new Event('change'));
    assert.notEqual(phone.error, '');
  }
});

test('recaps retain the Netlify schema without calculating, displaying or tracking a price', async () => {
  const [wizard, short, page] = await Promise.all(['components/QuoteWizard', 'components/QuoteForm', 'pages/devis']
    .map(name => readFile(new URL('../src/' + name + '.astro', import.meta.url), 'utf8')));
  for (const source of [wizard, short, page]) {
    assert.doesNotMatch(source, /€|fourchette|computeEstimate|inferredVolume|devis_estimate_view|data-estimate-output/i);
    assert.match(source, /https:\/\/wa\.me\/\$\{SITE\.phoneWhatsapp\}\x60\}/);
    assert.match(source, /devis écrit personnalisé/);
  }
  for (const name of ['estimation_min', 'estimation_max']) {
    assert.ok(wizard.includes('type="hidden" name="' + name + '" value=""'));
    assert.equal(wizard.split(name).length, 2);
  }
  for (const source of [wizard, short]) {
    assert.match(source, /data-project-preview/);
    assert.match(source, /method="POST"/);
    assert.doesNotMatch(source, /\.innerHTML\s*=/);
  }
});
