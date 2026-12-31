import { getHeavyQuoteTown, HEAVY_ITEMS } from '../data/quoteContext.ts';
import { shortProject } from './quote-draft.ts';

const services = {
  up: 'Montée par l’escalier', down: 'Descente par l’escalier',
  onsite: 'Déplacement sur place', transport: 'Avec transport',
};

interface Project {
  item: string; service: string; town: string; destination: string;
  weight: string; model: string; access: string; notes: string; date: string;
}

// Use the existing Netlify schema. Keep the essential information first for
// the short Telegram summary; the full inventory goes to the owner by email.
export function heavyFields(project: Project) {
  const { item, service, town, destination, weight, model, access, notes, date } = project;
  const label = HEAVY_ITEMS.find(choice => choice.id === item)?.fr;
  if (!label || !Object.hasOwn(services, service)) throw new Error('Invalid heavy item request');
  return {
    type_trajet: 'Pianoplan · ' + services[service as keyof typeof services],
    objet_piano: item === 'piano' ? 'oui' : 'non',
    arrivee_ville: service === 'transport' ? destination : town,
    flexibilite_date: date ? '' : 'tres-flexible',
    inventaire_details: [
      label + ' · ' + (weight ? weight + ' kg' : 'poids à préciser'),
      model && 'Modèle / dimensions : ' + model, 'Accès : ' + access, notes,
    ].filter(Boolean).join('\n'),
  };
}

export function initHeavyQuote(form: HTMLFormElement) {
  const field = (name: string) => form.elements.namedItem(name) as HTMLInputElement;
  const item = form.querySelector<HTMLSelectElement>('#heavy-item')!;
  const service = form.querySelector<HTMLSelectElement>('#heavy-service')!;
  const destination = form.querySelector<HTMLInputElement>('#heavy-destination')!;
  const model = form.querySelector<HTMLInputElement>('#heavy-model')!;
  const weight = form.querySelector<HTMLInputElement>('#heavy-weight')!;
  const access = form.querySelector<HTMLInputElement>('#heavy-access')!;
  const notes = form.querySelector<HTMLTextAreaElement>('#heavy-notes')!;
  const en = document.documentElement.lang.startsWith('en');
  const params = new URLSearchParams(location.search);
  const pref = params.get('item');
  if (pref && HEAVY_ITEMS.some(entry => entry.id === pref)) item.value = pref;
  const town = getHeavyQuoteTown(params);
  const departure = field('depart_ville');
  if (town && !departure.value) departure.value = town.name;
  const date = field('date_souhaitee');
  shortProject(form, 'heavy:' + [town?.slug, item.value].join(':'), [
    item, service, departure, destination, model, weight, access, date, notes,
  ]);
  date.min = new Intl.DateTimeFormat('sv-SE', { timeZone: 'Europe/Paris' }).format(new Date());

  function update() {
    const transport = service.value === 'transport';
    destination.disabled = !transport;
    destination.required = transport;
    form.querySelector<HTMLElement>('#destination')!.hidden = !transport;
    model.required = item.value === 'other';
    form.querySelector<HTMLElement>('#model-required')!.hidden = !model.required;
    model.placeholder = model.required ? (en ? 'Name the item' : 'Précisez l’objet') : (en ? 'e.g. 90 × 75 × 180 cm' : 'Ex. 90 × 75 × 180 cm');
  }
  service.addEventListener('change', update);
  item.addEventListener('change', update);
  update();

  // Keep the header, mobile menu and footer on this form, not the house move wizard.
  const crumb = document.querySelector(':is(.breadcrumbs, .en-breadcrumbs) [aria-current="page"]');
  if (crumb) crumb.textContent = en ? 'Heavy item quote' : 'Devis pour un objet lourd';
  document.querySelectorAll<HTMLAnchorElement>('.site-nav a, #mobile-menu a, footer a').forEach(link => {
    if (link.origin === location.origin && link.pathname === location.pathname && !link.hasAttribute('data-language-switch')) {
      link.setAttribute('href', '#heavy-form');
    }
  });
  function project(): Project {
    return {
      item: item.value, service: service.value, town: field('depart_ville').value.trim(),
      destination: destination.disabled ? '' : destination.value.trim(),
      weight: weight.value, model: model.value.trim(), access: access.value.trim(),
      date: date.value, notes: notes.value.trim(),
    };
  }
  form.addEventListener('submit', event => {
    for (const input of [field('depart_ville'), destination, access, model, field('nom'), field('telephone')]) {
      input.value = input.value.trim();
    }
    if (!form.reportValidity() || !/\d{6}/.test(field('telephone').value.replace(/\D/g, ''))) {
      event.preventDefault();
      const phone = field('telephone');
      if (form.checkValidity()) {
        phone.setCustomValidity(en ? 'Enter a valid phone number.' : 'Indiquez un numéro de téléphone valide.');
        phone.reportValidity();
        phone.addEventListener('input', () => phone.setCustomValidity(''), { once: true });
      }
      return;
    }
    const fields = heavyFields(project());
    for (const [name, value] of Object.entries(fields)) field(name).value = value;
  });

  // Drafts are alternatives, not a second submission. Never include contact
  // details, addresses or free text in a third-party link.
  form.querySelectorAll<HTMLButtonElement>('.draft-actions button').forEach(button => {
    button.addEventListener('click', () => {
      const body = [
        en ? 'Hello, I’d like a quote for a heavy item.' : 'Bonjour, je souhaite un devis pour un objet lourd.',
        item.value && item.selectedOptions[0].text, service.value && service.selectedOptions[0].text,
        weight.validity.valid && weight.value && weight.value + ' kg',
        en ? 'Town and floors: ' : 'Commune et étages : ',
      ].filter(Boolean).join('\n');
      if (button.value === 'email') {
        const subject = en ? 'Heavy item quote' : 'Devis pour un objet lourd';
        location.href = 'mailto:' + form.dataset.email + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
      } else {
        window.open('https://wa.me/' + form.dataset.phone + '?text=' + encodeURIComponent(body), '_blank', 'noopener,noreferrer');
      }
    });
  });
  form.querySelector<HTMLButtonElement>('button[type="submit"]')!.disabled = false;
}
