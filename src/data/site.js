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
  locale: 'en_US',
  author: {
    name: 'Jawad Iftikhar',
    url: 'https://www.jawadiftikhar.com',
    contact: 'https://www.jawadiftikhar.com#contact',
    projects: 'https://www.jawadiftikhar.com/projects',
    email: 'hello@jawadiftikhar.com',
    whatsapp: '+923076987496',
    whatsappUrl: 'https://wa.me/923076987496',
  },
  email: 'supply@medicalsupplycatalog.com',
  phone: '+1 (800) 555-0142',
  phoneHref: 'tel:+18005550142',
  address: {
    line1: '48 Harbor Street, Suite 210',
    city: 'Boston',
    region: 'MA',
    postalCode: '02110',
    country: 'United States',
  },
  hours: 'Monday–Saturday, 8am–6pm ET',
  founded: 2019,
  repo: 'https://github.com/jawadiftikhar-dev/medical-supply-catalog',
  freeShippingThreshold: 75,
};

export default site;
