/**
 * Catalog categories. `slug` matches `product.category` in products.js.
 */
export const categories = [
  {
    slug: 'ppe',
    name: 'PPE',
    fullName: 'Personal protective equipment',
    description:
      'Exam gloves, masks, respirators, and face shields that keep clinicians and patients protected.',
  },
  {
    slug: 'diagnostics',
    name: 'Diagnostics',
    fullName: 'Diagnostic tools',
    description:
      'Thermometers and stethoscopes for confident, repeatable readings at the point of care.',
  },
  {
    slug: 'monitoring',
    name: 'Monitoring',
    fullName: 'Patient monitoring',
    description:
      'Blood pressure monitors and pulse oximeters that track the numbers you act on.',
  },
  {
    slug: 'wound-care',
    name: 'Wound Care',
    fullName: 'Wound care & dressings',
    description:
      'Sterile gauze, bandages, tapes, antiseptics, and cold packs for cleaning, dressing, and protecting.',
  },
  {
    slug: 'injection-supplies',
    name: 'Injection Supplies',
    fullName: 'Injection & sharps supplies',
    description:
      'Syringes, IV catheters, prep pads, and sharps containers for safe preparation and disposal.',
  },
  {
    slug: 'instruments',
    name: 'Instruments',
    fullName: 'Clinical instruments',
    description:
      'Scissors, forceps, scalpels, and penlights built for precise, everyday clinical work.',
  },
  {
    slug: 'emergency',
    name: 'Emergency',
    fullName: 'Emergency & response',
    description:
      'Tourniquets, CPR barriers, compression wraps, and thermal blankets for the moments that matter.',
  },
  {
    slug: 'hygiene',
    name: 'Hygiene',
    fullName: 'Hygiene & infection control',
    description:
      'Sanitizers, antiseptic wipes, bed pads, and medical waste bags for clean, compliant spaces.',
  },
];

export const categoryBySlug = Object.fromEntries(
  categories.map((category) => [category.slug, category])
);

export default categories;
