// Starter kits: small, practical bundles assembled from the real catalog.
import { products } from './products';

const bySlug = new Map(products.map((product) => [product.slug, product]));

export const kits = [
  {
    slug: 'exam-room',
    name: 'Exam room starter',
    tagline: 'A first room, fully stocked',
    note: 'The essentials you reach for in almost every visit, from intake to the exam table.',
    accent: 'lav',
    items: [
      'digital-infrared-thermometer',
      'stethoscope',
      'nitrile-exam-gloves',
      'disposable-surgical-face-masks',
      'penlight',
    ],
  },
  {
    slug: 'wound-care',
    name: 'Wound care kit',
    tagline: 'Clean, cover, secure',
    note: 'Dressings, tape, and cleaning supplies for the everyday cut, scrape, and change of dressing.',
    accent: 'blush',
    items: [
      'sterile-gauze-pads',
      'elastic-bandage',
      'adhesive-bandages',
      'medical-tape',
      'hydrogen-peroxide-3',
    ],
  },
  {
    slug: 'diagnostics',
    name: 'Diagnostics kit',
    tagline: 'Vitals, all in one bag',
    note: 'Blood pressure, oxygen, temperature, and a stethoscope - the four readings most visits start with.',
    accent: 'mint',
    items: [
      'blood-pressure-monitor',
      'pulse-oximeter',
      'digital-infrared-thermometer',
      'stethoscope',
    ],
  },
  {
    slug: 'hygiene',
    name: 'Hygiene & safety kit',
    tagline: 'Between every patient',
    note: 'Sanitizer, wipes, gloves, and an N95 for the room that has to be turned over fast.',
    accent: 'peach',
    items: ['hand-sanitizer-gel-70', 'antiseptic-wipes', 'nitrile-exam-gloves', 'n95-respirator-mask'],
  },
];

/** Resolve a kit's item slugs to catalog products, skipping anything missing. */
export function kitProducts(kit) {
  return kit.items.map((slug) => bySlug.get(slug)).filter(Boolean);
}

/** Sum of the kit's real catalog prices. */
export function kitTotal(kit) {
  return kitProducts(kit).reduce((sum, product) => sum + product.price, 0);
}

export const kitBySlug = Object.fromEntries(kits.map((kit) => [kit.slug, kit]));
