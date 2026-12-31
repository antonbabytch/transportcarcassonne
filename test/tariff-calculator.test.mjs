import assert from 'node:assert/strict';
import test from 'node:test';
import { readFile } from 'node:fs/promises';
import { getQuoteLanguageSwitchPath } from '../src/data/quoteContext.ts';
import { CITIES, relatedCities } from '../src/data/cities.ts';
import { getLanguageAlternates } from '../src/data/i18n.ts';

test('price guides offer a personal quote, volume planning and a separate photo channel', async () => {
  for (const path of ['pages/tarifs.astro', 'components/EnglishServicePage.astro']) {
    const source = await readFile('src/' + path, 'utf8');
    assert.match(source, /<MovePlanning lang=/);
    assert.doesNotMatch(source, /calc-out|housingPrices|<Calculator /);
  }
  const planning = await readFile('src/components/MovePlanning.astro', 'utf8');
  assert.match(planning, /wa\.me/);
  assert.match(planning, /moving-volume-calculator/);
  assert.match(planning, /calculateur-volume-demenagement/);
  assert.match(planning, /#carcassonne-montreal/);
});

test('the quote never computes amounts; the volume is independent of property type', async () => {
  const wizard = await readFile('src/components/QuoteWizard.astro', 'utf8');
  assert.doesNotMatch(wizard, /computeEstimate|inferredVolume|estimate_min|devis_estimate_view/);
  for (const field of ['estimation_min', 'estimation_max']) {
    assert.ok(wizard.includes('name="' + field + '" value=""'));
    assert.equal(wizard.split(field).length - 1, 1);
  }
});

test('only recognised tool results travel between languages, not contacts or item lists', () => {
  for (const qs of [
    '?source=calculateur-volume-visuel&volume=12.25&inventaire=1',
    '?source=calculateur-cartons&cartons_total=18&cartons_petits=10&cartons_grands=8&cartons_livres=0',
  ]) {
    const en = getQuoteLanguageSwitchPath('/devis/', qs + '&email=private&depart=home');
    assert.equal(en, '/en/quote/' + qs);
    assert.equal(getQuoteLanguageSwitchPath('/en/quote/', qs), '/devis/' + qs);
  }
  assert.equal(getQuoteLanguageSwitchPath('/devis/', '?source=calculateur-volume-visuel&inventaire=private&volume=abc'), '/en/quote/?source=calculateur-volume-visuel');
});

test('all towns have distinct, reciprocal routes and relevant related towns', () => {
  assert.equal(new Set(CITIES.map(c => c.slug)).size, CITIES.length);
  for (const city of CITIES) {
    for (const path of [city.fr, city.en]) {
      assert.deepEqual(getLanguageAlternates(path), { french: city.fr, english: city.en });
    }
    const related = relatedCities(city);
    assert.ok(related.length && related.every(town => town && town !== city));
    assert.equal(new Set(related).size, related.length);
  }
  assert.equal(relatedCities(CITIES.find(c => c.slug === 'narbonne'))[0].slug, 'lezignan-corbieres');
});
