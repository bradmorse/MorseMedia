// Update 9.14: homepage concepts shown on /services/websites.
// These are made-up businesses (fictional names, 555 phone numbers), built the same way as the free
// homepage ideas sent to real prospects. Keep them labeled as concepts: never present them as client work.

export type WebsiteConcept = {
  src: string;
  width: number;
  height: number;
  alt: string;
  name: string;
  kind: string;
  notes: string;
};

export const websiteConcepts: WebsiteConcept[] = [
  {
    src: '/images/websites/concept-auto-repair.webp',
    width: 1280,
    height: 1600,
    alt: 'Concept homepage for a fictional auto repair shop: a dark navy header with a call button, a large headline, an appointment button and a grid of services.',
    name: 'Ridgeline Auto Care',
    kind: 'Auto repair shop',
    notes: 'Tap-to-call up top, services in plain words and an appointment request form.',
  },
  {
    src: '/images/websites/concept-shoe-repair.webp',
    width: 1280,
    height: 1600,
    alt: 'Concept homepage for a fictional shoe repair shop: warm cream and leather-brown colors, a serif headline and a list of repairs with prices.',
    name: 'Hollow Creek Shoe Repair',
    kind: 'Shoe & leather repair',
    notes: 'A price list people can check before they drive over, and before-and-after photos.',
  },
  {
    src: '/images/websites/concept-antique-market.webp',
    width: 1280,
    height: 1600,
    alt: 'Concept homepage for a fictional antique market: a serif headline, booth photos and a row of new arrivals with prices and booth numbers.',
    name: 'Old Depot Antique Market',
    kind: 'Antique mall',
    notes: 'New arrivals each week with booth numbers, categories and booth rentals for dealers.',
  },
];

export const websiteConceptPhone = {
  src: '/images/websites/concept-auto-repair-phone.webp',
  width: 780,
  height: 1688,
  alt: 'The auto repair concept on a phone: the address and hours, a call button, the headline and an appointment button, all stacked to fit the screen.',
};
