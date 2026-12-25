export const SITE_CONFIG = {
  brandName: 'Marigold Palms',
  tagline: 'A postcard-slow coastal resort',
  region: 'Benaulim Shore, South Goa',
  // Set VITE_WEB3FORMS_KEY in .env to enable live Web3Forms delivery.
  web3formsKey: import.meta.env.VITE_WEB3FORMS_KEY || '',
  web3formsEndpoint: 'https://api.web3forms.com/submit',
  contacts: {
    phoneDisplay: '+91 832 278 4410',
    phoneHref: 'tel:+918322784410',
    whatsappNumber: '918322784410',
    whatsappBookingText:
      'Hello Marigold Palms, I would love to ask about a stay request.',
    whatsappGeneralText:
      'Hello Marigold Palms, I have a question about the resort.',
    email: 'hello@marigoldpalms.demo',
    emailHref: 'mailto:hello@marigoldpalms.demo',
    addressLine1: '14 Coconut Grove Lane, Benaulim',
    addressLine2: 'South Goa 403716, India',
    hours: 'Desk open daily, 8:00 AM to 9:00 PM IST',
    checkIn: '2:00 PM',
    checkOut: '11:00 AM',
  },
  social: [
    { label: 'Instagram', href: 'https://instagram.com' },
    { label: 'Journal', href: '/experiences' },
    { label: 'Write to us', href: '/contact' },
  ],
  demoDisclaimer:
    'Sample showcase website. Prices shown are illustrative ₹ estimates per night.',
} as const;

export const NAV_LINKS = [
  { label: 'Stays', to: '/stays' },
  { label: 'Experiences', to: '/experiences' },
  { label: 'About', to: '/about' },
  { label: 'Contact', to: '/contact' },
] as const;
