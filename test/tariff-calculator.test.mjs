import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { runInNewContext } from 'node:vm';

const source = readFileSync(new URL('../src/components/Calculator.astro', import.meta.url), 'utf8');

test('tariff calculator keeps its price range and passes the selected housing and route to the quote', () => {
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
  type.value = 't2';
  distance.value = 'local';
  runInNewContext(script, { document: { getElementById }, URLSearchParams });

  assert.equal(getElementById('calc-out').textContent, '650 – 770 €');
  assert.equal(getElementById('calc-quote').href, '/devis/?source=calculateur-prix&logement=t2&distance=local');

  type.value = 'maison';
  distance.value = 'longue';
  listeners.get('calc-dist')();
  const format = new Intl.NumberFormat('fr-FR');
  assert.equal(getElementById('calc-out').textContent, `${format.format(2800)} – ${format.format(3300)} €`);
  assert.equal(getElementById('calc-quote').href, '/devis/?source=calculateur-prix&logement=maison&distance=longue');
});
