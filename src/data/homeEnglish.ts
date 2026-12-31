import { INSURANCE_FAQS } from './insurance.ts';
import { SITE } from './site.config.ts';

export const HOME_EN = {
  title: 'Removals in Carcassonne and the Aude | Free Quote',
  description: `Moving home or office in Carcassonne or within ${SITE.serviceRadius} km of the city? Ask our local team about removals, furniture deliveries or heavy items. Free written quotes.`,
  ogImageAlt: 'Transport Carcassonne van used for removals in the Aude',
  faqs: [
    { q: 'How much does a move in Carcassonne cost?', a: 'We check the load size, route, floors, parking and date before preparing your quote. Tell us if you would also like help packing or taking furniture apart.' },
    { q: 'Can you move me into a flat without a lift?', a: 'Yes. Tell us the floor, the width of the stairs and the distance from the van to the entrance. Landing measurements help us check whether a sofa or wardrobe will fit around the corners.' },
    { q: 'What should I include when moving a whole house?', a: 'Go room by room and include the cellar, garage and garden. Point out furniture that needs taking apart, heavy tools and anything that needs extra protection.' },
    { q: 'Do you work outside Carcassonne?', a: `Yes. We cover a ${SITE.serviceRadius} km radius around Carcassonne, including Trèbes, Pezens, Limoux, Bram, Lézignan-Corbières and Castelnaudary. We also serve Narbonne beyond that radius and handle long-distance moves across France.` },
    INSURANCE_FAQS.en[0],
    { q: 'Can you help today or tomorrow in Carcassonne?', a: 'Call with both addresses, a list of items and your deadline. We check access and availability before offering a time slot.' },
    { q: 'Do you move pianos and heavy items?', a: 'Describe the item, its weight if known, and the access. After our first reply, we will let you know which photographs would help us assess the move.' },
  ],
  guides: [
    { title: 'Moving in Carcassonne by neighbourhood', desc: 'Plan vehicle access, parking and the route from the van to your door.', href: '/demenagement-carcassonne/' },
    { title: 'Moving checklist', desc: 'Track your packing, inventory and paperwork before moving day.', href: '/checklist-demenagement/' },
    { title: 'Moving a heavy item without a lift', desc: 'How to check stairs, landings and doors before a fifth-floor delivery.', href: '/blog/monter-objet-lourd-5e-etage-sans-ascenseur/' },
    { title: 'How many boxes will you need?', desc: 'Plan your packing supplies room by room.', href: '/calculateur-cartons-demenagement/' },
  ],
  labels: {
    servicesLead: 'Our', servicesEm: 'services.',
    servicesIntro: 'Moving home, collecting furniture or taking an appliance upstairs? Choose the service that fits your plans.',
    volumeKicker: 'Free volume calculator', volumeTitleLead: 'How much space', volumeTitleMid: 'do you', volumeTitleEm: 'need?',
    volumeIntro: 'Select your furniture and boxes to build an inventory and estimate how much space you need.',
    volumeBullets: ['Furniture, appliances and boxes by room', 'Add custom items with dimensions', 'Your inventory is saved as you browse'],
    volumeCta: 'Calculate my volume for free', loadPreview: 'Your load at a glance', volumeExample: 'Example',
    sofa: 'Three-seater sofa', doubleBed: 'Double bed', standardBox: 'Standard box', perUnit: 'each',
    volumeResult: 'Estimated volume', vanNote: 'Small load · vehicle depends on access and weight',
    areaKicker: 'Service area', areaLead: 'Carcassonne', areaMid: 'and', areaEm: 'nearby.',
    areaIntro: `We work within ${SITE.serviceRadius} km of Carcassonne and much further for long-distance moves. Choose your town for local details.`,
    guidesLead: 'Prepare for', guidesEm: 'your move.', guidesIntro: 'From parking to packing, use our guides and tools to get ready for moving day.',
    guideLink: 'View details', allGuides: 'See all moving guides',
    faqLead: 'Common', faqEm: 'questions.', quoteTitle: 'Request a free quote', quoteSubtitle: `Route, volume, access and date · ${SITE.hoursEn}`,
  },
};
