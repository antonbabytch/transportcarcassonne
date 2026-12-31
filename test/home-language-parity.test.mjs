import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { HOME_EN } from '../src/data/homeEnglish.ts';
import { SERVICES } from '../src/data/services.ts';
import { ADDITIONAL_SERVICES } from '../src/data/additionalServices.ts';
import { SERVICE_ROUTE_PAIRS, serviceDirectory, serviceLink } from '../src/data/serviceDirectory.ts';
import { getLanguageAlternates } from '../src/data/i18n.ts';

const source = path => readFile(new URL(`../${path}`, import.meta.url), 'utf8');

test('both home URLs use the same localized hero, layouts and quote form', async () => {
  for (const [path, element] of [['src/pages/index.astro', /<HomePage \/>/], ['src/pages/en/index.astro', /<HomePage lang="en" \/>/]]) {
    const html = await source(path);
    assert.match(html, /import HomePage from/);
    assert.match(html, element);
  }
  const home = await source('src/components/HomePage.astro');
  for (const component of ['DeliveryHero', 'GoogleReviews', 'ComboOffer', 'QuoteForm']) {
    assert.match(home, new RegExp(`<${component} lang=\\{lang\\}`));
  }
  const hero = await source('src/components/DeliveryHero.astro');
  assert.match(hero, /id="dvan"/);
  assert.match(hero, /delivery-mobile\.mp4.*delivery\.mp4/);
  assert.match(hero, /prefers-reduced-motion: reduce/);
  assert.match(hero, /href="#services"/);
  assert.doesNotMatch(hero, /tel:|phoneDisplay/);
  assert.match(hero, /service-hero&service=demenagement-local#quote/);
  assert.match(hero, /service-hero&service=demenagement-local#devis-wizard-title/);
  assert.match(home, /<GoogleReviews [^>]+ preview \/>/);
  const afterServices = home.split('id="services"')[1]?.split('</section>')[1] ?? '';
  assert.match(afterServices, /^\s*<WorkGallery preview lang=\{lang\} \/>\s*<GoogleReviews\b/);
  assert.match(home, /id="zones"/);
  assert.match(home, /href=\{city\[lang\]\}/);
  assert.match(home, /serviceDirectory\(lang\)/);
  const header = await source('src/components/Header.astro');
  assert.match(header, /serviceDirectory\(lang\)/);
  assert.match(header, /CITIES\.map\(city =>/);
  assert.doesNotMatch(header, /CITIES\.slice|24[–-]48/);
  assert.match(header, /aria-controls="mobile-menu"/);
  assert.match(header, /event.key !== 'Escape'/);
});

test('one directory covers every service once, with reciprocal translations or an explicit French label', () => {
  const fr = serviceDirectory('fr');
  const en = serviceDirectory('en');
  assert.deepEqual(fr.map(group => group.id), ['moving', 'delivery', 'heavy']);
  const french = fr.flatMap(group => group.links.map(item => item.href));
  const english = en.flatMap(group => group.links);
  assert.equal(new Set(french).size, french.length);
  assert.equal(new Set(english.map(item => item.href)).size, french.length);
  const expected = [
    ...SERVICES.map(service => `/services/${service.slug}/`),
    ...ADDITIONAL_SERVICES.map(service => `/${service.slug}/`),
    ...SERVICE_ROUTE_PAIRS.map(([href]) => href),
    '/trajets-groupes/', '/prestataire-livraison-magasins-carcassonne/', '/objet-oublie-transport-urgent-carcassonne/',
  ];
  assert.deepEqual(new Set(french), new Set(expected));
  for (const [index, href] of french.entries()) {
    const item = english[index];
    if (item.hreflang === 'fr-FR') {
      assert.equal(item.href, href);
      assert.match(item.label, /\(FR\)$/);
      assert.equal(getLanguageAlternates(href), null);
    } else {
      assert.ok(item.href.startsWith('/en/'), href);
      assert.deepEqual(getLanguageAlternates(item.href), { french: href, english: item.href });
      assert.deepEqual(getLanguageAlternates(href), { french: href, english: item.href });
    }
  }
  for (const guide of HOME_EN.guides) {
    assert.ok(getLanguageAlternates(guide.href)?.english.startsWith('/en/'), guide.href);
  }
});

test('the general heavy items hub is distinct from the piano service', () => {
  assert.equal(serviceLink('heavy', 'fr').href, '/monte-escalier-pianoplan-carcassonne/');
  assert.equal(serviceLink('heavy', 'en').href, '/en/pianoplan-stair-climber-carcassonne/');
  assert.equal(serviceLink('piano', 'fr').href, '/services/transport-piano/');
  assert.equal(serviceLink('piano', 'en').href, '/en/piano-moving-carcassonne/');
});

test('the service cards and both home languages do not advertise unconfirmed rates', async () => {
  for (const file of ['components/HomePage.astro', 'components/DeliveryHero.astro', 'components/ServiceCard.astro', 'data/homeEnglish.ts', 'data/services.ts']) {
    assert.doesNotMatch(await source('src/' + file), /priceFrom|€|devis intelligent|online range/i);
  }
});
