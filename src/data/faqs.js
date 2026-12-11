/**
 * Frequently asked questions. Grouped for the FAQ page and reused
 * (a subset) on the home page preview and in FAQPage structured data.
 */
export const faqGroups = [
  {
    id: 'ordering',
    title: 'Ordering',
    items: [
      {
        question: 'Who can order from Medical Supply Catalog?',
        answer:
          'Anyone can order our general supplies, from a solo practitioner stocking an exam room to a household caring for someone at home. A few items, such as sharps containers or IV catheters, may require professional credentials at checkout.',
      },
      {
        question: 'Do I need an account to check out?',
        answer:
          'No. You can order as a guest. An account simply keeps your wishlist, addresses, and order history in one place across devices.',
      },
      {
        question: 'Can I save items for later?',
        answer:
          'Yes. The heart button on any product saves it to your wishlist. Your wishlist is stored in this browser, so it survives page reloads without an account.',
      },
      {
        question: 'Do you offer bulk or wholesale pricing?',
        answer:
          'We do. Tiered pricing starts at 10 units of the same SKU. Contact us with the items and quantities you need and we will send a quote within one business day.',
      },
    ],
  },
  {
    id: 'shipping',
    title: 'Shipping',
    items: [
      {
        question: 'How fast do orders ship?',
        answer:
          'In-stock orders placed before 2pm ET on a business day ship the same day. Ground delivery typically arrives in 2–5 business days, and expedited options are shown at checkout.',
      },
      {
        question: 'Is shipping free?',
        answer:
          'Ground shipping is free on orders over $75 within the contiguous United States. Smaller orders ship at flat-rate ground pricing calculated at checkout.',
      },
      {
        question: 'Do you ship internationally?',
        answer:
          'We currently ship within the United States and its territories. International customers should contact us about freight-forwarding options.',
      },
      {
        question: 'How do I track my order?',
        answer:
          'Every shipment includes a tracking link by email the moment it leaves our warehouse. If a link has not arrived within 24 hours of your confirmation, check your spam folder or contact us.',
      },
    ],
  },
  {
    id: 'returns',
    title: 'Returns & product safety',
    items: [
      {
        question: 'What is your return policy?',
        answer:
          'Unopened, non-sterile items can be returned within 30 days of delivery for a full refund. For safety and hygiene reasons, sterile, single-use, and opened items cannot be returned once the seal is broken.',
      },
      {
        question: 'What do I do if an item arrives damaged?',
        answer:
          'Contact us within 72 hours with your order number and a photo of the damage. We will replace the item or refund it, including return shipping, without requiring you to send it back.',
      },
      {
        question: 'Are your products sterile?',
        answer:
          'Sterility is stated on each product page and printed on the packaging of the items that are. Store supplies in a dry place at room temperature and check the expiry date before clinical use.',
      },
    ],
  },
];

export const allFaqs = faqGroups.flatMap((group) => group.items);

export default faqGroups;
