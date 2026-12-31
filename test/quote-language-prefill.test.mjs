import test from 'node:test';
import assert from 'node:assert/strict';
import {
  QUOTE_SERVICE_PARAMS,
  QUOTE_SERVICES,
  getEnglishQuotePrefill,
  getPriceSelection,
  getQuoteLanguageSwitchPath,
  resolveQuotePrefill,
} from '../src/data/quoteContext.ts';
import { getLanguageSwitchPath } from '../src/data/i18n.ts';
import { serviceLink } from '../src/data/serviceDirectory.ts';

test('short form choices correspond to unique bilingual services', () => {
  assert.equal(new Set(QUOTE_SERVICES.map(item => item.id)).size, QUOTE_SERVICES.length);
  for (const service of QUOTE_SERVICES) {
    for (const language of ['fr', 'en']) {
      assert.ok(service[language].trim());
      const href = serviceLink(service.id, language).href;
      assert.equal(href.startsWith('/en/'), language === 'en');
    }
  }
});

test('English quote query prefill accepts only services rendered by QuoteForm', () => {
  assert.deepEqual([...QUOTE_SERVICE_PARAMS], [
    'demenagement-local',
    'demenagement-longue-distance',
    'demenagement-international',
    'transport-meubles',
    'livraison-leboncoin-carcassonne',
    'transport-box-stockage-carcassonne',
    'transport-etudiant-carcassonne',
    'transport-piano',
    'objet-lourd',
    'evacuation-dechets-metaux',
    'mission-logistique',
  ]);

  for (const service of QUOTE_SERVICE_PARAMS) {
    assert.deepEqual(getEnglishQuotePrefill(`?service=${service}`), { service, context: null });
  }
  assert.deepEqual(getEnglishQuotePrefill('?service=demenagement-entreprise&email=person%40example.com'), {
    service: null,
    context: null,
  });
});

test('business is the only automatic English quote context', () => {
  assert.deepEqual(getEnglishQuotePrefill('?context=business'), {
    service: 'demenagement-local',
    context: 'business',
  });
  assert.deepEqual(getEnglishQuotePrefill('?context=private&service=transport-piano'), {
    service: 'transport-piano',
    context: null,
  });
});

test('static prefilled embeds retain precedence and query prefill is opt-in', () => {
  assert.deepEqual(
    resolveQuotePrefill('transport-piano', '?service=demenagement-local&context=business', true),
    { service: 'transport-piano', context: null },
  );
  assert.deepEqual(
    resolveQuotePrefill('', '?service=transport-meubles', false),
    { service: null, context: null },
  );
});

test('calculator selections survive a language switch without forwarding customer details', () => {
  for (const [distance, service] of [['local', 'demenagement-local'], ['longue', 'demenagement-longue-distance']]) {
    const choice = `?source=calculateur-prix&logement=t2&distance=${distance}`;
    const en = getQuoteLanguageSwitchPath('/devis/', choice + '&email=private&message=private');
    assert.equal(en, `/en/quote/${choice}&service=${service}`);
    const params = new URL(en, 'https://example.test').searchParams;
    assert.equal(getPriceSelection(params).housing.en, '1 bedroom (T2)');
    assert.equal(getQuoteLanguageSwitchPath('/en/quote/', params), '/devis/' + choice);
  }
  for (const params of ['logement=other', 'logement=t2&context=business', 'logement=t2&service=objet-lourd']) {
    assert.equal(getPriceSelection('?source=tarifs&distance=local&' + params), null);
  }
});

test('other quote language switches preserve only allowlisted service and business context', () => {
  const cases = [
    [
      '/devis/',
      '?service=demenagement-local&logement=bureau&source=home&depart=Carcassonne&utm_source=campaign&email=person%40example.com',
      '/en/quote/?service=demenagement-local&context=business',
    ],
    [
      '/en/quote/',
      '?service=demenagement-local&context=business&source=home&arrivee=London&name=Person',
      '/devis/?service=demenagement-local&logement=bureau',
    ],
    ['/en/quote/', '?context=business', '/devis/?service=demenagement-local&logement=bureau'],
    ['/devis/', '?service=objet-lourd&source=pianoplan', '/en/quote/?service=objet-lourd'],
    ['/en/quote/', '?service=objet-lourd&source=pianoplan', '/devis/?service=objet-lourd'],
    ['/en/quote/', '?service=unsupported&context=private&telephone=123', '/devis/'],
  ];

  for (const [pathname, search, expected] of cases) {
    assert.equal(getQuoteLanguageSwitchPath(pathname, search), expected);
    assert.equal(getLanguageSwitchPath(pathname, search), expected);
  }
});
