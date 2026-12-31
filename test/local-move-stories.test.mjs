import test from 'node:test';
import assert from 'node:assert/strict';
import { getLocalMoveStories } from '../src/data/realisations.ts';
import { getLanguageAlternates } from '../src/data/i18n.ts';

test('flat and house examples link to the right local service in each language', () => {
  const fr = getLocalMoveStories('fr');
  const en = getLocalMoveStories('en');
  for (const [type, frenchService, englishService] of [
    ['apartment', '/demenagement-appartement-carcassonne/', '/en/flat-removals-carcassonne/'],
    ['house', '/demenagement-maison-carcassonne/', '/en/house-removals-carcassonne/'],
  ]) {
    assert.ok(fr[type].length > 0, type);
    assert.ok(en[type].length > 0, type);
    const frenchUrls = new Set(fr[type].map(story => story.href));
    for (const story of fr[type]) {
      assert.equal(story.serviceLink.href, frenchService);
      assert.equal(story.href, '/realisations/' + story.slug + '/');
    }
    for (const story of en[type]) {
      assert.equal(story.serviceLink.href, englishService);
      assert.equal(story.href, '/en/our-work/' + story.slug + '/');
      assert.ok(frenchUrls.has(getLanguageAlternates(story.href)?.french), story.href);
    }
  }
});

test('local move examples only use published stories with the required consent', () => {
  for (const lang of ['fr', 'en']) {
    const { apartment, house } = getLocalMoveStories(lang);
    for (const story of [...apartment, ...house]) {
      assert.equal(story.status, 'published');
      assert.equal(story.clientPublicationConsent, true);
      if (story.images.length) assert.equal(story.imagePublicationConsent, true);
    }
  }
});
