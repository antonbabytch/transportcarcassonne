// The header, mobile menu, result panel, page CTA and footer share one initial
// URL. Keep these links in sync, including when a user clears the calculator.
export function quoteLinks(anchor: HTMLAnchorElement) {
  const initial = new URL(anchor.href);
  const links = Array.from(anchor.ownerDocument.querySelectorAll<HTMLAnchorElement>('a[href]'))
    .filter(link => link.href === initial.href);
  return (fields: Record<string, number>) => {
    const url = new URL(initial);
    for (const [key, value] of Object.entries(fields)) url.searchParams.set(key, String(value));
    for (const link of links) link.href = url.href;
  };
}

export function packingList(base: number, occupants: number, factor: number) {
  const total = Math.max(8, Math.round((base + (occupants - 1) * 6) * factor));
  const bookShare = factor > 1 ? .19 : factor < 1 ? .12 : .16;
  const books = Math.max(1, Math.round(total * bookShare));
  const standard = total - books;
  const small = Math.max(2, Math.round(standard * .4));
  const large = Math.max(2, standard - small);
  const tape = Math.max(2, Math.ceil(total / 10));
  const bubble = Math.max(10, Math.ceil((small * 1.1 + books * .35) / 5) * 5);
  return {
    total, small, large, books, tape, bubble,
    fields: { cartons_total: total, cartons_petits: small, cartons_grands: large, cartons_livres: books },
  };
}

interface InventoryLine { name: string; otherName?: string; qty: number; volume: number; }

export function inventorySummary(
  selection: InventoryLine[],
  getStorage: () => Pick<Storage, 'setItem' | 'removeItem'> = () => window.sessionStorage,
  lang: 'fr' | 'en' = 'en',
) {
  const total = Math.round(selection.reduce((sum, item) => sum + item.volume * item.qty, 0) * 100) / 100;
  const units = selection.reduce((sum, item) => sum + item.qty, 0);
  const fields: Record<string, number> = {};
  if (total > 0) fields.volume = total;

  // Custom item names are free text. Never include them in a link, analytics
  // or referrer. The quote form reads them from this tab only when flagged.
  const key = 'tc-quote-inventory';
  try {
    const storage = getStorage();
    if (selection.length) {
      const display = (target: 'fr' | 'en') => selection
        .map(item => `${item.qty} × ${target === lang ? item.name : item.otherName ?? item.name}`)
        .join(', ').slice(0, 1200);
      storage.setItem(key, JSON.stringify({ total, fr: display('fr'), en: display('en') }));
      fields.inventaire = 1;
    } else {
      storage.removeItem(key);
    }
  } catch {
    // Storage is optional: the volume can still travel to the quote form.
  }
  return { total, units, fields };
}
