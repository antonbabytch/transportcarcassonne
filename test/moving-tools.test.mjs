import test from 'node:test';
import assert from 'node:assert/strict';
import { getLanguageSwitchPath, localizeNavLink } from '../src/data/i18n.ts';
import { inventorySummary, packingList, quoteLinks, restoreCustomItems } from '../src/scripts/moving-tools.ts';
import { quoteTools, englishToolDetails } from '../src/scripts/quote-project.ts';

test('moving tools link and switch in both directions', () => {
  for (const [fr, en] of [
    ['/outils-demenagement/', '/en/moving-tools/'],
    ['/calculateur-volume-demenagement/', '/en/moving-volume-calculator/'],
    ['/calculateur-cartons-demenagement/', '/en/moving-box-calculator/'],
    ['/checklist-demenagement/', '/en/moving-checklist/'],
  ]) {
    assert.equal(getLanguageSwitchPath(fr), en);
    assert.equal(getLanguageSwitchPath(en), fr);
    assert.equal(localizeNavLink(fr, 'Outil', 'Tool', 'en').href, en);
  }
});

test('box sizes add up for every home, density and household size', () => {
  for (const base of [14, 18, 26, 38, 52, 68, 84]) {
    for (const factor of [.75, 1, 1.35]) {
      for (let people = 1; people <= 8; people++) {
        const { total, small, large, books, tape, bubble } = packingList(base, people, factor);
        assert.equal(total, small + large + books);
        assert.ok(tape >= 2 && bubble >= 10);
      }
    }
  }
  const { fields } = packingList(26, 2, 1);
  const params = new URLSearchParams({ source: 'calculateur-cartons', ...fields });
  const switched = new URL(getLanguageSwitchPath('/devis/', params), 'https://example.test');
  assert.equal(switched.pathname, '/en/quote/');
  assert.equal(englishToolDetails(quoteTools(switched.searchParams)), 'Estimated boxes: 32 (11 small, 16 large, 5 for books)');
});

test('inventory names stay in this tab, decimal volume and inventory marker survive a language switch', () => {
  const stored = new Map();
  const storage = () => ({
    setItem(key, text) { stored.set(key, text); },
    removeItem(key) { stored.delete(key); },
  });
  const { total, units, fields } = inventorySummary([
    { name: 'Sofa', otherName: 'Canapé', volume: 1.5, qty: 1 },
    { name: 'Private item & details', volume: .06, qty: 3 },
  ], storage);
  assert.equal(total, 1.68);
  assert.equal(units, 4);
  assert.deepEqual(fields, { volume: 1.68, inventaire: 1 });
  const params = new URLSearchParams({ source: 'calculateur-volume-visuel', ...fields });
  const switched = new URL(getLanguageSwitchPath('/en/quote/', params), 'https://example.test');
  assert.equal(switched.pathname, '/devis/');
  assert.equal(switched.searchParams.toString(), params.toString());
  const readInventory = () => stored.get('tc-quote-inventory');
  assert.equal(englishToolDetails(quoteTools(params, readInventory)),
    'Volume: 1.68 m³\nInventory: 1 × Sofa, 3 × Private item & details');
  assert.equal(quoteTools(switched.searchParams, readInventory, 'fr').inventory,
    '1 × Canapé, 3 × Private item & details');
  switched.searchParams.set('volume', '20');
  assert.equal(quoteTools(switched.searchParams, readInventory, 'fr').inventory, '');
  assert.deepEqual(inventorySummary([], storage).fields, {});
  assert.equal(readInventory(), undefined);
});

test('a long inventory reaches both quote forms in full, including the final custom item', () => {
  const furniture = [
    { name: 'Armoire deux portes', otherName: 'Double wardrobe', qty: 1, volume: 1.8 },
    { name: 'Carton de livres', otherName: 'Book box', qty: 14, volume: .04 },
  ];
  const custom = Array.from({ length: 42 }, (_, i) => ({
    id: 'custom-' + i, name: `Étagère atelier n°${i + 1} – fragile (90 × 40 × 50 cm)`, qty: 1, volume: .18,
  }));
  const restored = restoreCustomItems(JSON.parse(JSON.stringify([...custom, null, { id: 'invalid' }])));
  assert.equal(restored.length, 42);
  const selection = [...furniture, ...restored];
  const stored = new Map();
  const { fields } = inventorySummary(selection, () => ({
    setItem(key, text) { stored.set(key, text); },
    removeItem(key) { stored.delete(key); },
  }), 'fr');
  const params = new URLSearchParams({ source: 'calculateur-volume-visuel', ...fields });
  assert.equal(params.toString(), 'source=calculateur-volume-visuel&volume=9.92&inventaire=1');
  const lines = custom.map(item => '1 × ' + item.name).join(', ');
  assert.ok(lines.length > 1800);
  const read = () => stored.get('tc-quote-inventory');
  const fr = '1 × Armoire deux portes, 14 × Carton de livres, ' + lines;
  assert.equal(quoteTools(params, read, 'fr').inventory, fr);
  assert.equal(englishToolDetails(quoteTools(params, read, 'en')),
    'Volume: 9.92 m³\nInventory: 1 × Double wardrobe, 14 × Book box, ' + lines);
  assert.equal(quoteTools(params, () => fr, 'fr').inventory, fr);
});

test('a quota failure cannot attach a previous inventory with the same volume', () => {
  const { fields } = inventorySummary([{ name: 'Chair', volume: .3, qty: 2 }], () => ({
    setItem() { throw new Error('QuotaExceededError'); },
    removeItem() {},
  }));
  assert.deepEqual(fields, { volume: .6 });
  const params = new URLSearchParams({ source: 'calculateur-volume-visuel', ...fields });
  const stale = JSON.stringify({ total: .6, en: '1 × Desk', fr: '1 × Bureau' });
  assert.equal(quoteTools(params, () => stale).inventory, '');
});

test('blocked storage still passes the volume without a stale inventory flag', () => {
  const { fields } = inventorySummary([{ name: 'Vase', volume: .1, qty: 1 }], () => { throw new Error('blocked'); });
  assert.deepEqual(fields, { volume: .1 });
});

test('all calculator CTAs get the latest results and return to the clean URL on reset', () => {
  const original = 'https://example.test/en/quote/?source=calculateur-volume-visuel';
  const links = Array.from({ length: 5 }, () => ({ href: original }));
  const other = { href: 'https://example.test/en/contact/' };
  links[0].ownerDocument = { querySelectorAll: () => [...links, other] };
  const update = quoteLinks(links[0]);
  update({ volume: 1.5, inventaire: 1 });
  for (const link of links) assert.equal(link.href, original + '&volume=1.5&inventaire=1');
  update({});
  for (const link of links) assert.equal(link.href, original);
  assert.equal(other.href, 'https://example.test/en/contact/');
});
