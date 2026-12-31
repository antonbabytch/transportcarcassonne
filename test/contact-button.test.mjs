import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

test('one accessible header contact menu serves both mobile and desktop', async () => {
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
  assert.match(component, /'header-contact-options'/);
  assert.match(component, /event.key !== 'Escape'/);
  assert.match(component, /pointerdown/);
  assert.match(component, /env\(safe-area-inset-bottom/);
  assert.match(component, /Contact options/);
  assert.match(component, /Choisir un moyen de contact/);
  assert.equal((header.match(/<ContactButton\b/g) || []).length, 1);
  assert.match(header, /<ContactButton lang=\{lang\} \/>\s*\{languageSwitch/);
  assert.doesNotMatch(header, /class="nav-phone"/);
  assert.doesNotMatch(component, /\.header-contact\s*\{[^}]*display:\s*none/);
  assert.doesNotMatch(layout, /<ContactButton\b|contact-fab|float-cta/);
  const prompt = await readFile(new URL('../src/components/UrgentTransportPrompt.astro', import.meta.url), 'utf8');
  assert.match(prompt, /@media \(width < 1024px\)[^{]*\{\s*\.urgent-prompt\s*\{\s*display:\s*none/);
});
