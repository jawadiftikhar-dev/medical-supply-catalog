/**
 * Single source of truth for brand and contact details.
 * The canonical origin is used for absolute URLs in SEO metadata.
 */
export const site = {
  name: 'Medical Supply Catalog',
  shortName: 'MSC',
  monogram: 'MSC',
  tagline: 'Clinical supplies, cataloged with care.',
  description:
    'A curated catalog of exam-room essentials, diagnostics, wound care, injection supplies, instruments, emergency gear, and hygiene products for clinics, practitioners, and home care.',
  url: 'https://jawadiftikhar-dev.github.io/medical-supply-catalog/',
  locale: 'en_PK',
  author: {
    name: 'Jawad Iftikhar',
    url: 'https://www.jawadiftikhar.com',
    contact: 'https://www.jawadiftikhar.com#contact',
    projects: 'https://www.jawadiftikhar.com/projects',
    email: 'hello@jawadiftikhar.com',
    whatsapp: '+923076987496',
    whatsappUrl: 'https://wa.me/923076987496',
  },
  email: 'hello@jawadiftikhar.com',
  phone: '+92 307 6987496',
  phoneHref: 'tel:+923076987496',
  address: {
    line1: 'Supply desk',
    city: 'Lahore',
    region: 'Punjab',
    postalCode: '54000',
    country: 'Pakistan',
  },
  hours: 'Monday–Saturday, 9am–6pm PKT',
  founded: 2019,
  repo: 'https://github.com/jawadiftikhar-dev/medical-supply-catalog',
  freeShippingThreshold: 20000,
};

export default site;
