import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

test('selected transport reviews remain separate from the partner testimonial', async () => {
  const config = await readFile(new URL('../src/data/reviews.config.ts', import.meta.url), 'utf8');
  const component = await readFile(new URL('../src/components/GoogleReviews.astro', import.meta.url), 'utf8');
  const transport = config.split('export const GOOGLE_REVIEWS: GoogleReview[] = [')[1].split('];')[0];
  assert.deepEqual([...transport.matchAll(/author: '([^']+)'/g)].map((match) => match[1]), ['Andy B.', 'Valerie I.']);
  assert.match(transport, /author: 'Andy B\.',\s+rating: 5,\s+month: '2026-12',\s+originalLang: 'en'/);
  assert.match(transport, /author: 'Valerie I\.',\s+rating: 5,\s+month: '2026-11',\s+originalLang: 'fr'/);
  assert.match(transport, /piano à queue\.[\s\S]*baby grand piano\./);
  assert.match(transport, /les meubles et les cartons aux étages\.[\s\S]*furniture and boxes upstairs\./);
  assert.doesNotMatch(transport, /Louis|Débarras|Samia|Ivan|Наталья|Blyth|Isinger/);
  assert.match(config, /author: 'Louis C\.'/);
  assert.match(config, /Un immense merci à Débarras Carcassonne !/);
  assert.match(component, /review\.originalLang === lang/);
  assert.match(component, /Translated by Google/);
  assert.match(component, /Traduit par Google/);
  assert.match(component, /review\[lang\]\.continuation/);
  assert.match(component, /Partner business/);
  assert.match(component, /Activité partenaire/);
  assert.match(component, /not included in the Transport Carcassonne Google rating/);
  assert.match(component, /Cet avis n’entre pas dans la note Google/);
  assert.match(component, /<details class="gr__full-review">/);
  assert.doesNotMatch(component, /<script[^>]*application\/ld\+json/);
});

test('service pages select the relevant review in both languages without the partner panel', async () => {
  const [config, reviews, core, stairs] = await Promise.all([
    'data/reviews.config.ts', 'components/GoogleReviews.astro',
    'components/CoreServicePage.astro', 'components/PianoplanPage.astro',
  ].map(path => readFile(new URL('../src/' + path, import.meta.url), 'utf8')));

  assert.match(config, /author: 'Andy B\.'[^}]*placements: \['piano', 'heavy-items'\]/);
  assert.match(config, /author: 'Valerie I\.'[^}]*placements: \['apartment'\]/);
  assert.match(reviews, /review\.placements\?\.includes\(placement\)/);
  assert.match(reviews, /!placement && <aside class="gr__partner"/);
  assert.match(core, /isPiano && <GoogleReviews [^>]*lang=\{lang\} placement="piano"/);
  const flat = core.slice(core.indexOf('id="appartement"'), core.indexOf('id="maison"'));
  assert.match(flat, /<GoogleReviews [^>]*lang=\{lang\} placement="apartment"/);
  assert.match(stairs, /<GoogleReviews [^>]*lang=\{lang\} placement="heavy-items"/);
});
