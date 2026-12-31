import test from 'node:test';
import assert from 'node:assert/strict';
import { housingMoves } from '../src/data/housingMoves.ts';
import { getLocalMoveStories } from '../src/data/realisations.ts';
import { getLanguageAlternates } from '../src/data/i18n.ts';

test('each housing service has a distinct route, a reciprocal translation and the relevant published story', () => {
  const paths = new Set();
  for (const kind of ['apartment', 'house']) {
    const french = '/' + housingMoves.fr[kind].slug + '/';
    const english = '/en/' + housingMoves.en[kind].slug + '/';
    for (const [lang, path] of [['fr', french], ['en', english]]) {
      assert.deepEqual(getLanguageAlternates(path), { french, english });
      paths.add(path);
      const stories = getLocalMoveStories(lang)[kind];
      assert.ok(stories.length);
      for (const story of stories) {
        assert.equal(story.serviceLink.href, path);
        assert.equal(story.clientPublicationConsent, true);
        assert.equal(story.imagePublicationConsent, true);
      }
    }
  }
  assert.equal(paths.size, 4);
});

test('housing links do not guess the departure address or home size and use localised resources', () => {
  for (const lang of ['fr', 'en']) {
    const { apartment, house } = housingMoves[lang];
    assert.notEqual(apartment.quote.source, house.quote.source);
    assert.notEqual(apartment.metaTitle, house.metaTitle);
    for (const page of [apartment, house]) {
      assert.equal(page.quote.service, 'demenagement-local');
      assert.equal(page.quote.depart, undefined);
      assert.equal(page.quote.logement, undefined);
      assert.equal(page.method.length, 4);
      assert.ok(page.related.some(link => link.href.endsWith('#carcassonne-montreal')));
      for (const { href } of page.related) {
        assert.equal(href.startsWith('/en/'), lang === 'en');
      }
    }
  }
});
