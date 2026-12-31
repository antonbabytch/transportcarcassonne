import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { PIANOPLAN_PATHS, getLanguageSwitchPath } from '../src/data/i18n.ts';
import { getHeavyQuoteTown, HEAVY_ITEMS } from '../src/data/quoteContext.ts';
import { heavyFields } from '../src/scripts/heavy-quote.ts';

const sample = {
  item: 'safe', service: 'up', model: '90 × 40 × 70 cm', weight: '',
  town: 'Narbonne', destination: 'Toulouse', access: 'RDC → 1er', notes: '', date: '',
};

test('Pianoplan specialties have reciprocal FR/EN routes and valid item presets', () => {
  for (const [id, route] of Object.entries(PIANOPLAN_PATHS)) {
    assert.ok(HEAVY_ITEMS.some(item => item.id === id));
    assert.equal(getLanguageSwitchPath(route.fr), route.en);
    assert.equal(getLanguageSwitchPath(route.en), route.fr);
  }
  for (const { id } of HEAVY_ITEMS) {
    const query = '?service=objet-lourd&item=' + id;
    assert.equal(getLanguageSwitchPath('/devis/', query + '&email=private'), '/en/quote/' + query);
    assert.equal(getLanguageSwitchPath('/en/quote/', query + '&nom=private'), '/devis/' + query);
  }
  assert.equal(getLanguageSwitchPath('/devis/', '?service=objet-lourd&item=private'), '/en/quote/?service=objet-lourd');
  assert.equal(getLanguageSwitchPath('/devis/', '?item=safe'), '/en/quote/');
});

test('only approved heavy-item town slugs survive FR/EN switches, with or without an item', () => {
  for (const [slug, name] of [
    ['limoux', 'Limoux'], ['castelnaudary', 'Castelnaudary'], ['lezignan-corbieres', 'Lézignan-Corbières'],
    ['narbonne', 'Narbonne'], ['trebes', 'Trèbes'],
  ]) {
    for (const item of ['', '&item=safe']) {
      const query = '?service=objet-lourd&source=pianoplan&town=' + slug + item + '&depart_ville=private&email=private';
      const safe = '?service=objet-lourd' + item + '&town=' + slug;
      assert.equal(getHeavyQuoteTown(new URLSearchParams(query))?.name, name);
      assert.equal(getLanguageSwitchPath('/devis/', query), '/en/quote/' + safe);
      assert.equal(getLanguageSwitchPath('/en/quote/', safe), '/devis/' + safe);
      assert.equal(getHeavyQuoteTown(new URLSearchParams(safe))?.name, name);
    }
  }
  for (const query of [
    'town=limoux', 'service=demenagement-local&town=limoux', 'service=objet-lourd&town=unknown',
    'service=objet-lourd&town=private%40example.com', 'service=objet-lourd&town=limoux&town=private',
  ]) {
    assert.equal(getHeavyQuoteTown(new URLSearchParams(query)), null);
    assert.doesNotMatch(getLanguageSwitchPath('/en/quote/', query), /town=/);
  }
});

test('on-site requests ignore any previous delivery town and support unknown weights', () => {
  for (const service of ['up', 'down', 'onsite']) {
    const data = heavyFields({ ...sample, service });
    assert.equal(data.arrivee_ville, 'Narbonne');
    assert.match(data.inventaire_details, /Coffre-fort.*poids à préciser/);
    assert.ok(data.inventaire_details.includes(sample.access));
    assert.equal(data.objet_piano, 'non');
    assert.equal(data.flexibilite_date, 'tres-flexible');
  }
  assert.throws(() => heavyFields({ ...sample, item: 'bogus' }));
  assert.throws(() => heavyFields({ ...sample, service: 'bogus' }));
});

test('transport uses both towns and Netlify fields, keeping the essentials in the Telegram excerpt', async () => {
  const netlify = (await readFile('public/__forms.html', 'utf8')).split('name="devis-intelligent"')[1];
  const data = heavyFields({ ...sample, item: 'piano', service: 'transport', weight: '600', date: '2030-01-30', notes: 'x'.repeat(350) });
  for (const key of Object.keys(data)) assert.ok(netlify.includes('name="' + key + '"'));
  assert.equal(data.arrivee_ville, 'Toulouse');
  assert.equal(data.objet_piano, 'oui');
  assert.equal(data.flexibilite_date, '');
  for (const part of ['Piano', '600 kg', sample.access, sample.model]) assert.ok(data.inventaire_details.slice(0, 500).includes(part));
});
