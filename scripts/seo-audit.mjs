import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { extname, join, relative, resolve, sep } from 'node:path';
import sharp from 'sharp';
import { getLanguageAlternates } from '../src/data/i18n.ts';
import { HEAVY_ITEMS, QUOTE_SERVICE_PARAMS, getHeavyQuoteTown } from '../src/data/quoteContext.ts';
import { CITIES } from '../src/data/cities.ts';
import cityPhotos from '../src/data/villePhotos.json' with { type: 'json' };

const origin = 'https://transportcarcassonne.fr';
const fragments = [];
const anchors = new Map();
const services = new Set([...QUOTE_SERVICE_PARAMS, 'trajet-groupe', 'petit-demenagement']);
const invalid = (url) => {
  const params = url.searchParams;
  if (params.has('service') && !services.has(params.get('service'))) return true;
  if (params.has('town') && !getHeavyQuoteTown(params)) return true;
  if (params.has('item') && (params.get('service') !== 'objet-lourd' ||
      !HEAVY_ITEMS.some(item => item.id === params.get('item')))) return true;
  return ['email', 'phone', 'telephone', 'estimation_min', 'estimation_max'].some(key => params.has(key));
};

const root = resolve('dist');
if (!existsSync(root)) {
  console.error('dist/ introuvable. Lancez npm run build avant cet audit.');
  process.exit(1);
}

const walk = dir => readdirSync(dir, { withFileTypes: true }).flatMap(entry => {
  const path = join(dir, entry.name);
  return entry.isDirectory() ? walk(path) : [path];
});
const htmlFiles = walk(root).filter(path => path.endsWith('.html'));
const text = html => html.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, ' ')
  .replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi, ' ')
  .replace(/<[^>]+>/g, ' ')
  .replace(/&(?:nbsp|#160);/gi, ' ')
  .replace(/&amp;/gi, '&')
  .replace(/&#39;|&apos;/gi, "'")
  .replace(/&quot;/gi, '"')
  .replace(/\s+/g, ' ')
  .trim();
const routeFor = file => {
  const rel = relative(root, file).split(sep).join('/');
  if (rel === 'index.html') return '/';
  if (rel.endsWith('/index.html')) return `/${rel.slice(0, -10)}`;
  return `/${rel}`;
};
const pageForHref = href => {
  const clean = decodeURI(href.split('#')[0].split('?')[0]);
  if (!clean || /^(?:https?:|mailto:|tel:|sms:|javascript:)/i.test(clean)) return null;
  const pathname = clean.startsWith('/') ? clean : null;
  if (!pathname) return null;
  // Image/PDF download links point to files, not HTML route directories.
  if (extname(pathname)) return join(root, pathname);
  const candidates = pathname.endsWith('/')
    ? [join(root, pathname, 'index.html')]
    : [join(root, pathname, 'index.html'), join(root, `${pathname}.html`)];
  return candidates.find(existsSync) ?? candidates[0];
};

const errors = [];
const warnings = [];
const pages = [];
const inbound = new Map();
const imageFiles = new Map();
let photos = 0;
const dimensions = async src => {
  const file = pageForHref(src);
  if (!file || !existsSync(file)) return null;
  if (!imageFiles.has(file)) {
    imageFiles.set(file, sharp(file).metadata().catch(() => null));
  }
  return imageFiles.get(file);
};

for (const file of htmlFiles) {
  const html = readFileSync(file, 'utf8');
  const route = routeFor(file);
  if (route === '/__forms.html' || /^\/google[a-z0-9]+\.html$/i.test(route)) continue;
  const title = text(html.match(/<title>([\s\S]*?)<\/title>/i)?.[1] ?? '');
  const description = html.match(/<meta\s+name="description"\s+content="([^"]*)"/i)?.[1] ?? '';
  const canonical = html.match(/<link\s+rel="canonical"\s+href="([^"]*)"/i)?.[1] ?? '';
  const robots = html.match(/<meta\s+name="robots"\s+content="([^"]*)"/i)?.[1] ?? '';
  const h1s = [...html.matchAll(/<h1\b[^>]*>([\s\S]*?)<\/h1>/gi)].map(match => text(match[1]));
  const noindex = /noindex/i.test(robots);

  if (!title) errors.push(`${route}: balise <title> absente`);
  else if (title.length < 30 || title.length > 65) warnings.push(`${route}: titre de ${title.length} caractères`);
  if (!description) errors.push(`${route}: meta description absente`);
  else if (description.length < 70 || description.length > 170) warnings.push(`${route}: description de ${description.length} caractères`);
  if (canonical !== origin + route) errors.push(`${route}: canonical invalide (${canonical || 'absente'})`);
  const alternates = new Map([...html.matchAll(/<link\s+rel="alternate"\s+hreflang="([^"]+)"\s+href="([^"]+)"/gi)]
    .map(m => [m[1], m[2]]));
  const pair = getLanguageAlternates(route);
  if (pair) {
    for (const [locale, dest] of [['fr-FR', pair.french], ['en-GB', pair.english], ['x-default', pair.french]]) {
      if (alternates.get(locale) !== origin + dest || !existsSync(pageForHref(dest))) {
        errors.push(`${route}: hreflang ${locale} doit pointer vers ${dest}`);
      }
    }
  } else if (alternates.size) errors.push(`${route}: traduction absente du répertoire des langues`);
  const ids = [...html.matchAll(/\sid="([^"]+)"/gi)].map(m => m[1]);
  anchors.set(route, new Set(ids));
  // Check visible copy, metadata and structured data, not JS/CSS or a free quote (0 €).
  const schemas = [...html.matchAll(/<script\b[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/gi)];
  const publicCopy = [text(html), title, description, ...schemas.map(m => m[1])].join(' ');
  if (/(?:[1-9][\d\s.,]*€|€\s*[1-9]|"(?:price|lowPrice|highPrice)"\s*:\s*"?[1-9])/i.test(publicCopy) ||
      /devis_estimate_view|id="calc-out"/i.test(html)) {
    errors.push(`${route}: vérifier le retour d’un montant non validé`);
  }
  if (h1s.length !== 1) errors.push(`${route}: ${h1s.length} balise(s) H1`);

  // Check generated HTML, not just the source data: a template can accidentally
  // hard-code a town, preselect a service or drop an option in one language.
  const town = CITIES.find(city => route === city.fr || route === city.en);
  const form = html.match(/<form\b[^>]*\bname="devis-transport"[^>]*>[\s\S]*?<\/form>/i)?.[0];
  // One final invitation at most. A quote form is already the final action.
  const invitations = html.match(/<(?:div|section)\b[^>]*\bclass="(?:footer-invite|cta-section)"/gi) ?? [];
  const hasFinalAction = form || ['/devis/', '/contact/', '/en/contact/', '/merci/', '/en/thank-you/', '/paiement-securise/', '/paiement-confirme/'].includes(route);
  if (invitations.length !== (hasFinalAction ? 0 : 1)) {
    errors.push(`${route}: vérifier le bloc de contact final (${invitations.length} invitation(s))`);
  }
  if (invitations.length) {
    const invite = html.match(/<div\b[^>]*class="footer-invite"[^>]*>([\s\S]*?)<div\b[^>]*class="footer-grid"/i)?.[1] ?? '';
    const actions = [...invite.matchAll(/<a\b[^>]*\shref="([^"]+)"/gi)].map(m => m[1].replace(/&amp;/g, '&'));
    const quotePath = route.startsWith('/en/') ? '/en/quote/' : '/devis/';
    if (actions.length !== 3 || !actions[0].startsWith(quotePath) ||
        !actions[1].startsWith('tel:') || !actions[2].startsWith('https://wa.me/')) {
      errors.push(`${route}: vérifier les liens de devis, de téléphone et de WhatsApp`);
    }
    const heroQuote = html.match(/<div\b[^>]*class="intent-hero__actions"[^>]*>\s*<a\b[^>]*\shref="([^"]+)"/i)?.[1];
    if (heroQuote && actions[0] !== heroQuote.replace(/&amp;/g, '&')) {
      errors.push(`${route}: le devis final doit conserver le contexte du premier bouton`);
    }
  }
  if (town && !form) errors.push(`${route}: formulaire de ville absent`);
  if (town) {
    const base = `/images/villes/${town.slug}`;
    const photo = cityPhotos[town.slug];
    const revision = photo.version ? `?v=${photo.version}` : '';
    const src = `${base}.webp${revision}`;
    const smallWidth = photo.smallWidth ?? 720;
    const smallSrc = `${base}-${smallWidth}.webp`;
    const figures = [...html.matchAll(/<figure\b[^>]*class="town-view"[^>]*>([\s\S]*?)<\/figure>/gi)];
    const picture = figures[0]?.[1] ?? '';
    const creditOk = photo.credit === null
      ? !picture.includes('<figcaption')
      : photo.credit
        ? picture.includes(photo.credit) && !picture.includes('creativecommons.org/') && !picture.includes('commons.wikimedia.org/')
        : picture.includes(photo.source) && picture.includes(photo.licenseUrl) && picture.includes(photo.license);
    if (figures.length !== 1 || !picture.includes(`src="${src}"`) ||
        !Number.isInteger(smallWidth) || smallWidth <= 0 || smallWidth >= photo.width ||
        !picture.includes(`srcset="${smallSrc}${revision} ${smallWidth}w, ${src} ${photo.width}w"`) ||
        !/\salt="[^"]+"/.test(picture) || !creditOk) {
      errors.push(`${route}: vérifier la vue de la ville, le crédit et la licence`);
    }
    if (!html.includes(`property="og:image" content="${origin}${src}"`) ||
        !html.includes(`name="twitter:image" content="${origin}${src}"`) ||
        ![`${base}.webp`, smallSrc].every(path => existsSync(join(root, path)))) {
      errors.push(`${route}: photo locale ou aperçu de partage manquant`);
    }
  }
  if (form) {
    const select = form.match(/<select\b[^>]*\bname="type_demenagement"[^>]*>[\s\S]*?<\/select>/i)?.[0] ?? '';
    const options = [...select.matchAll(/<option\b[^>]*\bvalue="([^"]*)"[^>]*>/gi)];
    const choices = options.map(m => m[1]).filter(Boolean);
    const selected = options.filter(m => /\sselected\b/.test(m[0])).map(m => m[1]);
    const expected = town ? '' : form.match(/data-static-service="([^"]*)"/)?.[1] ?? '';
    if (choices.length !== QUOTE_SERVICE_PARAMS.length || QUOTE_SERVICE_PARAMS.some(key => !choices.includes(key)) ||
        selected.length !== 1 || selected[0] !== expected) {
      errors.push(`${route}: choix de prestation ou présélection incorrecte`);
    }
    if (town) {
      const field = form.match(/<input\b[^>]*\bname="depart_ville"[^>]*>/i)?.[0];
      const departure = field?.match(/\svalue="([^"]*)"/)?.[1] ?? '';
      if (!field || departure !== (town.page === 'guide' ? '' : town.name)) {
        errors.push(`${route}: mauvaise ville de départ`);
      }
    }
  }

  for (const match of html.matchAll(/<img\b[^>]*>/gi)) {
    if (!/\salt=(?:"[^"]*"|'[^']*')/i.test(match[0])) errors.push(`${route}: image sans attribut alt`);
    // The full-screen viewer has no source until opened. Logos are vector assets.
    const { src, srcset, sizes, width, height } = Object.fromEntries(
      [...match[0].matchAll(/\s(\w+)="([^"]*)"/g)].map(([, key, value]) => [key, value])
    );
    if (!src || !/\.(?:webp|jpe?g|avif|png)(?:\?|$)/i.test(src)) continue;
    photos++;
    const original = await dimensions(src);
    if (!original || original.width !== Number(width) || original.height !== Number(height)) {
      errors.push(`${route}: fichier absent ou dimensions incorrectes pour ${src}`);
      continue;
    }
    const options = srcset?.split(',') ?? [];
    if (!sizes || options.length < 2) errors.push(`${route}: variantes adaptatives manquantes pour ${src}`);
    for (const option of options) {
      const [path, descriptor] = option.trim().split(/\s+/);
      const candidate = await dimensions(path);
      // Allow one pixel of rounding when resizing an image proportionally.
      if (!candidate || descriptor !== `${candidate.width}w` ||
          Math.abs(candidate.height - candidate.width * original.height / original.width) > 1) {
        errors.push(`${route}: variante absente ou dimensions incorrectes pour ${option.trim()}`);
      }
    }
  }
  for (const match of schemas) {
    try { JSON.parse(match[1]); }
    catch (error) { errors.push(`${route}: JSON-LD invalide (${error.message})`); }
  }
  for (const match of html.matchAll(/<a\b[^>]*\shref="([^"]+)"/gi)) {
    const url = new URL(match[1].replace(/&amp;/g, '&'), origin + route);
    if (url.origin !== origin) continue;
    const target = pageForHref(url.pathname);
    if (!target || !existsSync(target)) {
      errors.push(`${route}: lien interne cassé vers ${match[1]}`);
      continue;
    }
    const dest = routeFor(target);
    if (route !== dest) inbound.set(dest, (inbound.get(dest) ?? 0) + 1);
    if (url.hash && dest.endsWith('/')) fragments.push([route, dest, decodeURIComponent(url.hash.slice(1))]);
    if (dest === '/devis/' || dest === '/en/quote/') {
      if (invalid(url)) errors.push(`${route}: paramètre de devis non reconnu vers ${dest}`);
      if (route.startsWith('/en/') !== dest.startsWith('/en/') && !/hreflang=/.test(match[0]) &&
          !['/devis/', '/en/quote/'].includes(route)) errors.push(`${route}: mauvaise langue du devis ${dest}`);
    }
  }
  pages.push({ route, title, description, canonical, noindex });
}

for (const [route, dest, fragment] of fragments) {
  if (!anchors.get(dest)?.has(fragment)) errors.push(`${route}: ancre absente ${dest}#${fragment}`);
}
for (const field of ['title', 'description', 'canonical']) {
  const seen = new Map();
  for (const page of pages.filter(page => !page.noindex)) {
    const value = page[field];
    if (!value) continue;
    if (seen.has(value)) errors.push(`${page.route}: ${field} dupliqué avec ${seen.get(value)}`);
    else seen.set(value, page.route);
  }
}
for (const page of pages.filter(page => !page.noindex && page.route !== '/')) {
  if (!inbound.get(page.route)) warnings.push(`${page.route}: page orpheline (aucun lien interne)`);
}

console.log(`Audit SEO statique : ${pages.length} pages HTML`);
console.log(`Images adaptatives : ${photos} emplacements, ${imageFiles.size} fichiers`);
for (const warning of warnings) console.warn(`WARN  ${warning}`);
for (const error of errors) console.error(`ERROR ${error}`);
console.log(`Résultat : ${errors.length} erreur(s), ${warnings.length} avertissement(s)`);
process.exitCode = errors.length ? 1 : 0;
