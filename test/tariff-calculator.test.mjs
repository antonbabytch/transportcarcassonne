import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { runInNewContext } from 'node:vm';
import { housingPrices } from '../src/data/removalPrices.ts';

const source = readFileSync(new URL('../src/components/Calculator.astro', import.meta.url), 'utf8');

function calculator(lang) {
  const script = source.match(/<script is:inline>([\s\S]*?)<\/script>/)?.[1];
  assert.ok(script);

  const elements = new Map();
  const listeners = new Map();
  const getElementById = (id) => {
    if (!elements.has(id)) {
      elements.set(id, {
        value: '0',
        checked: false,
        addEventListener(event, callback) {
          if (event === 'change') listeners.set(id, callback);
        },
      });
    }
    return elements.get(id);
  };
  const type = getElementById('calc-type');
  const distance = getElementById('calc-dist');
  getElementById('calc-out').lang = lang;
  Object.defineProperty(type, 'selectedOptions', {
    get() {
      const { local, longue } = housingPrices.find(row => row.id === type.value);
      return [{ dataset: { local: String(local), longue: String(longue) } }];
    },
  });
  type.value = 't2';
  distance.value = 'local';
  runInNewContext(script, { document: { getElementById }, URLSearchParams });
  return { type, distance, listeners, getElementById };
}

test('tariff calculator keeps its price range and passes the selected housing and route to the quote', () => {
  const { type, distance, listeners, getElementById } = calculator('fr');

  assert.equal(getElementById('calc-out').textContent, '650 – 770 €');
  assert.equal(getElementById('calc-quote').href, '/devis/?source=calculateur-prix&logement=t2&distance=local');

  type.value = 'maison';
  distance.value = 'longue';
  listeners.get('calc-dist')();
  const format = new Intl.NumberFormat('fr-FR');
  assert.equal(getElementById('calc-out').textContent, `${format.format(2800)} – ${format.format(3300)} €`);
  assert.equal(getElementById('calc-quote').href, '/devis/?source=calculateur-prix&logement=maison&distance=longue');
});

test('fifth-floor T2 price examples agree with both local calculators', () => {
  for (const [lang, withLift, noLift] of [
    ['fr', '650 – 770 €', '750 – 890 €'],
    ['en', '€650 – €770', '€750 – €890'],
  ]) {
    const { getElementById, listeners } = calculator(lang);
    getElementById('calc-fa').value = '4'; // 4th floor or higher
    listeners.get('calc-fa')();
    assert.equal(getElementById('calc-out').textContent, noLift);
    getElementById('calc-ea').checked = true;
    listeners.get('calc-ea')();
    assert.equal(getElementById('calc-out').textContent, withLift);
  }
});

test('all published starting prices stay the same for local and long-distance estimates', () => {
  const { type, distance, listeners, getElementById } = calculator('en');
  for (const [housing, local, longer] of [
    ['studio', 450, 950], ['t2', 650, 1800], ['t3', 950, 1800],
    ['t4', 1400, 2800], ['maison', 1900, 2800],
  ]) {
    type.value = housing;
    for (const [route, price] of [['local', local], ['longue', longer]]) {
      distance.value = route;
      listeners.get('calc-type')();
      assert.equal(getElementById('calc-out').textContent.split(' – ')[0], '€' + price.toLocaleString('en-GB'));
    }
  }
});

test('English estimates open the English form with the correct service for the route', () => {
  const { getElementById, type, distance, listeners } = calculator('en');
  const quote = getElementById('calc-quote');
  assert.equal(quote.href, '/en/quote/?source=calculateur-prix&logement=t2&distance=local&service=demenagement-local#quote');
  type.value = 'maison';
  distance.value = 'longue';
  listeners.get('calc-dist')();
  assert.equal(getElementById('calc-out').textContent, '€2,800 – €3,300');
  assert.equal(quote.href, '/en/quote/?source=calculateur-prix&logement=maison&distance=longue&service=demenagement-longue-distance#quote');
});
