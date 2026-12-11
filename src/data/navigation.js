/** Primary navigation, shared by the header, drawer, and footer. */
export const primaryNav = [
  { to: '/catalog', label: 'Catalog' },
  { to: '/categories', label: 'Categories' },
  { to: '/kits', label: 'Kits' },
  { to: '/about', label: 'About' },
  { to: '/faq', label: 'FAQ' },
  { to: '/contact', label: 'Contact' },
];

export const footerNav = [
  {
    title: 'Shop',
    links: [
      { to: '/catalog', label: 'All supplies' },
      { to: '/categories', label: 'Categories' },
      { to: '/kits', label: 'Starter kits' },
      { to: '/wishlist', label: 'Wishlist' },
    ],
  },
  {
    title: 'Company',
    links: [
      { to: '/about', label: 'About' },
      { to: '/contact', label: 'Contact' },
      { to: '/faq', label: 'FAQ' },
      { to: '/guide', label: 'Ordering guide' },
    ],
  },
  {
    title: 'Policies',
    links: [
      { to: '/shipping-returns', label: 'Shipping & returns' },
      { to: '/privacy', label: 'Privacy' },
      { to: '/terms', label: 'Terms' },
    ],
  },
];
