import { CITIES, type CitySlug } from './cities';
import { cityPhoto } from './cityPhoto';
import { SITE } from './site.config';
import { ADDITIONAL_ENGLISH_PAGES } from './additionalServices';
import { getLocalMoveStories } from './realisations';
import { upright } from './pianoplanPhotos';

export interface EnglishPageSection {
  title: string;
  paragraphs: string[];
  bullets?: string[];
  link?: { href: string; label: string };
}

export interface EnglishPage {
  slug: string;
  title: string;
  description: string;
  eyebrow: string;
  heading: string;
  intro: string;
  frenchPath: string;
  image: string;
  imageAlt: string;
  townView?: ReturnType<typeof cityPhoto>;
  serviceName?: string;
  formService?: string;
  highlights: Array<{ value: string; label: string }>;
  detailsTitle?: string;
  detailsIntro?: string;
  sections: EnglishPageSection[];
  steps: Array<{ title: string; text: string }>;
  faqs: Array<{ q: string; a: string }>;
  related?: Array<{ href: string; title: string; text: string }>;
}

function townImage(slug: CitySlug) {
  const townView = cityPhoto(slug, 'en');
  return { townView, image: townView.src, imageAlt: townView.alt };
}

const standardSteps = [
  { title: 'Describe the move', text: 'Send both locations, the preferred date, an inventory and clear access details.' },
  { title: 'Check the practical details', text: 'Volume, stairs, lifts, parking, carrying distance and any fragile or heavy items are reviewed.' },
  { title: 'Receive a written quote', text: 'The agreed scope, timing, resources and price are confirmed before you commit.' },
  { title: 'Plan collection and delivery', text: 'Final contact details and access arrangements are checked before the booked slot.' },
];

const localStories = getLocalMoveStories('en');
function localStoryLink(type: keyof typeof localStories) {
  const story = localStories[type][0];
  return story && { href: story.href, label: story.title };
}

const commercialPages: EnglishPage[] = [
  {
    slug: 'removals-carcassonne',
    title: 'Moving in Carcassonne: parking and access by neighbourhood',
    description: 'Where can the removals van park in Carcassonne? Check access to the Cité, Bastide Saint-Louis and Grazailles, from the street to your flat or house.',
    eyebrow: 'Carcassonne · Neighbourhood guide',
    heading: 'Moving in Carcassonne: parking and access',
    intro: 'Can the van stop near your front door? Will the sofa fit up the stairs? Here’s what to check at both ends of your move, from a flat in the Bastide to a house in Grazailles.',
    frenchPath: '/demenagement-carcassonne/',
    ...townImage('carcassonne'),
    highlights: [
      { value: 'Parking', label: 'Space for the van' },
      { value: 'Carry distance', label: 'Metres to the front door' },
      { value: 'Access', label: 'Gates, stairs and lifts' },
    ],
    detailsTitle: 'From the van to your door',
    detailsIntro: 'Walk the route from the nearest possible parking space. Note any steps, narrow turns and shared gates. Even a ground-floor flat across a courtyard can involve a long carry.',
    sections: [
      {
        title: 'La Cité and the Bastide Saint-Louis',
        paragraphs: [
          'In the medieval Cité, check with the town hall where a vehicle can stop on your moving date. If the van cannot reach your street, look for steps and narrow archways between the loading point and your door.',
          'In the Bastide, would other vehicles still be able to pass the parked van? Tell the town hall whether you need parking spaces or a street closure, as these are different requests.',
        ],
        link: { href: '/blog/autorisation-stationnement-demenagement-carcassonne/', label: 'Parking permits in Carcassonne (in French)' },
      },
      {
        title: 'Flats above street level',
        paragraphs: [
          'Measure both the lift door and the inside of the lift. If a wardrobe will have to go by the stairs, check the tightest turn on the landing and tell us how many floors are involved.',
        ],
        link: localStoryLink('apartment'),
      },
      {
        title: 'Houses in Grazailles, Maquens and Montredon',
        paragraphs: [
          'Measure the gate and check whether the van can turn in the drive. If it has to stay on the street, include the path across the garden. A garage below street level or an outbuilding may have a separate entrance.',
        ],
        link: localStoryLink('house'),
      },
    ],
    steps: [
      { title: 'Find the stopping point', text: 'Identify where the van could park at each address and how far it is from the entrance.' },
      { title: 'Measure the tight spots', text: 'Compare gate, lift and stair dimensions with your largest pieces of furniture.' },
      { title: 'Check the arrangements', text: 'Ask about access times and agree who will handle any parking request.' },
      { title: 'Request a quote', text: 'Send your access notes, addresses, inventory and preferred date. You can write to us in English.' },
    ],
    faqs: [
      { q: 'Do I need to reserve parking for the van?', a: 'It depends on the street and how much space the van needs. Ask the mairie (town hall) about reserving spaces or closing the street, then agree with your mover who will apply.' },
      { q: 'What if the van has to stay at the end of the street?', a: 'Estimate the distance in metres and describe slopes, steps or other obstacles. We use these details to plan how long the carry will take and how many people we need.' },
      { q: 'How can I check access before I get the keys?', a: 'Ask the agent or owner for entrance and lift measurements and a view of the street from the door. Describe what you know on the form. We can arrange how to share photos afterwards.' },
    ],
    related: [
      { href: '/en/flat-removals-carcassonne/', title: 'Flat removals', text: 'List the furniture and boxes to be carried upstairs or by lift.' },
      { href: '/en/house-removals-carcassonne/', title: 'Moving house', text: 'Include the garage, garden and any furniture that needs dismantling.' },
      { href: '/en/removal-prices-carcassonne/#details', title: 'Prices by property', text: 'See how stairs and parking affect your quote.' },
    ],
  },
  {
    slug: 'removal-services-carcassonne',
    title: 'Removal Services in Carcassonne | Compare Options',
    description: 'Compare local, long-distance, furniture, packing and urgent removal services in Carcassonne. English enquiries and itemised written quotes.',
    eyebrow: 'Removal services · One local contact',
    heading: 'Removal and transport services around Carcassonne',
    intro: 'Choose the service that matches the job: a complete home move, a few pieces of furniture, packing support, an urgent delivery or a route elsewhere in France or Europe. The final scope is always written into your quote.',
    frenchPath: '/formules/',
    image: '/images/transport.webp',
    imageAlt: 'Transport and removal services in Carcassonne',
    serviceName: 'Removal services in Carcassonne',
    highlights: [
      { value: 'Local', label: 'Carcassonne and Aude' },
      { value: 'France', label: 'Long-distance routes' },
      { value: 'Europe', label: 'Subject to route checks' },
    ],
    sections: [
      { title: 'From one item to a complete household', paragraphs: ['A removal service should fit the load rather than force every enquiry into one package. Small loads, complete households, offices and heavy items are assessed separately.'], bullets: ['Local home removals', 'Furniture and shop collections', 'Long-distance and international enquiries', 'Packing, dismantling and reassembly when included', 'Pianos and heavy objects after an access check'] },
      { title: 'Three practical levels of help', paragraphs: ['You may prepare all boxes yourself, ask for help with fragile items and furniture, or request a wider packing scope. The quote states exactly what remains your responsibility and what is included.'] },
      { title: 'No vague package promises', paragraphs: ['Labels such as “standard” or “full service” are not enough on their own. Inventory, materials, access, labour and delivery requirements must appear in the accepted documents.'] },
    ],
    steps: standardSteps,
    faqs: [
      { q: 'Which service should I choose?', a: 'Describe the inventory and what you want to prepare yourself. We can then identify whether a small move, local removal, long-distance move or optional packing is the right starting point.' },
      { q: 'Can services be combined?', a: 'Yes, provided each included task is listed in the quote. Packing, dismantling, transport and placement should not be assumed if they are not written down.' },
      { q: 'Do you provide storage?', a: 'Storage should only be treated as included when a specific arrangement appears in the quote. Do not assume that temporary storage is part of a standard removal.' },
    ],
  },
  {
    slug: 'local-removals-carcassonne',
    title: 'Local removals within 50 km of Carcassonne | Free quote',
    description: 'Moving between Carcassonne and a nearby town in the Aude? Check our local coverage, plan access at both addresses and request a free written quote.',
    eyebrow: 'Local removals · Aude',
    heading: 'Local removals within 50 km of Carcassonne',
    intro: 'Tell us what you are moving and what you want to pack yourself. We agree the work at each address, from loading and furniture protection to delivery in the rooms you choose.',
    frenchPath: '/services/demenagement-local/',
    image: '/images/demenagement-ville.webp',
    imageAlt: 'Local home removal in Carcassonne',
    serviceName: 'Local removals in Carcassonne',
    formService: 'demenagement-local',
    highlights: [{ value: '≤ 50 km', label: 'Core local radius' }, { value: 'Access', label: 'Both addresses checked' }, { value: 'Written', label: 'Scope and price' }],
    sections: [
      { title: 'What we need to price a local move', paragraphs: ['Send the two addresses, preferred date, property type, floor, lift details and a room-by-room inventory. Photos of difficult access are optional but often useful.'], bullets: ['Furniture and approximate dimensions', 'Number of boxes or estimated cubic metres', 'Stairs, lift and doorway constraints', 'Parking point and carrying distance', 'Items needing dismantling or special handling'] },
      { title: 'Which towns do we cover?', paragraphs: ['We assess removals across Carcassonne and nearby towns including Trèbes, Limoux, Bram, Pezens, Alzonne, Capendu, Lézignan-Corbières and Castelnaudary. Narbonne can also be considered although it sits just outside the stated core radius.'] },
      { title: 'The written quote is the final reference', paragraphs: ['The accepted quote confirms the declared load, labour, vehicle, journey, protections, timing and any chosen options.'] },
    ],
    steps: standardSteps,
    faqs: [
      { q: 'What counts as a local removal?', a: 'The stated core area is approximately 50 km around Carcassonne. Routes just beyond that area can still be considered and are priced according to the actual journey.' },
      { q: 'Can you move only part of a house?', a: 'Yes. A partial move, selected furniture or boxes can be quoted from an accurate inventory.' },
      { q: 'How do I get a price for a studio move?', a: 'Tell us about your furniture, stairs and parking at both ends. We check the details before quoting.' },
    ],
  },
  {
    slug: 'small-removals-carcassonne',
    title: 'Small Removals Carcassonne | Man and Van Enquiries',
    description: 'Small removals in Carcassonne for a few items, studio moves, boxes, appliances and shop collections. Fast local quote and English enquiries.',
    eyebrow: 'Small moves · Furniture · Boxes',
    heading: 'A practical local service for smaller loads',
    intro: 'Not every job needs a full-size household removal. A studio, several boxes, a sofa, an appliance or a few pieces from a second home can be assessed as a small local move.',
    frenchPath: '/petit-demenagement/',
    image: '/images/fourgon-12m3.webp',
    imageAlt: 'Small removal van in Carcassonne',
    serviceName: 'Small removals in Carcassonne',
    formService: 'transport-meubles',
    highlights: [{ value: '1 item', label: 'Enquiries welcome' }, { value: 'Local', label: 'Carcassonne area' }, { value: 'Fast', label: 'Availability check' }],
    sections: [
      { title: 'Suitable requests', paragraphs: ['Small removals are useful for furnished-property purchases, student moves, storage collections and items that do not fit in a car.'], bullets: ['Sofas, beds, tables and wardrobes', 'Boxes and personal belongings', 'Washing machines and large appliances', 'Studio or room moves', 'Collections from shops or storage'] },
      { title: 'Dimensions still matter', paragraphs: ['For one large item, the key questions are often weight, package dimensions, doorways, stairs and the number of people required. Send these details to avoid a failed collection.'] },
      { title: 'Urgent does not mean unplanned', paragraphs: ['A same-day or next-day slot may be possible locally, but only after availability, access and safe handling requirements have been checked.'] },
    ],
    steps: standardSteps,
    faqs: [
      { q: 'Will you move just one sofa?', a: 'Yes, a single-item request can be assessed. Provide the sofa dimensions, both addresses, floors, lift details and preferred date.' },
      { q: 'Can you collect an online purchase?', a: 'Yes, subject to collection authorisation, accurate dimensions, access and an agreed delivery slot.' },
      { q: 'Is there a minimum load?', a: 'There is no published minimum volume. The quote reflects the journey, handling, access and resources needed.' },
    ],
  },
  {
    slug: 'urgent-transport-carcassonne',
    title: 'Urgent Transport Carcassonne | Today or Tomorrow',
    description: 'Need furniture, boxes or a small load moved in Carcassonne today or tomorrow? Call for an immediate availability and feasibility check.',
    eyebrow: 'Urgent local transport · Subject to availability',
    heading: 'Need something moved in Carcassonne today or tomorrow?',
    intro: 'Call with the collection address, delivery address, item list and latest acceptable time. We will check the live schedule and tell you whether a safe local slot is possible. No urgent slot is treated as confirmed until the practical details and price are agreed.',
    frenchPath: '/transport-urgent-carcassonne/',
    image: '/images/transport-meubles.webp',
    imageAlt: 'Urgent furniture transport in Carcassonne',
    serviceName: 'Urgent local transport in Carcassonne',
    formService: 'transport-meubles',
    highlights: [{ value: 'Today', label: 'Availability checked live' }, { value: 'Tomorrow', label: 'Short-notice requests' }, { value: 'Local', label: 'Carcassonne priority' }],
    sections: [
      { title: 'The fastest way to get a clear answer', paragraphs: ['Telephone is best for a genuine same-day request. Have the exact addresses, dimensions, weight, floor, lift and parking information ready.'], bullets: ['Furniture bought from a shop', 'A sofa or appliance that must be collected', 'Boxes or a small move', 'An item left at another address', 'A time-sensitive local delivery'] },
      { title: 'What can prevent an urgent collection', paragraphs: ['Unknown dimensions, an item that needs specialist lifting, restricted access, missing collection authority or an unrealistic time window can make a request impossible. Clear information lets us answer faster.'] },
      { title: 'Price confirmed before dispatch', paragraphs: ['Urgency is one factor, but distance, handling, access and labour also matter. The slot and applicable price are agreed before the vehicle is dispatched.'] },
    ],
    steps: [
      { title: 'Call now', text: 'Give both addresses, the item list and the latest acceptable delivery time.' },
      { title: 'Send dimensions and access', text: 'Include floors, lifts, parking, weight and photos if an access point is unclear.' },
      { title: 'Receive the answer', text: 'Availability, scope, timing and price are confirmed before the job is accepted.' },
    ],
    faqs: [
      { q: 'Can you definitely come today?', a: 'Not without checking. Same-day work depends on the live schedule, location, volume, access, required labour and safe handling.' },
      { q: 'Should I call or use the form?', a: 'Call for a request that must happen today. The form is useful for sending a complete inventory and access details for tomorrow or later.' },
      { q: 'Do urgent jobs cost more?', a: 'The applicable price depends on the full request. Any urgency-related cost must be included in the price agreed before dispatch.' },
    ],
  },
  {
    slug: 'furniture-delivery-carcassonne',
    title: 'Furniture Delivery Carcassonne | Shop to Home',
    description: 'Furniture delivery in Carcassonne from shops, warehouses, private sellers or storage to homes, flats and villas. English enquiries welcome.',
    eyebrow: 'Shop collection · Home delivery',
    heading: 'Furniture delivery from a Carcassonne shop to your home',
    intro: 'Bought a sofa, bed, table, wardrobe or appliance that will not fit in your car? We can assess collection from a shop, warehouse or private seller and delivery to your property in or around Carcassonne.',
    frenchPath: '/livraison-meubles-magasins-carcassonne/',
    image: '/images/transport-meubles.webp',
    imageAlt: 'Furniture delivery to a home near Carcassonne',
    serviceName: 'Furniture delivery in Carcassonne',
    formService: 'transport-meubles',
    highlights: [{ value: 'Shop', label: 'Collection point' }, { value: 'Home', label: 'Agreed placement' }, { value: 'Local', label: 'Carcassonne area' }],
    sections: [
      { title: 'Information to obtain before collection', paragraphs: ['Ask the seller for packaged dimensions, approximate weight, number of parcels, opening hours and collection procedure. Then provide the delivery floor, lift dimensions, stairs and parking.'], bullets: ['Order or collection reference', 'Product and package dimensions', 'Number and condition of packages', 'Seller opening or collection window', 'Delivery access and contact person'] },
      { title: 'Delivery to flats and villas', paragraphs: ['A ground-floor villa with a wide gate is different from an upper-floor flat with a narrow staircase. Placement inside the property is only included when it is feasible and written into the quote.'] },
      { title: 'For shops and property owners', paragraphs: ['One-off deliveries and recurring local requests can both be discussed. Commercial paperwork, proof of delivery and packaging removal must be specified before the first job if required.'] },
    ],
    steps: standardSteps,
    faqs: [
      { q: 'Can you collect from IKEA or another retailer?', a: 'Retail collections can be assessed when you provide the exact collection location, order authorisation, parcel count, dimensions and opening window.' },
      { q: 'Will you carry furniture upstairs?', a: 'This depends on weight, dimensions, staircase or lift access and the labour required. It must be confirmed in the quote.' },
      { q: 'Can packaging be taken away?', a: 'Packaging removal can be requested, but it is only included when agreed in advance and written into the service scope.' },
    ],
  },
  {
    slug: 'furniture-transport-carcassonne',
    title: 'Furniture Transport Carcassonne | Single Items',
    description: 'Transport sofas, beds, tables, appliances and other furniture in Carcassonne and the Aude. Clear access checks and English quote requests.',
    eyebrow: 'Furniture transport · Single or multiple items',
    heading: 'Furniture transport without booking a full house move',
    intro: 'Use a dedicated furniture transport quote for one item, several pieces or a partial household. The route, dimensions and handling requirements are assessed separately from a complete removal.',
    frenchPath: '/services/transport-meubles/',
    image: '/images/transport-meubles.webp',
    imageAlt: 'Furniture being transported in Carcassonne',
    serviceName: 'Furniture transport in Carcassonne',
    formService: 'transport-meubles',
    highlights: [{ value: '1+', label: 'Items can be quoted' }, { value: 'Aude', label: 'Local routes' }, { value: 'France', label: 'Longer routes considered' }],
    sections: [
      { title: 'Send a usable furniture list', paragraphs: ['Name each item and include approximate dimensions. State whether it is assembled, flat-packed or already protected, and whether dismantling is requested.'], bullets: ['Sofas and armchairs', 'Beds, mattresses and wardrobes', 'Dining tables and chairs', 'Large domestic appliances', 'Antiques or fragile pieces requiring a specific assessment'] },
      { title: 'Check that it will pass', paragraphs: ['Door widths, turns, stairs, balconies and lifts should be measured before the collection slot. An item that fits inside the room may still fail at the staircase.'] },
      { title: 'Protection and handling are defined in writing', paragraphs: ['The quote should identify the agreed handling and protection rather than rely on a general promise. Mention existing damage before collection.'] },
    ],
    steps: standardSteps,
    faqs: [
      { q: 'Do you dismantle wardrobes or beds?', a: 'Dismantling and reassembly can be requested, but the exact items and work must be listed in the quote.' },
      { q: 'Can you transport antiques?', a: 'A fragile or high-value item needs a specific description, dimensions, declared value and access assessment before feasibility is confirmed.' },
      { q: 'Can furniture be collected outside the Aude?', a: 'Longer collection routes can be considered. The quote will reflect mileage, timing, access and the declared load.' },
    ],
  },
  {
    slug: 'piano-moving-carcassonne',
    title: 'Piano Moving Carcassonne | Access Check Required',
    description: 'Piano and heavy-item moving enquiries in Carcassonne. Detailed checks for type, weight, steps, turns, parking and specialist resources.',
    eyebrow: 'Pianos and heavy objects · Assessed individually',
    heading: 'Piano moving starts with an honest access assessment',
    intro: 'An upright piano, grand piano, safe or other heavy object cannot be priced safely from distance alone. Type, approximate weight, dimensions, steps, turns and carrying distance must be checked first.',
    frenchPath: '/services/transport-piano/',
    image: upright.image.src,
    imageAlt: upright.alt.en,
    serviceName: 'Piano and heavy-item transport in Carcassonne',
    formService: 'transport-piano',
    highlights: [{ value: 'Type', label: 'Identify the exact item' }, { value: 'Access', label: 'Measure every constraint' }, { value: 'Written', label: 'Resources confirmed first' }],
    sections: [
      { title: 'Details required for a feasibility check', paragraphs: ['Photographs and measurements are particularly important for heavy items. Include every step from the item to the parking position at both addresses.'], bullets: ['Item type, make and approximate weight', 'Length, width and height', 'Number of steps and staircase turns', 'Door, corridor and lift dimensions', 'Parking and carrying distance'] },
        { title: 'Our Pianoplan tracked stair climber', paragraphs: ['Our Pianoplan 600J Speedy Vertical is available for suitable piano and heavy-item moves. Its maximum rated load is 600 kg. Suitability depends on the item, staircase dimensions, landings and structural load capacity; it is not a guarantee for every staircase.'] },
      { title: 'Specialist resources are not assumed', paragraphs: ['Extra labour, lifting equipment or a different access solution may be necessary. Feasibility is only confirmed after those requirements are understood.'] },
      { title: 'Protect the instrument and the property', paragraphs: ['The agreed protection and handling method should cover both the item and vulnerable floors, walls or doorways. Existing damage should be documented before movement.'] },
    ],
    steps: standardSteps,
    faqs: [
      { q: 'Can every piano be moved?', a: 'No. Feasibility depends on the piano, access, weight, route and resources available. A detailed check is required before confirmation.' },
      { q: 'Do you move grand pianos?', a: 'A grand piano enquiry can be assessed, but it may require specialist preparation and equipment. Never assume the standard furniture service applies.' },
      { q: 'Can you quote from photographs?', a: 'Photos help, but measurements, step counts, turns, weight and parking details are also required.' },
    ],
  },
  {
    slug: 'bulky-item-removal-carcassonne',
    title: 'Bulky Item Removal Carcassonne | Clear Scope',
    description: 'Bulky item collection and transport in Carcassonne for furniture, metal and declared waste streams, subject to access and disposal arrangements.',
    eyebrow: 'Bulky items · Declared materials only',
    heading: 'Bulky item removal with the destination agreed first',
    intro: 'Furniture, metal and other bulky items require a clear list, safe access and an agreed destination. The service is not an open-ended promise to take any material: type, quantity and disposal route are checked before collection.',
    frenchPath: '/services/evacuation-dechets-metaux/',
    image: '/images/evacuation-dechets-metaux.webp',
    imageAlt: 'Bulky item collection in Carcassonne',
    serviceName: 'Bulky item removal in Carcassonne',
    formService: 'evacuation-dechets-metaux',
    highlights: [{ value: 'Listed', label: 'Items declared first' }, { value: 'Checked', label: 'Access and loading' }, { value: 'Agreed', label: 'Destination and price' }],
    sections: [
      { title: 'Describe every material', paragraphs: ['Send photographs and quantities, and identify anything electrical, sharp, liquid, hazardous or unusually heavy. Undeclared materials may change feasibility.'] },
      { title: 'Removal after a house purchase', paragraphs: ['If belongings remain in a newly purchased property, make sure you are legally entitled to remove them. Separate what must be transported, donated, recycled or left in place.'] },
      { title: 'House clearance is a separate service', paragraphs: ['A complete clearance involves sorting, ownership questions and different disposal planning. For that need, use the dedicated Débarras Carcassonne service rather than treating it as a standard removal.'] },
    ],
    steps: standardSteps,
    faqs: [
      { q: 'Will you take any type of waste?', a: 'No. Material type, quantity, access and the appropriate destination must be checked before acceptance.' },
      { q: 'Can you remove furniture left by a seller?', a: 'Only when you have the authority to remove it and the items are clearly listed. Ownership disputes must be resolved before collection.' },
      { q: 'Is full house clearance included?', a: 'No. A full clearance is a separate service with its own scope and quote.' },
    ],
  },
  {
    slug: 'office-removals-carcassonne',
    title: 'Office Removals in Carcassonne | Free Quote',
    description: 'Moving an office, shop or practice in Carcassonne? Plan the inventory, access at both sites and reopening date. Request a free written quote.',
    eyebrow: 'Business removals · Carcassonne',
    heading: 'Office removals in Carcassonne',
    intro: 'How long can your team be offline while you change premises? We plan the move around the desks, equipment and records you need first, whether you’re reopening a small practice, a shop or a whole office.',
    frenchPath: '/demenagement-entreprise-carcassonne/',
    image: '/images/demenagement-ville.webp',
    imageAlt: 'Office removal service in Carcassonne',
    serviceName: 'Office removals in Carcassonne',
    formService: 'demenagement-local',
    highlights: [{ value: 'Inventory', label: 'Equipment and furniture' }, { value: 'Access', label: 'Checked at both sites' }, { value: 'Quote', label: 'Scope agreed in writing' }],
    detailsTitle: 'Which workstations need to be ready first?',
    detailsIntro: 'Work back from your first appointment at the new premises. Allow time for your team to reconnect equipment and test it before customers arrive.',
    sections: [
      { title: 'Keep a working area together', paragraphs: ['If reception needs to open first, label the desk, chair and essential boxes “Reception – ground floor – priority 1”. Put the same label on the destination door so the team can unload that group before the archives.'] },
      { title: 'Plan for desks that stay in use', paragraphs: ['Tell us when the last computer can be disconnected and the latest time it needs to reach the new site. We can then assess whether one collection will work or two trips would suit your schedule better.'] },
      { title: 'Prepare files and equipment', paragraphs: ['Label archive boxes by number and destination room. Leave client names off the labels and keep documents out of photos. Agree who will pack monitors and dismantle furniture before accepting the quote.'] },
    ],
    steps: [
      { title: 'Set the time window', text: 'Give us both addresses, the last working hour at the old site and the maximum time you can be closed.' },
      { title: 'List the furniture and boxes', text: 'Count the items by area and flag anything that is heavy, oversized or needs dismantling.' },
      { title: 'Check access at both sites', text: 'Identify floors, lifts, loading times and parking. An access check may be useful for awkward sites.' },
      { title: 'Confirm the quote and sequence', text: 'Agree the scope, points of contact and order of delivery before the move.' },
    ],
    faqs: [
      { q: 'Can you move an office in stages or outside normal hours?', a: 'We can assess the request against availability and access rules. The agreed schedule is confirmed in the written quote.' },
      { q: 'Do you disconnect computers?', a: 'Your IT team or provider handles backups, disconnection and reconnection. Tell us which items need to be transported.' },
      { q: 'Can you move stock from a shop?', a: 'A declared inventory of boxed stock, fixtures and equipment can be assessed, with fragile or regulated goods identified separately.' },
      { q: 'How much does an office move cost?', a: 'The price depends on the inventory, access at both sites, route, crew, timing and any optional work. Office moves are priced individually in a written quote.' },
    ],
    related: [
      { href: '/en/removal-prices-carcassonne/', title: 'How pricing works', text: 'How access, timing and the inventory affect your quote.' },
      { href: '/en/safe-moving-carcassonne/', title: 'Moving an office safe', text: 'We can assess a single security cabinet, even if it is only moving between floors in the same office.' },
      { href: '/en/packing-service-carcassonne/', title: 'Packing options', text: 'Plan supplies, labelling and who packs what.' },
      { href: '/en/our-work/', title: 'See our work', text: 'Photos from our moving and transport jobs.' },
    ],
  },
  {
    slug: 'senior-removals-carcassonne',
    title: 'Senior Removals Carcassonne | Calm, Clear Planning',
    description: 'Carefully planned removals for older people in Carcassonne and the Aude, with family coordination, clear responsibilities and English enquiries.',
    eyebrow: 'Senior moves · Family coordination',
    heading: 'A calmer removal plan, with responsibilities made clear',
    intro: 'Downsizing or moving closer to family can involve more decisions than a standard removal. The practical plan should respect the person moving, identify one agreed contact and distinguish transport from sorting, clearance or administrative work.',
    frenchPath: '/demenagement-senior-carcassonne/',
    image: '/images/equipe.webp',
    imageAlt: 'Careful planning for a senior removal in Carcassonne',
    serviceName: 'Senior removals in Carcassonne',
    formService: 'demenagement-local',
    highlights: [{ value: 'One', label: 'Agreed family contact' }, { value: 'Clear', label: 'Room and item labels' }, { value: 'Written', label: 'Included help' }],
    sections: [
      { title: 'Plan decisions before moving day', paragraphs: ['Create a keep, move, donate and undecided list. Only items authorised for transport should enter the removal inventory.'], bullets: ['Named decision-maker and contact', 'Furniture plan for the new home', 'Medication and personal documents kept separately', 'Clearly labelled boxes and rooms', 'Separate quote for any clearance work'] },
      { title: 'Coordinate with family from abroad', paragraphs: ['A relative in the UK can send the inventory and access details in English. The person with authority in France should still approve the final scope and arrangements.'] },
      { title: 'Do not hide optional work inside a package name', paragraphs: ['Packing, dismantling, reassembly and placement should be individually confirmed so everyone knows what will happen on the day.'] },
    ],
    steps: standardSteps,
    faqs: [
      { q: 'Can a family member organise the move from the UK?', a: 'Yes, practical details can be coordinated remotely, provided the authorised person and on-site contacts are clearly identified.' },
      { q: 'Can you help decide what to discard?', a: 'Sorting decisions remain with the customer or authorised family. Removal, donation or clearance work must be listed separately.' },
      { q: 'Is packing included?', a: 'Only if the items, materials and packing work are included in the written quote.' },
    ],
  },
  {
    slug: 'packing-service-carcassonne',
    title: 'Packing Service Carcassonne | Boxes and Fragile Items',
    description: 'Packing help for removals in Carcassonne: boxes, fragile items, furniture preparation and a clear written division of responsibilities.',
    eyebrow: 'Packing options · Defined item by item',
    heading: 'Packing support that says exactly who prepares what',
    intro: 'Packing can range from supplying materials to preparing fragile items or a wider household scope. The quote should identify the items, materials and work included so nothing is left to assumption.',
    frenchPath: '/emballage-cartons-carcassonne/',
    image: '/images/equipe.webp',
    imageAlt: 'Three members of the removals team beside a truck',
    serviceName: 'Removal packing service in Carcassonne',
    highlights: [{ value: 'Boxes', label: 'Quantity assessed' }, { value: 'Fragile', label: 'Items identified' }, { value: 'Scope', label: 'Written before work' }],
    sections: [
      { title: 'Choose the level of packing help', paragraphs: ['You may pack personal belongings yourself, request help only for fragile pieces, or ask for a broader packing assessment.'], bullets: ['Materials supply', 'Fragile kitchenware and decorations', 'Pictures and mirrors', 'Furniture protection for transport', 'Labelling by room and contents'] },
      { title: 'Keep important items with you', paragraphs: ['Passports, property documents, medication, jewellery, cash, keys and irreplaceable personal records should not be placed in general removal boxes.'] },
      { title: 'Unpacking is a separate decision', paragraphs: ['Opening boxes, disposing of packing materials and placing contents are not automatically included. Request them explicitly if needed.'] },
    ],
    steps: standardSteps,
    faqs: [
      { q: 'Can I buy boxes without booking a full move?', a: 'Materials availability and quantity can be discussed separately. Any supply price should be confirmed before collection or delivery.' },
      { q: 'Will you pack everything in the house?', a: 'Only a clearly inventoried and quoted packing scope is included. Important documents and valuables should stay under your control.' },
      { q: 'Do you unpack at the new property?', a: 'Unpacking is only included when the exact work is written into the quote.' },
    ],
  },
  {
    slug: 'long-distance-removals-france',
    title: 'Long-Distance Removals from Carcassonne, France',
    description: 'Long-distance removals between Carcassonne and destinations across mainland France. Route, volume, access and timing confirmed in writing.',
    eyebrow: 'Carcassonne ↔ mainland France',
    heading: 'Long-distance removals planned from door to door',
    intro: 'For a route between Carcassonne and another region of France, collection access, delivery access, the complete inventory and realistic travel timing all need to be checked before the price is confirmed.',
    frenchPath: '/services/demenagement-longue-distance/',
    image: '/images/demenagement-longue-distance.webp',
    imageAlt: 'Long-distance removal from Carcassonne across France',
    serviceName: 'Long-distance removals from Carcassonne',
    formService: 'demenagement-longue-distance',
    highlights: [{ value: 'France', label: 'Mainland routes' }, { value: 'Travel', label: 'Route and stops' }, { value: 'Door to door', label: 'Access checked twice' }],
    sections: [
      { title: 'Two properties, two access checks', paragraphs: ['A long route cannot compensate for missing access information. Floors, lifts, restricted streets, parking and carrying distances must be known at both ends.'] },
      { title: 'Dedicated or grouped timing', paragraphs: ['Route organisation depends on volume, dates and availability. Never assume that a part load, grouped route or exclusive vehicle is included unless the accepted quote says so.'] },
      { title: 'Prepare for key and completion dates', paragraphs: ['If delivery depends on a property completion, tenancy handover or key collection, leave enough margin and identify who can receive the load if plans change.'] },
    ],
    steps: standardSteps,
    faqs: [
      { q: 'Do you cover all of mainland France?', a: 'Long-distance requests across mainland France can be assessed from Carcassonne. Feasibility and timing depend on the actual route and schedule.' },
      { q: 'How long will delivery take?', a: 'Timing is route-specific. Collection and delivery windows are only confirmed after the load and organisation have been agreed.' },
      { q: 'How do you price longer journeys?', a: 'We check the load, driving time, stops, access and any tolls, then confirm the total in writing.' },
    ],
  },
  {
    slug: 'international-removals-carcassonne',
    title: 'International Removals from Carcassonne | Europe',
    description: 'International removal enquiries from Carcassonne to European destinations. Detailed inventory, route, border formalities and written scope required.',
    eyebrow: 'International removals · Route-specific assessment',
    heading: 'International removals begin with the route and paperwork',
    intro: 'Moving between Carcassonne and another country requires more than a vehicle. The inventory, legal status of the goods, border or customs requirements, access and delivery timing must be clarified before any commitment.',
    frenchPath: '/services/demenagement-international/',
    image: '/images/demenagement-international.webp',
    imageAlt: 'International removal route from Carcassonne',
    serviceName: 'International removals from Carcassonne',
    formService: 'demenagement-international',
    highlights: [{ value: 'Europe', label: 'Routes assessed individually' }, { value: 'Inventory', label: 'Goods declared clearly' }, { value: 'Formalities', label: 'Confirmed before booking' }],
    sections: [
      { title: 'Country and status change the requirements', paragraphs: ['An EU route and a route involving a non-EU country do not have the same formalities. The customer remains responsible for supplying accurate ownership, residence and goods information requested for the route.'] },
      { title: 'No customs promise without verification', paragraphs: ['This website is not customs advice. Any customs handling, documentation support, partner carrier or border charge must be explicitly verified and included before booking.'] },
      { title: 'Create a detailed international inventory', paragraphs: ['List boxes, furniture, appliances, fragile or high-value items and anything restricted. Serial numbers or values may be needed for certain paperwork or insurance discussions.'] },
    ],
    steps: standardSteps,
    faqs: [
      { q: 'Which countries can you serve?', a: 'European routes can be assessed individually. A route is not confirmed until transport, legal and practical requirements have been checked.' },
      { q: 'Do you handle customs?', a: 'Do not assume customs handling is included. The required formalities and responsible party must be confirmed for the specific route before booking.' },
      { q: 'Can I get a quote before I have a final address?', a: 'An initial discussion is possible, but a firm quote requires enough route, inventory, access and timing information.' },
    ],
  },
  {
    slug: 'uk-france-removals-carcassonne',
    title: 'UK to Carcassonne Removals | France Moving Quote',
    description: 'Planning a move between the UK and Carcassonne? Request an English-language assessment covering inventory, access, route and post-Brexit formalities.',
    eyebrow: 'United Kingdom ↔ Carcassonne',
    heading: 'Planning a move between the UK and Carcassonne',
    intro: 'For British buyers moving furniture into an Aude property, the local delivery address is only one part of the plan. Collection access in the UK, the Channel route, post-Brexit formalities, ownership of goods and final access in France must all be resolved.',
    frenchPath: '/services/demenagement-international/',
    image: '/images/demenagement-international.webp',
    imageAlt: 'Removal route between the United Kingdom and Carcassonne',
    serviceName: 'UK to Carcassonne removal enquiry',
    formService: 'demenagement-international',
    related: [
      { href: '/en/moving-from-london-to-carcassonne/', title: 'Moving from London', text: 'Prepare access, collection and delivery between London and the Aude.' },
      { href: '/en/international-removals-carcassonne/', title: 'International removals', text: 'How we assess routes and access before quoting.' },
      { href: '/en/moving-to-carcassonne/', title: 'Moving to Carcassonne guide', text: 'Plan access, parking and your inventory.' },
    ],
    highlights: [{ value: 'UK', label: 'Collection details required' }, { value: 'France', label: 'Local delivery access checked' }, { value: 'Brexit', label: 'Formalities verified first' }],
    sections: [
      { title: 'Post-Brexit moves require preparation', paragraphs: ['Household-goods movements from the UK into France can involve customs declarations and supporting evidence. Requirements depend on the customer, goods and circumstances; obtain current official guidance and confirm who handles each step.'], bullets: ['Detailed inventory in a usable format', 'Evidence of ownership where required', 'Identity and residence documents requested for the route', 'Restricted or prohibited goods identified', 'Customs and carrier responsibilities confirmed in writing'] },
      { title: 'Plan the French address before the vehicle leaves', paragraphs: ['Check gate width, private roads, low branches, turning space, stairs and the distance from the safe parking point to the property. Rural villas may need a smaller local vehicle or a different delivery plan.'] },
      { title: 'Avoid fixed promises before the route is validated', paragraphs: ['Transit time and price depend on the load, collection point, crossing, formalities, delivery access and whether the service is dedicated or grouped. Only the accepted quote confirms the arrangement.'] },
    ],
    steps: standardSteps,
    faqs: [
      { q: 'Can you move my belongings from the UK to Carcassonne?', a: 'The route can be assessed, but transport and customs responsibilities must be confirmed for the specific goods and circumstances before acceptance.' },
      { q: 'Are customs formalities required after Brexit?', a: 'They may be. Requirements depend on the move and goods. Use current official guidance and make sure the responsible party is identified in writing.' },
      { q: 'Can delivery be made to a rural villa?', a: 'Yes, subject to a detailed access check. Gate width, road surface, branches, turning space and carrying distance are important.' },
    ],
  },
  {
    slug: 'moving-from-london-to-carcassonne',
    title: 'Moving from London to Carcassonne | Removal Planning',
    description: 'A practical English guide and quote request for moving household goods from London to Carcassonne, including inventory, access and customs planning.',
    eyebrow: 'London → Carcassonne · Household move planning',
    heading: 'Moving from London to a home near Carcassonne',
    intro: 'Buying in Carcassonne, the Minervois, Corbières or another part of the Aude often means coordinating a London collection with a French completion date. Build the plan around a precise inventory, access at both homes and verified post-Brexit formalities.',
    frenchPath: '/services/demenagement-international/',
    image: '/images/demenagement-international.webp',
    imageAlt: 'Planning a household move from London to Carcassonne',
    serviceName: 'London to Carcassonne removal enquiry',
    formService: 'demenagement-international',
    highlights: [{ value: 'London', label: 'Collection access' }, { value: 'Channel', label: 'Route and formalities' }, { value: 'Aude', label: 'Final local delivery' }],
    sections: [
      { title: 'Coordinate the dates before booking transport', paragraphs: ['Do not build a removal around an uncertain completion hour without a fallback. Identify key collection, who can receive the vehicle and what happens if the property is not available.'] },
      { title: 'London access can be as important as the distance', paragraphs: ['Parking restrictions, controlled zones, building booking rules, lifts and carrying distance affect collection. Provide the exact London address and any management-company requirements.'] },
      { title: 'Prepare the Carcassonne delivery', paragraphs: ['Historic-centre streets and rural access create very different constraints. Send photographs or measurements if the French property has a narrow gate, private lane, steep approach or limited turning area.'] },
    ],
    steps: standardSteps,
    faqs: [
      { q: 'Can I request the whole quote in English?', a: 'Yes, send the inventory and practical information in English. Ask for clarification of any contractual wording you do not understand before acceptance.' },
      { q: 'Should I book before the French purchase completes?', a: 'You can plan early, but final transport dates should account for legal completion, keys and a realistic fallback if the property is unavailable.' },
      { q: 'What should be in the inventory?', a: 'List every box, piece of furniture, appliance, fragile item and any goods that may be restricted or require supporting evidence.' },
    ],
  },
  {
    slug: 'second-home-removals-carcassonne',
    title: 'Second-Home Removals Carcassonne | Villa and Furniture',
    description: 'Moving furniture into a second home or villa near Carcassonne? Plan keys, access, inventory and delivery in English before travelling to France.',
    eyebrow: 'Second homes · Villas · Property purchases',
    heading: 'Moving into a second home near Carcassonne',
    intro: 'A second-home move may involve remote keys, deliveries from several sellers, furniture already at the property and limited time in France. A single written inventory and one authorised local contact keep the plan manageable.',
    frenchPath: '/demenagement-carcassonne/',
    image: '/images/demenagement-ville.webp',
    imageAlt: 'Furniture removal to a second home near Carcassonne',
    serviceName: 'Second-home removals near Carcassonne',
    formService: 'demenagement-local',
    highlights: [{ value: 'Remote', label: 'Planning from the UK' }, { value: 'Keys', label: 'Named local contact' }, { value: 'Villa', label: 'Access measured first' }],
    sections: [
      { title: 'One inventory for several sources', paragraphs: ['If items come from your existing home, a storage unit and French shops, separate each collection point with its own contact, reference and access window.'] },
      { title: 'Check what the seller is leaving', paragraphs: ['Furniture included in a property sale, items to be removed and goods still owned by the seller should be resolved before moving day. Do not authorise disposal of disputed belongings.'] },
      { title: 'Prepare rural access', paragraphs: ['For villas and village houses, measure gates and note private-road surfaces, gradients, low branches, courtyard turns and the final carrying distance.'] },
    ],
    steps: standardSteps,
    faqs: [
      { q: 'Can I organise the move while I am in the UK?', a: 'Yes, provided the authorised contacts, access, keys and inventory are clear and someone can receive the delivery as agreed.' },
      { q: 'Can you combine several shop collections?', a: 'Multiple collections can be assessed when every address, order reference, package size and time window is supplied.' },
      { q: 'What if the villa has a narrow access road?', a: 'Send measurements and photographs. The vehicle and delivery method must be confirmed before the slot is accepted.' },
    ],
  },
  {
    slug: 'moving-to-carcassonne',
    title: 'Moving to Carcassonne | English Planning Guide',
    description: 'Moving to Carcassonne or the Aude? An English guide to access, parking, inventories, villas, old-town properties and choosing a local removal quote.',
    eyebrow: 'English guide · Moving to the Aude',
    heading: 'A practical moving guide for new Carcassonne property owners',
    intro: 'The move should be planned around the exact property, not a generic idea of southern France. Old-town access, village streets, rural lanes, summer demand and property completion dates all affect the final arrangement.',
    frenchPath: '/blog/',
    image: '/images/demenagement-ville.webp',
    imageAlt: 'Planning a move to Carcassonne in southern France',
    highlights: [{ value: 'Access', label: 'Measure before booking' }, { value: 'Parking', label: 'Check local restrictions' }, { value: 'Inventory', label: 'Quote from real volume' }],
    sections: [
      { title: 'Understand the type of property', paragraphs: ['A flat inside the Bastide, a property near the Cité, a modern estate and a remote stone house require different vehicle and carrying plans. Ask the agent or seller for practical access information before completion.'], bullets: ['Road and gate width', 'Stairs, lifts and internal turns', 'Safe parking or permit needs', 'Distance from vehicle to the door', 'Keys and authorised delivery contact'] },
      {
        title: 'Use a measured inventory',
        paragraphs: ['Room count alone is not enough. List furniture, boxes, appliances, garden equipment and fragile items, and use dimensions for large pieces.'],
        link: { href: '/en/', label: 'Explore our removal services in Carcassonne' },
      },
      { title: 'Allow for legal and timing dependencies', paragraphs: ['Property completion, customs on non-EU routes and local parking arrangements may sit outside the mover’s control. Identify responsibilities and keep a fallback plan.'] },
    ],
    steps: [
      { title: 'Six to eight weeks before', text: 'Start the inventory, measure difficult items and obtain access information from the property.' },
      { title: 'Before accepting a quote', text: 'Check the declared load, addresses, dates, labour, vehicle, optional work and payment terms.' },
      { title: 'One week before', text: 'Reconfirm keys, parking, contacts and anything added to the inventory.' },
      { title: 'On delivery', text: 'Check the agreed inventory and record any visible issue at the time of handover.' },
    ],
    faqs: [
      { q: 'Is Carcassonne difficult for removal vehicles?', a: 'Some historic streets and properties have restricted access, while suburban areas may be straightforward. The exact address must be checked.' },
      { q: 'Do I need a parking permit?', a: 'It depends on the street, vehicle and local rules. Check with the relevant mairie and do not assume parking is automatically available.' },
      { q: 'When should I ask for a quote?', a: 'Start once you have a realistic inventory and likely dates. Final confirmation should wait until the addresses, access and key arrangements are clear.' },
    ],
  },
  {
    slug: 'removal-prices-carcassonne',
    title: 'Removal Prices in Carcassonne | Flat and House Moves',
    description: 'What does a move in Carcassonne cost? Learn how access, distance, labour and packing affect your price. Send an inventory or photos for a free written quote.',
    eyebrow: 'Moving costs · Carcassonne and the Aude',
    heading: 'How much does a move in Carcassonne cost?',
    intro: 'The same sofa takes longer to move down three flights of stairs and along the street than by lift to a van outside the door. We check your inventory, route and access at both ends, then give you a free written quote.',
    frenchPath: '/tarifs/',
    image: '/images/transport.webp',
    imageAlt: 'Removal price planning in Carcassonne',
    serviceName: 'Removal quote in Carcassonne',
    highlights: [{ value: 'Free', label: 'No obligation' }, { value: 'Personal', label: 'Access and inventory review' }, { value: 'Written', label: 'Total and included work' }],
    detailsTitle: 'What affects the cost of your move?',
    detailsIntro: 'The load determines the size of vehicle. We work out how many people, how much time and what equipment the job needs by looking at both addresses.',
    sections: [
      {
        title: 'Moving flat: stairs and lifts',
        paragraphs: ['Measure the lift entrance as well as the cabin. For items that must go by the stairs, note the floor and the width of the tightest turn on the landing.'],
        link: { href: '/en/flat-removals-carcassonne/', label: 'Plan a flat move' },
      },
      {
        title: 'Moving house: what else needs moving?',
        paragraphs: ['Remember the garage, cellar, sheds and garden. A long path between the front door and the van adds carrying time, even on a short move.'],
        link: { href: '/en/house-removals-carcassonne/', label: 'Plan a house move' },
      },
      {
        title: 'Heavy items and specialist equipment',
        paragraphs: ['For a safe or piano, share the weight, dimensions and photos of any tight turns. We check the clearances and decide what equipment and team are needed.'],
        link: { href: '/en/pianoplan-stair-climber-carcassonne/', label: 'Check access for a heavy item' },
      },
      {
        title: 'What to check in your written quote',
        paragraphs: ['Check both addresses, the inventory, access, the team and vehicle, protection, timing, total cost and payment terms. Ask us to list any packing, dismantling or heavy items you need help with. These are not automatically included.'],
        link: { href: '#quote', label: 'Request a free written quote' },
      },
    ],
    steps: standardSteps,
    faqs: [
      { q: 'How much is a move from Limoux to Carcassonne?', a: 'The route alone is not enough to give a price. Send a list of furniture and boxes, the floors and the distance from each entrance to the parking space.' },
      { q: 'How much does a 40 m³ house move cost?', a: '40 m³ measures the load, not the floor area. Tell us whether it includes the garage, cellar and garden furniture. We also check parking, the route and any dismantling before quoting.' },
      { q: 'What about longer moves within France or abroad?', a: 'Driving time, tolls, stops, delivery windows and any international formalities are considered alongside loading and unloading.' },
      { q: 'How can I compare two removal quotes?', a: 'Check that both cover the same inventory, access and date. For a wardrobe, for instance, does each price include taking it apart, carrying it upstairs and reassembling it in the right room?' },
      { q: 'When will I know the price?', a: 'We review the details you send. If necessary, we ask for photos, measurements or a visit before sending your free written quote.' },
    ],
    related: [
      { href: '/en/removals-carcassonne/', title: 'Access in Carcassonne', text: 'Check the street, parking and carrying distance before requesting a quote.' },
      { href: '/en/removals-limoux/', title: 'Limoux to Carcassonne', text: 'Plan collection and delivery at both ends of a local move.' },
      { href: '/en/office-removals-carcassonne/', title: 'Office moves', text: 'Business moves are priced individually according to inventory, access and timing.' },
    ],
  },
  {
    slug: 'how-it-works',
    title: 'How Our Carcassonne Removal Service Works',
    description: 'How to request and confirm a removal in Carcassonne: inventory, access review, written quote, booking, collection and delivery.',
    eyebrow: 'A clear process from enquiry to delivery',
    heading: 'How the removal process works',
    intro: 'A reliable move starts with accurate information and ends with a clearly agreed handover. Here is the practical route from the first English-language enquiry to the booked service.',
    frenchPath: '/comment-ca-marche/',
    image: '/images/equipe.webp',
    imageAlt: 'Removal planning process in Carcassonne',
    highlights: [{ value: '1', label: 'Complete enquiry' }, { value: '2', label: 'Written quote' }, { value: '3', label: 'Confirmed move' }],
    sections: [
      { title: 'Before the quote', paragraphs: ['We review the route, inventory, access, date and optional work. A visit or additional photographs may be requested when the volume or access is uncertain.'] },
      { title: 'Before the booking', paragraphs: ['Read the quote, check the identities and addresses, and make sure every expected task appears. Ask about anything unclear before acceptance.'] },
      { title: 'Before collection', paragraphs: ['Reconfirm contact people, keys, parking and any changes to the load. Undeclared additions can affect vehicle capacity, timing and price.'] },
    ],
    steps: standardSteps,
    faqs: [
      { q: 'When will I get a price?', a: 'We check your inventory, the route and access before sending a written quote.' },
      { q: 'Will you visit the property first?', a: 'A visit or further evidence may be requested when volume, access or specialist items cannot be assessed reliably from the enquiry.' },
      { q: 'When is the booking confirmed?', a: 'The date and service are confirmed according to the accepted written arrangement and any stated payment conditions.' },
    ],
  },
  {
    slug: 'why-choose-us',
    title: 'Transport Carcassonne | Business Details and Safeguards',
    description: 'Check the identity, quote process, contact details and service safeguards behind Transport Carcassonne before booking your removal.',
    eyebrow: 'Verifiable details before promises',
    heading: 'What you can verify before booking',
    intro: 'A polished website should not replace due diligence. Transport Carcassonne publishes its French business identity, direct contact details and a quote process designed to make the service scope checkable before commitment.',
    frenchPath: '/nos-garanties/',
    image: '/images/equipe.webp',
    imageAlt: 'Transport Carcassonne business and removal team information',
    highlights: [{ value: '104 166 780', label: 'SIREN' }, { value: 'Carcassonne', label: 'RCS registration' }, { value: 'Direct', label: 'Phone and email contact' }],
    sections: [
      { title: 'Published business identity', paragraphs: ['The business operates under the trade name Transport Carcassonne. The registered individual entrepreneur is Andriy KARPOV, SIRET 104 166 780 00015, R.C.S. Carcassonne.'] },
      { title: 'A scope that can be checked', paragraphs: ['The quote should identify what is included, what remains the customer’s responsibility, the applicable price and the information used to calculate it.'] },
      { title: 'Real evidence only', paragraphs: ['Customer reviews are linked to the public Google profile. The website does not add self-serving review structured data or invent accreditations, vehicles, teams or completed projects.'] },
    ],
    steps: standardSteps,
    faqs: [
      { q: 'Is Transport Carcassonne a registered business?', a: 'The published registration is SIRET 104 166 780 00015 and R.C.S. Carcassonne 104 166 780.' },
      { q: 'What should I verify before acceptance?', a: 'Check the business identity, addresses, inventory, access assumptions, included work, price, payment conditions and any insurance information relevant to your goods.' },
      { q: 'Are Google reviews shown as rich-result markup?', a: 'No. Reviews may be displayed as editorial content, but the site does not mark its own displayed reviews as AggregateRating or Review structured data.' },
    ],
  },
  {
    slug: 'about-transport-carcassonne',
    title: 'About Transport Carcassonne | Local Removal Business',
    description: 'About Transport Carcassonne, a registered local transport and removal business serving Carcassonne, the Aude and longer routes.',
    eyebrow: 'Local business · Direct contact',
    heading: 'Transport Carcassonne: local removals and transport',
    intro: 'Transport Carcassonne is a locally registered business for removals, furniture transport, local delivery and related handling services. Enquiries are handled directly rather than sold as leads to multiple companies.',
    frenchPath: '/a-propos/',
    image: '/images/realisations/transport-carcassonne-cartons-escalier.webp',
    imageAlt: 'Moving boxes gathered beside steps and an open van before loading',
    highlights: [{ value: '2026', label: 'Registered activity began' }, { value: 'Aude', label: 'Local service area' }, { value: 'Direct', label: 'Owner contact' }],
    sections: [
      { title: 'Registered in Carcassonne', paragraphs: ['Trade name: Transport Carcassonne. Registered operator: Andriy KARPOV, entrepreneur individuel. SIRET 104 166 780 00015; R.C.S. Carcassonne 104 166 780.'] },
      { title: 'Services assessed individually', paragraphs: ['The business handles local and longer removals, furniture transport, shop deliveries, packing options and selected heavy-item enquiries. The photo shows boxes ready for loading on a real move; see more in the work gallery below.'] },
      { title: 'English-language enquiries welcome', paragraphs: ['British property owners can send written requirements in English. If any French contractual wording is unclear, request an explanation before acceptance.'] },
    ],
    steps: standardSteps,
    faqs: [
      { q: 'Where is the business based?', a: 'The business is registered in Carcassonne and serves the city, nearby Aude towns and longer routes subject to assessment.' },
      { q: 'Is this a comparison or lead-selling website?', a: 'No. Enquiries submitted on this site go directly to Transport Carcassonne.' },
      { q: 'How can I contact the business?', a: 'Call 06 80 87 30 47 from France, use +33 6 80 87 30 47 internationally, or email contact@transportcarcassonne.fr.' },
    ],
    related: [
      { href: '/en/our-work/', title: 'See our work in photographs', text: 'Browse the public gallery of loading, furniture transport and handling work.' },
      { href: '/en/urgent-transport-carcassonne/', title: 'Urgent transport', text: 'Today or tomorrow, subject to availability.' },
      { href: '/en/furniture-delivery-carcassonne/', title: 'Furniture delivery', text: 'Shop, storage or private collection.' },
    ],
  },
  {
    slug: 'long-distance-logistics-assistance',
    title: 'Belongings Collection and Delivery | Carcassonne',
    description: 'Left luggage or boxes in Carcassonne? Ask about authorised collection, key handover and delivery to another town in France. Written quotes for multi-stop trips.',
    eyebrow: 'Long-distance logistics · Carcassonne and mainland France',
    heading: 'Collecting your belongings when you can’t be there',
    intro: 'Already left Carcassonne without your bags? We can assess collection from a relative, a garage or another agreed location and delivery to a different town in France. We confirm who can release the items and who will receive them before we set off.',
    frenchPath: '/mission-logistique-longue-distance/',
    image: '/images/demenagement-longue-distance.webp',
    imageAlt: 'Long-distance logistics mission from Carcassonne across France',
    serviceName: 'Bespoke long-distance logistics assistance from Carcassonne',
    formService: 'mission-logistique',
    highlights: [
      { value: 'Case by case', label: 'Every step assessed' },
      { value: 'France', label: 'Long-distance routes' },
      { value: 'Written', label: 'Scope before departure' },
    ],
    sections: [
      {
        title: 'Who can let us in?',
        paragraphs: ['Suppose your sister holds the keys but you will receive the boxes. Tell us where to collect the keys, which boxes to take, who needs the keys back and when you can accept delivery.'],
        bullets: ['Permission to enter and collect', 'A list of the items to take', 'Time windows at each stop', 'A signature or photo at handover if agreed'],
      },
      {
        title: 'Passenger travel remains a separate regulated service',
        paragraphs: ['Transport Carcassonne assesses logistics, handling, delivery and transport of goods. This page does not sell passenger transport or medical transport. If a person must travel, they contract directly with an authorised taxi, VTC or medical transport provider; our practical timing can be coordinated with the carrier they choose.'],
      },
      {
        title: 'For a hospital or care-facility discharge',
        paragraphs: ['We can assess the non-medical logistics around the situation: collecting authorised belongings, moving luggage, dealing with keys or meeting another named contact. The passenger journey itself must be arranged separately with the appropriate licensed provider, and we do not collect or store medical information.'],
      },
      {
        title: 'Vehicle-related tasks need the owner’s authority',
        paragraphs: ['A key handover, garage appointment or agreed photographic check can be considered. Driving, recovering, selling or repairing a vehicle may require written authority, suitable insurance or a separate qualified professional and is never assumed to be included.'],
      },
    ],
    steps: [
      { title: 'Explain the required outcome', text: 'Give the cities, date, deadline, contacts and the practical problem that must be solved.' },
      { title: 'Separate each responsibility', text: 'List the belongings, keys, appointments and authorisations, and identify any task handled by another provider.' },
      { title: 'Agree useful proof', text: 'Choose a non-sensitive inventory, photograph, signature or confirmation call for collection and delivery.' },
      { title: 'Confirm the written itinerary', text: 'The route, stops, timing, waiting, costs, exclusions and contingency are agreed before departure.' },
    ],
    faqs: [
      { q: 'Can you collect belongings from a hospital, care facility or home?', a: 'The request can be assessed when access is authorised and the items are identified in advance. The facility or on-site contact must confirm its collection procedure.' },
      { q: 'Can you drive the person to another city?', a: 'Passenger transport is not sold through this logistics service. The passenger contracts directly with an authorised taxi or VTC, or the appropriate medical transport provider. Our timing can be coordinated with that separate journey.' },
      { q: 'Can you deal with a vehicle left behind?', a: 'A key handover, garage meeting or photographic check can be assessed. Driving, towing, selling or repairing the vehicle requires the owner’s written authority and may require another suitably insured professional.' },
      { q: 'Do you handle medical transport?', a: 'No. We are not an ambulance, VSL or medical transport provider. We only assess the non-medical logistics surrounding the situation.' },
      { q: 'How is the price calculated?', a: 'The quote considers distance, total time, stops, waiting, access, belongings and known external costs. Only the written quote confirms the price and included tasks.' },
    ],
    related: [
      { href: '/en/long-distance-removals-france/', title: 'Long-distance removals', text: 'A conventional furniture and box move in France.' },
      { href: '/en/urgent-transport-carcassonne/', title: 'Urgent local transport', text: 'A material request needed today or tomorrow.' },
      { href: '/en/furniture-transport-carcassonne/', title: 'Furniture transport', text: 'For one item or a defined load rather than a multi-step mission.' },
    ],
  },
  {
    slug: 'quote',
    title: 'English Removal Quote Carcassonne | Free Request',
    description: 'Request a removal or transport quote in English for Carcassonne and the Aude. Send your route, inventory, access, date and optional services.',
    eyebrow: 'Free quote request · No lead resale',
    heading: 'Request your Carcassonne removal quote in English',
    intro: 'Give enough information for a useful first assessment: collection and delivery locations, preferred date, property access, inventory and any packing, dismantling or special handling you want included.',
    frenchPath: '/devis/',
    image: '/images/transport.webp',
    imageAlt: 'Request an English removal quote in Carcassonne',
    serviceName: 'Removal quote request',
    highlights: [{ value: 'Free', label: 'No-obligation request' }, { value: 'Direct', label: 'Sent to the business' }, { value: 'English', label: 'Written enquiries welcome' }],
    sections: [
      { title: 'What helps us prepare your quote', paragraphs: ['Room count is only a starting point. A furniture and box inventory and approximate dimensions for large items reduce uncertainty. You can’t attach photos to this form. If they would help us assess access or a large item, we’ll agree how to send them after our first exchange.'], bullets: ['Both full locations or towns', 'Preferred date or date range', 'Floors, lifts, gates and parking', 'Furniture, boxes and appliances', 'Packing, dismantling or heavy items'] },
      { title: 'Your online request is not the final contract', paragraphs: ['The information is reviewed before a firm written quote is issued. Check every assumption and included task before accepting.'] },
      { title: 'For urgent local work', paragraphs: ['If the job must happen today, call as well as sending the form. Immediate availability can only be checked against the live schedule.'] },
    ],
    steps: standardSteps,
    faqs: [
      { q: 'Is the quote request free?', a: 'Yes. Sending the request is free and does not oblige you to accept a later proposal.' },
      { q: 'Will my enquiry be sold to other movers?', a: 'No. The request is sent directly to Transport Carcassonne.' },
      { q: 'Can I attach photos to this form?', a: 'No. Send photos separately by WhatsApp or email. Leave out faces, documents and access codes.' },
    ],
  },
  {
    slug: 'contact',
    title: 'Contact Transport Carcassonne | English Enquiries',
    description: 'Contact Transport Carcassonne for a removal, furniture delivery or urgent local transport enquiry in English. Phone, WhatsApp and email.',
    eyebrow: 'Direct contact · No call centre',
    heading: 'Contact Transport Carcassonne',
    intro: 'For an urgent local request, call with both addresses and the item list. For a planned move, send the form in English so the route, access, inventory and date can be reviewed together.',
    frenchPath: '/contact/',
    image: '/images/transport.webp',
    imageAlt: 'Contact Transport Carcassonne for an English removal enquiry',
    highlights: [{ value: '+33 6 80 87 30 47', label: 'International phone format' }, { value: 'WhatsApp', label: 'Written details' }, { value: 'Email', label: 'contact@transportcarcassonne.fr' }],
    sections: [
      { title: 'Choose the right contact method', paragraphs: ['Call for work needed today or tomorrow. Use WhatsApp or email for a written inventory, dimensions and access notes. Use the quote form for a complete planned move.'] },
      { title: 'Opening hours', paragraphs: [`${SITE.hoursEn}. Closed on Sundays. Please book your slot in advance.`] },
      { title: 'What to include in the first message', paragraphs: ['State both towns, the preferred date, the items, floors, lifts, parking and whether any item is heavy, fragile or needs dismantling.'] },
    ],
    steps: standardSteps,
    faqs: [
      { q: 'What number should I use from the UK?', a: 'Use +33 6 80 87 30 47. From a French telephone, use 06 80 87 30 47.' },
      { q: 'Can I contact you on WhatsApp?', a: 'Yes. Written details are useful, especially for item dimensions and access information.' },
      { q: 'When are you open?', a: `${SITE.hoursEn}. Closed on Sundays.` },
    ],
  },
];

type ResidentialTown = Extract<typeof CITIES[number], { localMove: unknown }>;

const residentialGuides = {
  trebes: {
    description: 'Moving into a canalside flat or a house with a garden in Trèbes? Check parking and costs for your move in town or to Carcassonne. Free quotes in English.',
    intro: 'Moving into a flat by the Canal du Midi or leaving a house with a garden? Our Carcassonne team handles moves within Trèbes and between the two towns in either direction.',
    flat: 'For a canalside flat, tell us which street the front door opens onto. If the van has to stop further away, estimate the walking distance to the entrance and count the steps up to your flat.',
    house: 'Include bikes in the garage, the garden table and tools in the shed. Can we load from the garage onto the street or will we need to carry everything through the house?',
    access: 'Near Avenue Pierre Curie, look for a place where the van could stop on the same side as the entrance. Ask the town hall how to reserve space in the street if you need it.',
    faqs: [
      { q: 'Can the van park right outside my home by the canal?', a: 'It depends on the street and how much space is available. Describe the path from the nearest parking space. If a photo would help, we can arrange how to share it after you enquire.' },
      { q: 'What if I’m only moving a few streets away?', a: 'Select “Within Trèbes” to fill in both towns. Tell us about the floors and access at each address even for a short move.' },
      { q: 'Can you move just my living room furniture?', a: 'Choose “Furniture transport or delivery” and list the dimensions of your sofa, chairs and other items. The studio price is not a flat fee for a few pieces of furniture.' },
    ],
  },
  'lezignan-corbieres': {
    description: 'Removals in Lézignan-Corbières and between Lézignan and Carcassonne. Get a free quote in English for a flat, a house with a cellar or one heavy item.',
    intro: 'Moving into an upstairs flat or leaving a house with a cellar and outbuildings? Our Carcassonne team handles moves within Lézignan-Corbières and between the two towns in either direction.',
    flat: 'Will your sofa fit round the bend in the stairs? For a town-centre flat, tell us which floor you’re on, the size of the sofa, the width of the stairs and the depth of the landing. If there’s a lift, measure the doorway and the inside of the lift too.',
    house: 'Moving out of a traditional winegrower’s house? Include the contents of the cellar and outbuildings as well as the main rooms. If the outbuilding opens onto a different street, we may be able to load directly from there rather than carry furniture through the house.',
    access: 'The Wednesday morning market takes place around the town hall. If you’re moving nearby, ask the municipal police where the van can park and whether you need permission. If the nearest space is in another street, tell us how far it is on foot to your door.',
    faqs: [
      { q: 'How much does a move within Lézignan-Corbières cost?', a: 'Even if you’re moving just two streets away, a third-floor flat without a lift or a long walk across a courtyard can add loading time. We base your quote on how much you’re moving and access at both addresses.' },
      { q: 'Can you move just a chest freezer out of my cellar?', a: 'You can request a quote for the freezer alone. Tell us its dimensions and approximate weight, the number of steps and the width of the cellar doorway. If the stairs turn, a photo of the landing helps us check there’s enough room before we confirm the move.' },
      { q: 'Can you move me from Carcassonne to Lézignan-Corbières?', a: 'Yes, we cover both directions. Select your route in the form and tell us when you expect to collect the keys at your new home.' },
      { q: 'Can I request a quote without knowing the volume?', a: 'Give us a rough box count and list the larger pieces of furniture room by room. Let us know what will stay in the house so we can exclude it from the load.' },
    ],
  },
  pezens: {
    description: 'Moving between Pezens and Carcassonne or within the village? Check driveway and stair access, compare local costs and request a free quote in English.',
    intro: 'Leaving a flat in Carcassonne for a house in Pezens? We handle moves in both directions and within the village. We check access at each home before quoting.',
    flat: 'If you’re moving into a flat in Carcassonne, will the bed fit up the stairs? Tell us the floor, the width of the narrowest passage and whether the building has a lift.',
    house: 'Measure the gap between your gateposts. If the van cannot enter the drive, how far will we need to carry the sofa and boxes? Include patio furniture and the contents of the garage in your list.',
    access: 'The RD 6113 runs through Pezens. If your house faces this road, tell us whether the van can pull into the courtyard or reach the garage from a side street. Ask the town hall about reserving space on the road if necessary.',
    faqs: [
      { q: 'Is a short move from Pezens to Carcassonne always cheaper?', a: 'The drive is short, but loading time varies. A sloping drive, stairs without a lift or a wardrobe to dismantle can all affect the price.' },
      { q: 'What should I measure when moving from a flat to a house?', a: 'At the flat, check the width of the staircase or the lift dimensions. At the house, measure the gate and the narrowest doorway on the way to the room for your widest piece of furniture.' },
      { q: 'Can you take just the large furniture?', a: 'Yes. Choose “Furniture transport or delivery” and list only the items you want us to move. Tell us if you’re taking the boxes yourself.' },
    ],
  },
};

function residentialPage({ slug, name, localMove, distance }: ResidentialTown): EnglishPage {
  const copy = residentialGuides[slug];
  return {
    slug: `removals-${slug}`,
    title: `Removals in ${name} | House and flat moving quotes`,
    description: copy.description,
    eyebrow: `Local removals · ${localMove.postcode} · Aude`,
    heading: `Removals in ${name}`,
    intro: copy.intro,
    frenchPath: `/demenagement-${slug}/`,
    ...townImage(slug),
    serviceName: `House and flat removals in ${name}`,
    highlights: [
      { value: `${distance} km`, label: 'Approx. from Carcassonne' },
      { value: 'English', label: 'Written enquiries welcome' },
      { value: 'Free quote', label: 'Based on your move' },
    ],
    detailsTitle: `Planning a move in ${name}`,
    detailsIntro: 'Walk from the nearest parking space to your front door at both addresses. Note any narrow turns and check whether your largest piece of furniture will fit.',
    sections: [
      { title: 'Moving flat', paragraphs: [copy.flat], link: localStoryLink('apartment') },
      { title: 'Moving house', paragraphs: [copy.house], link: localStoryLink('house') },
      {
        title: `Where can the van park in ${name}?`,
        paragraphs: [copy.access],
        link: { href: localMove.councilUrl, label: `${name} council contacts (in French)` },
      },
      {
        title: `How much does a move from ${name} to Carcassonne cost?`,
        paragraphs: ['The journey is only part of the cost. The route from the door to the van, access at delivery and your inventory determine the team and time needed. We confirm the total in writing.'],
        link: { href: '/en/removal-prices-carcassonne/#details', label: 'What affects your moving costs?' },
      },
    ],
    steps: standardSteps,
    faqs: copy.faqs,
    related: [
      { href: '/en/flat-removals-carcassonne/', title: 'Flat moves', text: 'Plan for lifts, stairs and shared access.' },
      { href: '/en/house-removals-carcassonne/', title: 'House moves', text: 'Include the garage, garden and outbuildings.' },
      { href: '/en/removals-carcassonne/', title: 'Access in Carcassonne', text: 'Check parking and access by neighbourhood.' },
    ],
  };
}

function narbonnePage(city: Extract<typeof CITIES[number], { slug: 'narbonne' }>): EnglishPage {
  return {
    slug: 'removals-narbonne',
    title: 'Removals to and from Narbonne | Free Written Quote',
    description: 'Moving to Narbonne or leaving for Carcassonne? Ask in English for a free quote for furniture, a flat or a house. We check access and key handover times.',
    eyebrow: 'Narbonne · Home removals',
    heading: 'Removals to and from Narbonne',
    intro: `We move furniture and entire households to and from Narbonne. Our team travels from Carcassonne, about ${city.distance} km away. As this is beyond our usual ${SITE.serviceRadius} km area, we check the route and availability before confirming a date.`,
    frenchPath: city.fr,
    ...townImage(city.slug),
    serviceName: 'Removals in Narbonne',
    highlights: [
      { value: 'Both ways', label: 'Narbonne and Carcassonne' },
      { value: 'English', label: 'Written enquiries welcome' },
      { value: 'Free quote', label: 'Agreed work and price in writing' },
    ],
    detailsTitle: 'What time can you get the keys?',
    detailsIntro: 'If you’re handing back one set of keys and collecting another on the same day, tell us when you have to leave and when we can start unloading.',
    sections: [
      {
        title: 'A flat near Les Halles',
        paragraphs: ['Which street leads to the entrance you actually use? If the van has to stop on the quay or around the corner, estimate the walk to the building and count any steps before the lift.'],
        link: { href: '/en/flat-removals-carcassonne/', label: 'Check the lift and staircase' },
      },
      {
        title: 'From Narbonne to Carcassonne',
        paragraphs: ['A booked lift or a narrow street at your new home can affect when we need to load in Narbonne. Let us know about any time limits at the delivery address.'],
        link: { href: '/en/removals-carcassonne/', label: 'Parking by neighbourhood in Carcassonne' },
      },
      {
        title: 'Moving out of a house',
        paragraphs: ['List garden furniture, tools and anything stored in the garage separately. If the van can reach a side gate, we may be able to load some items without carrying them through the house.'],
        link: { href: '/en/moving-volume-calculator/', label: 'Build your room-by-room inventory' },
      },
    ],
    steps: standardSteps,
    faqs: [
      { q: 'Does the quote allow for travel from Carcassonne?', a: 'Yes. We take the journey from our base into account as well as loading, delivery and the route between your two addresses.' },
      { q: 'What if both addresses are in Narbonne?', a: 'Enter Narbonne for collection and delivery. Describe each entrance separately, for example “collect from a second-floor flat without a lift, deliver through a ground-floor garage”.' },
      { q: 'Can I book a move for just a sofa and a wardrobe?', a: 'You can request a quote for those two items. Include their dimensions, whether the wardrobe comes apart and who will reassemble it.' },
    ],
    related: [
      { href: '/en/removal-prices-carcassonne/#details', title: 'Moving costs', text: 'See how the walk from the van and the work inside the property affect the price.' },
      { href: '/en/pianoplan-stair-climber-carcassonne/', title: 'Heavy items on stairs', text: 'Check a tricky landing, even if the item is staying in the same building.' },
      { href: '/en/packing-service-carcassonne/', title: 'Packing help', text: 'Choose which rooms to pack yourself and what to leave to the team.' },
    ],
  };
}

const cityNotes: Record<Exclude<Extract<typeof CITIES[number], { page: 'standard' }>['slug'], 'narbonne'>, string> = {
  bram: 'Bram is about 23 km west of Carcassonne. Property gates, village streets and the safe parking position are useful details for the quote.',
  capendu: 'Capendu is about 18 km east of Carcassonne. Narrow village access and rural delivery points should be checked before choosing the vehicle.',
  alzonne: 'Alzonne is about 15 km west of Carcassonne. Older properties and nearby rural homes may require measurements for gates, stairs or private access roads.',
};

// The Carcassonne guide and the LocalMovePage routes have their own content.
const cityPages: EnglishPage[] = CITIES.filter(city => city.page !== 'guide' && city.page !== 'dedicated')
  .map(city => 'localMove' in city ? residentialPage(city) : city.slug === 'narbonne' ? narbonnePage(city) : ({
  slug: `removals-${city.slug}`,
  title: `Removals in ${city.name} | English Enquiries`,
  description: `Local removals in ${city.name} near Carcassonne for homes, flats, villas, furniture and boxes. English enquiries and written quotes welcome.`,
  eyebrow: `${city.name} · Local removal service`,
  heading: `Removals in ${city.name}, planned with clear access details`,
  intro: `${cityNotes[city.slug]} Transport Carcassonne can assess home moves, furniture transport and collections between ${city.name}, Carcassonne and other destinations.`,
  frenchPath: `/demenagement-${city.slug}/`,
  ...townImage(city.slug),
  serviceName: `Removal service in ${city.name}`,
  highlights: [
    { value: `${city.distance} km`, label: 'Approx. from Carcassonne' },
    { value: 'English', label: 'Written enquiries welcome' },
    { value: 'Quote', label: 'Based on real access' },
  ],
  sections: [
    {
      title: `Planning a move in ${city.name}`,
      paragraphs: [`Send the exact collection and delivery points rather than the town name alone. A village-centre house, an upper-floor flat and a rural property near ${city.name} require different handling and parking plans.`],
      bullets: ['Complete furniture and box inventory', 'Floors, lifts, stairs and door widths', 'Gate, driveway and parking information', 'Preferred date or date range', 'Any packing, dismantling or heavy-item request'],
    },
    {
      title: `Routes between ${city.name} and Carcassonne`,
      paragraphs: [`Local routes can include a complete household, a partial move, several pieces of furniture or a shop collection. For work outside the core area, the actual mileage and schedule are assessed before confirmation.`],
    },
    {
      title: 'A clear written scope before booking',
      paragraphs: ['The quote should state the declared load, both addresses, access assumptions, labour, vehicle, protections, included options and price.'],
    },
  ],
  steps: standardSteps,
  faqs: [
    { q: `Do you provide removals in ${city.name}?`, a: `Yes, requests in ${city.name} can be assessed from the Carcassonne base. The date is confirmed according to route, volume, access and availability.` },
    { q: `Can you move furniture between ${city.name} and Carcassonne?`, a: 'Yes, single items, several pieces or a partial load can be quoted from accurate dimensions and access information.' },
    { q: 'Can I send the details in English?', a: 'Yes. Send the inventory, route, access and preferred date in English, and ask for clarification before accepting any wording you do not understand.' },
    { q: 'How can I get a price?', a: 'Send a list of items, access details and both locations. Our team reviews the job and confirms your price in writing.' },
  ],
}));

export const ENGLISH_PAGES = [...commercialPages, ...cityPages, ...ADDITIONAL_ENGLISH_PAGES];

export const ENGLISH_PAGE_BY_SLUG = new Map(ENGLISH_PAGES.map(page => [page.slug, page]));
