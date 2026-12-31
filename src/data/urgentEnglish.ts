import { HIGH_INTENT_PAGES, type HighIntentPage } from './highIntentPages';

export const URGENT_EN: HighIntentPage = {
  slug: 'urgent-transport-carcassonne',
  eyebrow: 'Local express transport · Availability checked by phone',
  title: 'Express transport in Carcassonne today or tomorrow',
  metaTitle: 'Urgent Transport Carcassonne | Today or Tomorrow',
  metaDescription: 'Need furniture, boxes or a small load moved in Carcassonne today or tomorrow? Call to check availability, access and price before booking.',
  intro: 'Call us to check the earliest available slot. We’ll agree the price and timing with you before we set off.',
  quote: HIGH_INTENT_PAGES.urgent.quote,
  primaryCta: 'Send a written request',
  phoneCta: 'Call now · 06 80 87 30 47',
  ctaTitle: 'Need a quick answer?',
  ctaSubtitle: 'Calling is quickest. A written request alone does not reserve a slot.',
  contextTitle: 'What can we move at short notice?',
  context: [
    'We collect small loads in Carcassonne and nearby towns. Let us know whether the furniture is dismantled, the boxes are packed or the shop order is paid for and ready to collect.',
  ],
  profiles: [
    { title: 'Furniture or a purchase', text: 'A sofa, table, wardrobe, bed or appliance to collect from a private seller or a Carcassonne shop.' },
    { title: 'A small local move', text: 'A few pieces of furniture and some boxes between nearby addresses, with the items ready and access confirmed.' },
    { title: 'A one-off business request', text: 'Local delivery for a shop, office, rental property or customer who needs a short-notice slot.' },
  ],
  method: [],
  checklistTitle: 'Four details for your call',
  checklistIntro: 'If an item is bulky, a photo of it and the tightest doorway can help us check the fit.',
  checklist: [
    'Collection and delivery addresses',
    'Earliest collection and latest delivery time',
    'Items, quantities and approximate dimensions',
    'Floors, lifts, narrow passages and parking at both ends',
  ],
  callout: {
    title: 'Before we confirm',
    text: 'We check the vehicle, crew and travel time. A heavy item or a tight staircase may need different equipment or a later slot.',
  },
  faqs: [
    { q: 'Can you come today or tomorrow?', a: 'A short trip with a small load may fit today’s schedule. If not, we can check the next day. Please wait for us to confirm the time before arranging a handover.' },
    { q: 'Can you move just one sofa or appliance?', a: 'Yes, we can assess a single-item move. Tell us the dimensions, weight if known, floors, lift and any narrow passages.' },
    { q: 'Can you collect a purchase from a shop?', a: 'Yes, if it is paid for, ready for collection, accessible and can fit the vehicle. Share the shop name, collection window, dimensions and delivery address.' },
    { q: 'How much does urgent local transport cost?', a: 'It depends on distance, volume, access, handling time, the team and the slot. We tell you the full price before you confirm.' },
    { q: 'Which towns do you cover for urgent requests?', a: 'We prioritise Carcassonne and nearby towns, including Trèbes, Cazilhac, Palaja, Pennautier, Villemoustaussou and Berriac. We can assess other destinations depending on the route and schedule.' },
  ],
  related: [
    { label: 'Furniture transport', href: '/en/furniture-transport-carcassonne/', text: 'One or more items, online purchases and local deliveries.' },
    { label: 'Shop collection and delivery', href: '/en/furniture-delivery-carcassonne/', text: 'Collection and delivery of bulky purchases in Carcassonne.' },
    { label: 'Small removals', href: '/en/small-removals-carcassonne/', text: 'Studios, a few pieces of furniture and small loads.' },
    { label: 'Price guide', href: '/en/removal-prices-carcassonne/', text: 'See what affects the price of your move.' },
    { label: 'Forgotten items or documents (FR)', href: '/objet-oublie-transport-urgent-carcassonne/', text: 'A document, keys or bag left behind and needed elsewhere in the region.' },
  ],
};
