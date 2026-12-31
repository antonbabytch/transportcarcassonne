// Only explicit measurements belong in a quote. Property type, floor area
// and available space on a shared trip are not measurements of the load.
export function quoteVolume(raw: string | null) {
  return raw && /^\d{1,6}(?:\.\d{1,2})?$/.test(raw) && Number(raw) > 0 ? raw : '';
}

export function quoteTools(
  params: URLSearchParams,
  readInventory = () => sessionStorage.getItem('tc-quote-inventory'),
  lang: 'fr' | 'en' = 'en',
) {
  const volume = quoteVolume(params.get('volume'));
  let inventory = '';
  if (params.get('source') === 'calculateur-volume-visuel' && params.get('inventaire') === '1' && volume) {
    try {
      const raw = readInventory() ?? '';
      if (raw.startsWith('{')) {
        const saved = JSON.parse(raw);
        if (saved.total === Number(volume) && typeof saved[lang] === 'string') {
          inventory = saved[lang].slice(0, 1800);
        }
      } else {
        inventory = raw.slice(0, 1800); // Plain text from an already open tab.
      }
    } catch {
      // A browser blocking session storage can still transfer the volume.
    }
  }

  const cartons: Record<string, string> = {};
  if (params.get('source') === 'calculateur-cartons') {
    for (const name of ['cartons_total', 'cartons_petits', 'cartons_grands', 'cartons_livres']) {
      const raw = params.get(name);
      if (raw && /^\d{1,3}$/.test(raw) && Number(raw) <= 500) cartons[name] = raw;
    }
  }
  return { volume, inventory, cartons };
}

export function quoteRoute(params: URLSearchParams) {
  const service = params.get('service');
  const distance = params.get('distance');
  if (distance === 'local' || distance === 'moins-50-km') return 'local';
  if (distance === 'longue' || distance === 'france' || distance === 'plus-50-km') return 'france';
  if (distance === 'international' || distance === 'etranger') return 'international';
  if (service === 'demenagement-local') return 'local';
  if (service === 'demenagement-longue-distance') return 'france';
  if (service === 'demenagement-international') return 'international';
  return '';
}

// The short form uses its existing, editable Netlify message field for
// calculator results. A volume or box count doesn't identify a service.
export function englishToolDetails({ volume, inventory, cartons }: ReturnType<typeof quoteTools>) {
  const counts = [
    cartons.cartons_petits && `${cartons.cartons_petits} small`,
    cartons.cartons_grands && `${cartons.cartons_grands} large`,
    cartons.cartons_livres && `${cartons.cartons_livres} for books`,
  ].filter(Boolean);
  return [
    volume && `Volume: ${volume} m³`,
    inventory && `Inventory: ${inventory}`,
    cartons.cartons_total && `Estimated boxes: ${cartons.cartons_total}${counts.length ? ` (${counts.join(', ')})` : ''}`,
  ].filter(Boolean).join('\n');
}

export function prepareQuoteForm(form: HTMLFormElement, lang: 'fr' | 'en') {
  const date = form.querySelector<HTMLInputElement>('input[type="date"]');
  if (date) date.min = new Intl.DateTimeFormat('sv-SE', { timeZone: 'Europe/Paris' }).format(new Date());

  const phone = form.querySelector<HTMLInputElement>('input[type="tel"]');
  if (phone) {
    const validate = () => {
      const digits = phone.value.replace(/\D/g, '');
      const valid = !phone.value || (digits.length >= 6 && /^[+\d\s()./-]+$/.test(phone.value));
      phone.setCustomValidity(valid ? '' : lang === 'en' ? 'Enter a valid phone number.' : 'Indiquez un numéro de téléphone valide.');
    };
    phone.addEventListener('input', validate);
    phone.addEventListener('change', validate);
    validate();
  }
}

// Do not interpolate user-entered text into HTML, analytics events or links.
export function showProject(list: HTMLElement, rows: string[]) {
  list.replaceChildren(...rows.filter(Boolean).map(row => {
    const item = document.createElement('li');
    item.textContent = row;
    return item;
  }));
}
