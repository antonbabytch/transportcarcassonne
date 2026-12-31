import test from 'node:test';
import { readFile } from 'node:fs/promises';
import assert from 'node:assert/strict';
import { getQuoteLanguageSwitchPath, setUrgentMessage, urgentQuote } from '../src/data/quoteContext.ts';
import { quoteLinks } from '../src/scripts/moving-tools.ts';

test('Netlify recognises all named fields on both forms, including the native deadline fallback', async () => {
  const contracts = (await readFile('public/__forms.html', 'utf8')).split(/<form\b/).slice(1);
  const names = source => new Set(Array.from(source.matchAll(/\bname="([a-z0-9_-]+)"/g), match => match[1]));
  for (const [component, id] of [['QuoteWizard', 'devis-intelligent'], ['QuoteForm', 'devis-transport']]) {
    const markup = (await readFile('src/components/' + component + '.astro', 'utf8')).split('<form')[1].split('</form>')[0];
    const contract = contracts.find(form => form.includes('name="' + id + '"')).split('</form>')[0];
    const fields = names(markup.replace(/<slot\b[^>]*>/g, ''));
    assert.ok(fields.has('urgent_deadline'));
    assert.deepEqual(fields, names(contract));
  }
});

test('switches keep the urgent route, never contact details or deadlines', () => {
  const query = '?source=landing-urgent&service=transport-meubles&distance=local&urgent=1';
  const fr = new URL(getQuoteLanguageSwitchPath('/en/quote/', query + '&message=private&urgent_deadline=private&email=private'), 'https://example.test');
  const en = new URL(getQuoteLanguageSwitchPath('/devis/', fr.search), fr);
  assert.equal(fr.pathname + fr.hash, '/devis/#devis-wizard-title');
  assert.equal(en.pathname + en.hash, '/en/quote/#quote');
  for (const link of [fr, en]) {
    assert.deepEqual(Object.fromEntries(link.searchParams), Object.fromEntries(new URLSearchParams(query)));
  }
  const other = getQuoteLanguageSwitchPath('/devis/', '?source=private&urgent=1&distance=private');
  assert.equal(other, '/en/quote/?urgent=1#quote');
  assert.equal(urgentQuote(new URLSearchParams('urgent=1&urgent=0')), null);
  assert.equal(urgentQuote(new URLSearchParams('urgent=0')), null);
});

test('urgent deadline and untouched customer notes share one existing message on every attempt', () => {
  const notes = 'Collect before lunch.\n3rd floor, no lift. Order #14.';
  const data = new FormData();
  data.set('message', notes);
  data.set('urgent_deadline', 'Today by 4 pm');
  data.set('request_context', '');
  setUrgentMessage(data);
  setUrgentMessage(data);
  assert.deepEqual(data.getAll('message'), ['Urgent transport · Deadline: Today by 4 pm\n' + notes]);
  assert.deepEqual(data.getAll('request_context'), ['transport-urgent-local']);
  assert.equal(data.has('urgent_deadline'), false);
  const noTime = new FormData();
  noTime.set('urgent_deadline', '');
  setUrgentMessage(noTime);
  assert.equal(noTime.get('message'), 'Urgent transport');
});

test('calculator changes preserve the direct quote anchor', () => {
  const anchor = { href: 'https://example.test/en/quote/?source=calculateur-cartons#quote' };
  anchor.ownerDocument = { querySelectorAll: () => [anchor] };
  quoteLinks(anchor)({ cartons_total: 12 });
  assert.equal(anchor.href, 'https://example.test/en/quote/?source=calculateur-cartons&cartons_total=12#quote');
});
