// A tab has one active detailed quote. Only a deliberate trip to the calculator or
// language switch can bridge different forms. Never persist contact or consent.
export const draftKey = 'transport-carcassonne-devis-v1';

type Fields = Record<string, string>;
type Project = {
  scope: string;
  next?: string;
  step: number;
  fields: Fields;
  inventory: string;
};

export function projectScope(url: URL) {
  const keys = ['service', 'source', 'urgent', 'formule', 'context', 'distance', 'logement',
    'depart', 'arrivee', 'date', 'volume', 'volume_max', 'inventaire', 'town', 'item',
    'cartons_total', 'cartons_petits', 'cartons_grands', 'cartons_livres'];
  return JSON.stringify({ page: url.pathname, ...Object.fromEntries(keys.map(key => [key, url.searchParams.get(key)])) });
}

export function readProject(url: URL, store = () => window.sessionStorage): Project | null {
  try {
    const saved: Project & { service?: string } = JSON.parse(store().getItem(draftKey) || 'null');
    // Keep an in-progress French quote when a tab spans a deployment.
    // The previous wizard saved {service, fields}, with no step or scope.
    if (saved && saved.scope === undefined && url.pathname === '/devis/' &&
        typeof saved.service === 'string' && validFields(saved.fields)) {
      const returning = url.searchParams.get('source') === 'calculateur-volume-visuel';
      if (!returning && saved.service !== (url.searchParams.get('service') ?? '')) return null;
      return {
        scope: projectScope(url), step: returning ? 2 : 0, inventory: '',
        next: returning ? 'volume' : undefined,
        fields: { ...saved.fields, type_demenagement: saved.service },
      };
    }
    if (!saved || typeof saved.scope !== 'string' || typeof saved.inventory !== 'string' ||
      !validFields(saved.fields) ||
      !Number.isInteger(saved.step) || saved.step < 0 || saved.step > 4) return null;
    const scope = projectScope(url);
    const fromTool = saved.next === 'volume' && url.searchParams.get('source') === 'calculateur-volume-visuel';
    if (saved.scope === scope || saved.next === scope || fromTool) return saved;
  } catch { /* A browser may disable session storage. */ }
  return null;
}

type Control = HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement;
function validFields(value: unknown): value is Fields {
  return !!value && typeof value === 'object' && !Array.isArray(value)
    && Object.values(value).every(field => typeof field === 'string');
}
const excluded = new Set(['nom', 'telephone', 'email', 'consentement_confidentialite', 'bot-field']);
const option = (control: Control) => control.type === 'checkbox' || control.type === 'radio';

export function projectValues(controls: Control[]) {
  const fields: Fields = {};
  for (const control of controls) {
    const key = control.name || control.id;
    if (!key || excluded.has(key)) continue;
    if (option(control) && !(control as HTMLInputElement).checked) {
      fields[key] ??= '';
    } else {
      fields[key] = control.value;
    }
  }
  return fields;
}

export function restoreValues(controls: Control[], fields: Fields) {
  for (const control of controls) {
    const key = control.name || control.id;
    const saved = fields[key];
    if (typeof saved !== 'string' || excluded.has(key)) continue;
    if (option(control)) (control as HTMLInputElement).checked = saved === control.value;
    else control.value = saved;
  }
}

export function saveProject(project: Project, store = () => window.sessionStorage) {
  try {
    store().setItem(draftKey, JSON.stringify(project));
    return true;
  } catch {
    return false;
  }
}

// The browser's Back button can reopen the same calculator without passing
// through the wizard's "open calculator" link a second time.
export function resumeCalculation(store = () => window.sessionStorage) {
  try {
    const saved = JSON.parse(store().getItem(draftKey) || 'null');
    if (!saved?.scope) return;
    const { source } = JSON.parse(saved.scope);
    if (source === 'calculateur-volume-visuel') saveProject({ ...saved, next: 'volume' }, store);
  } catch { /* No draft to resume. */ }
}

export function linkProject(form: HTMLFormElement, save: (next?: string) => boolean) {
  document.addEventListener('click', event => {
    const link = event.target instanceof Element && event.target.closest<HTMLAnchorElement>('a[data-language-switch], a[data-open-volume]');
    if (!link || event.defaultPrevented || link.origin !== location.origin) return;
    const target = new URL(link.href);
    const calculator = link.hasAttribute('data-open-volume');
    if (!calculator && !['/devis/', '/en/quote/'].includes(target.pathname)) return;
    if (!save(calculator ? 'volume' : projectScope(target))) {
      // Keep the original form intact in browsers with storage disabled.
      link.target = '_blank';
      link.rel = 'noopener';
    }
  });
  form.addEventListener('lead-accepted', () => {
    try { sessionStorage.removeItem(draftKey); } catch { /* optional storage */ }
  });
}

export function combineDetails(notes: string, ...generated: string[]) {
  return [notes, ...generated].map(line => line.trim()).filter(Boolean).join('\n');
}

// Each pair of translated landing pages shares its own short form. A quote
// for another town or service must never inherit these values.
export function shortProject(form: HTMLFormElement, page: string,
  controls: Control[] = ['type_demenagement', 'depart_ville', 'arrivee_ville', 'date', 'message']
    .map(name => form.elements.namedItem(name) as Control),
  store = () => window.sessionStorage) {
  const key = 'tc-short-quote:' + page;
  try {
    const saved = JSON.parse(store().getItem(key) || 'null');
    if (validFields(saved)) restoreValues(controls, saved);
  } catch { /* Leave the page defaults intact. */ }
  const save = () => {
    try { store().setItem(key, JSON.stringify(projectValues(controls))); }
    catch { /* The form remains editable without storage. */ }
  };
  const remember = (event: Event) => {
    if (controls.includes(event.target as Control)) save();
  };
  form.addEventListener('input', remember);
  form.addEventListener('change', remember);
  form.addEventListener('lead-accepted', () => {
    try { store().removeItem(key); } catch { /* optional storage */ }
  });
  return save;
}
