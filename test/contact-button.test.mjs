import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

test('header and mobile contact buttons share an accessible call and WhatsApp disclosure', async () => {
  const component = await readFile(new URL('../src/components/ContactButton.astro', import.meta.url), 'utf8');
  const layout = await readFile(new URL('../src/layouts/BaseLayout.astro', import.meta.url), 'utf8');
  const header = await readFile(new URL('../src/components/Header.astro', import.meta.url), 'utf8');
  assert.equal((component.match(/<summary\b/g) || []).length, 1);
  assert.match(component, /<details[^>]+data-contact-menu>/);
  assert.equal((component.match(/<a href=/g) || []).length, 2);
  assert.match(component, /tel:\$\{SITE.phone\}/);
  assert.match(component, /https:\/\/wa.me\/\$\{SITE.phoneWhatsapp\}/);
  assert.match(component, /aria-controls=\{panelId\}/);
  assert.match(component, /id=\{panelId\}/);
  assert.match(component, /'header-contact-options' : 'contact-fab-options'/);
  assert.match(component, /event.key !== 'Escape'/);
  assert.match(component, /pointerdown/);
  assert.match(component, /env\(safe-area-inset-bottom/);
  assert.match(component, /Contact options/);
  assert.match(component, /Choisir un moyen de contact/);
  assert.equal((layout.match(/<ContactButton\b/g) || []).length, 1);
  assert.match(header, /<ContactButton lang=\{lang\} variant="header"/);
  assert.doesNotMatch(header, /class="nav-phone"/);
  assert.match(component, /@media \(width < 1024px\) \{\s*\.header-contact \{ display: none; \}/);
  assert.match(component, /@media \(min-width: 1024px\) \{ \.contact-fab \{ display: none; \}/);
  assert.doesNotMatch(layout, /float-cta/);
});
