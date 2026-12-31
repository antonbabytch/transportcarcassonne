import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import sharp from 'sharp';
import { UPPER_FLOOR_GUIDE, PIANOPLAN_PATHS, getLanguageSwitchPath } from '../src/data/i18n.ts';
import { safe, upright, stairs, handling, servicePhotos } from '../src/data/pianoplanPhotos.ts';

test('Pianoplan has reciprocal language routes, honest load limits and quote links', async () => {
  const page = await readFile('src/components/PianoplanPage.astro', 'utf8');
  const article = await readFile('src/content/blog/pianoplan-monte-escalier-carcassonne.md', 'utf8');
  const fr = '/monte-escalier-pianoplan-carcassonne/';
  const en = '/en/pianoplan-stair-climber-carcassonne/';
  assert.equal(getLanguageSwitchPath(fr), en);
  assert.equal(getLanguageSwitchPath(en), fr);
  assert.match(page, /600 kg est la charge maximale nominale/);
  assert.match(page, /L’escalier doit supporter la machine et sa charge/);
  assert.match(page, /service=objet-lourd&source=pianoplan/);
  assert.match(page, /Trois étapes pour une première étude utile/);
  assert.match(page, /Three steps for a useful first assessment/);
  assert.match(page, /Ces images illustrent des utilisations possibles/);
  assert.match(page, /The images here illustrate how a Pianoplan can be used/);
  assert.match(article, /demande de devis.*service=objet-lourd&source=article-pianoplan/);
  assert.match(article, /illustre un exemple de manutention/);
  assert.ok(article.includes(`image: ${handling.image.src}`));
  assert.ok(article.includes(`imageThumbnail: ${handling.image.srcset.split(' ')[0]}`));
  for (const file of ['src/components/PianoplanService.astro', 'src/components/BlogArticle.astro']) {
    assert.doesNotMatch(await readFile(file, 'utf8'), /HNVI|pianoplan-600j-|pianoplan-commandes-/i);
  }
  assert.doesNotMatch(page + article, /HNVI|pianoplan-600j-|pianoplan-commandes-/i);
});

test('upper-floor guides switch languages and keep service and quote links localised', async () => {
  const { fr, en } = UPPER_FLOOR_GUIDE;
  assert.equal(getLanguageSwitchPath(fr), en);
  assert.equal(getLanguageSwitchPath(en), fr);
  for (const [lang, collection, quote, piano] of [
    ['fr', 'blog', '/devis/', '/services/transport-piano/'],
    ['en', 'blog-en', '/en/quote/', '/en/piano-moving-carcassonne/'],
  ]) {
    const slug = UPPER_FLOOR_GUIDE[lang].split('/').at(-2);
    const article = await readFile(`src/content/${collection}/${slug}.md`, 'utf8');
    const links = [...article.matchAll(/\]\((\/[^)]+)\)/g)].map(match => match[1]);
    for (const href of [piano, ...['safe', 'stove', 'fridge'].map(id => PIANOPLAN_PATHS[id][lang]),
      `${quote}?service=objet-lourd&source=pianoplan`]) {
      assert.ok(links.includes(href), `Missing ${href} in ${slug}`);
    }
    assert.ok(links.every(link => link.startsWith('/en/') === (lang === 'en')));
  }
});

test('Pianoplan service photos have distinct views and bilingual descriptions', () => {
  assert.equal(servicePhotos.safe.hero, safe);
  for (const { hero, detail } of Object.values(servicePhotos)) {
    assert.notEqual(hero.image.src, detail.image.src);
    for (const lang of ['fr', 'en']) {
      assert.ok(hero.caption[lang] && detail.caption[lang]);
      assert.ok(hero.alt[lang] && detail.alt[lang]);
    }
  }
});

test('Pianoplan images preserve each supplied frame and stay below 100 KB without metadata', async () => {
  for (const [{ image }, originalWidth, originalHeight] of [
    [safe, 1558, 1009], [upright, 1346, 1168],
    [stairs, 1432, 1098], [handling, 1744, 902],
  ]) {
    assert.ok(image.srcset.includes(`${image.src} ${image.width}w`));
    assert.equal(image.height, Math.round(image.width * originalHeight / originalWidth));
    for (const entry of image.srcset.split(', ')) {
      const [path, descriptor] = entry.split(' ');
      const buffer = await readFile(`public${path}`);
      const info = await sharp(buffer).metadata();
      assert.equal(info.format, 'webp');
      assert.equal(`${info.width}w`, descriptor);
      assert.equal(info.height, Math.round(info.width * originalHeight / originalWidth));
      assert.equal(info.exif, undefined);
      assert.equal(info.xmp, undefined);
      assert.ok(buffer.length < 100000);
    }
  }
});
