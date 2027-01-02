export interface StoreLocation {
  id: 'calicut' | 'nadapuram' | 'perinthalmanna';
  city: string;
  label: string;
  isFlagship?: boolean;
  addressLine1: string;
  addressLine2: string;
  pin?: string;
  phoneDisplay: string;
  phoneHref: string;
  whatsappHref: string;
  mapsHref: string;
  instagramHandle: string;
  instagramUrl: string;
  hours: string;
  highlights: string[];
}

export interface ServiceItem {
  id: string;
  eyebrow: string;
  title: string;
  description: string;
  features: string[];
  accent: 'violet' | 'plum' | 'mint';
  icon: 'smartphone' | 'shield' | 'refresh' | 'headphones' | 'wallet' | 'sparkles';
  featured?: boolean;
}

export const BRAND_LEGAL = {
  legalName: 'DE CALIPHO LLP',
  marketingName: 'Calipho',
  displayMark: 'Calipho.',
  tagline: 'Your Digital Partner.',
  foundedYear: '2017',
  reintroducedYear: '2025',
  website: 'https://www.calipho.in',
  websiteDisplay: 'www.calipho.in',
  instagramHandle: '@calipho_',
  instagramUrl: 'https://www.instagram.com/calipho_',
  instagramAccounts: [
    {
      label: 'Calicut (Main)',
      handle: '@calipho_',
      url: 'https://www.instagram.com/calipho_',
    },
    {
      label: 'Nadapuram',
      handle: '@calipho.nadapuram',
      url: 'https://www.instagram.com/calipho.nadapuram',
    },
    {
      label: 'Perinthalmanna',
      handle: '@calipho.perinthalmanna',
      url: 'https://www.instagram.com/calipho.perinthalmanna',
    },
  ],
  primaryPhoneDisplay: '+91 623 555 66 11',
  primaryPhoneHref: 'tel:+916235556611',
  primaryWhatsappHref:
    'https://wa.me/916235556611?text=Hello%20Calipho%2C%20I%20would%20like%20to%20inquire%20about%20Apple%20devices%20and%20accessories.',
  entityType: 'Limited Liability Partnership (LLP)',
  gstin: '32AAYFD2113M1ZB',
  jurisdiction: 'Kozhikode, Kerala, India',
};

export const TRUST_METRICS = [
  {
    value: '2017',
    label: 'Serving Since',
    detail: 'Reimagined as Calipho in 2025',
  },
  {
    value: '170K+',
    label: 'Community Trust',
    detail: 'Engaged followers across Kerala',
  },
  {
    value: '03',
    label: 'Experience Stores',
    detail: 'Calicut, Nadapuram & Perinthalmanna',
  },
  {
    value: '100%',
    label: 'Quality Verified',
    detail: 'Multi-point certified inspections',
  },
];

export const MARQUEE_ITEMS = [
  'Brand-New Sealed Apple Devices',
  'Certified Pre-Owned Collection',
  'Seamless Upgrade & Exchange',
  'Curated MagSafe & Lifestyle Accessories',
  'Flexible Financing Options',
  '3 Kerala Experience Stores',
  'Trusted Since 2017',
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'sealed-devices',
    eyebrow: 'Flagship Collection',
    title: 'Brand-New Sealed Apple Products',
    description:
      'Experience the latest iPhone lineup, iPads, AirPods, Apple Watch, and Mac ecosystem devices—factory-sealed, warranty-backed, and unboxed with dedicated setup assistance.',
    features: [
      'Factory-sealed official retail inventory',
      'Instant activation & data migration support',
      'Complete manufacturer warranty assurance',
    ],
    accent: 'violet',
    icon: 'smartphone',
    featured: true,
  },
  {
    id: 'certified-preowned',
    eyebrow: 'Signature Standard',
    title: 'Certified Pre-Owned Devices',
    description:
      'A smarter path to flagship ownership. Every curated pre-owned iPhone undergoes rigorous multi-point hardware, battery health, display, and authenticity diagnostics before reaching our display.',
    features: [
      'Multi-point diagnostic & originality check',
      'Verified battery health & pristine grading',
      'Transparent history & Calipho care support',
    ],
    accent: 'mint',
    icon: 'shield',
    featured: true,
  },
  {
    id: 'trade-in',
    eyebrow: 'Upgrade Ecosystem',
    title: 'Seamless Exchange & Trade-In',
    description:
      'Move effortlessly to your next iPhone. Receive fair, transparent market valuations on your existing device with instant adjustment toward your chosen upgrade.',
    features: [
      'On-the-spot precision valuation',
      'Direct value deduction on upgrades',
      'Zero-hassle secure data wiping guidance',
    ],
    accent: 'plum',
    icon: 'refresh',
  },
  {
    id: 'accessories',
    eyebrow: 'Curated Essentials',
    title: 'Premium iPhone Accessories',
    description:
      'Thoughtfully selected MagSafe cases, sapphire-grade screen protection, fast-charging adapters, audio gear, and everyday lifestyle tech tailored to complement Apple design.',
    features: [
      'Precision-fit protective cases & glass',
      'Certified fast chargers & braided cables',
      'Audio, wearables & MagSafe companions',
    ],
    accent: 'violet',
    icon: 'headphones',
  },
  {
    id: 'financing',
    eyebrow: 'Accessible Ownership',
    title: 'Flexible EMI & Financing',
    description:
      'Own your preferred Apple flagship or certified device with structured monthly plans designed for convenience and minimal paperwork right inside our Store.',
    features: [
      'Instant in-store eligibility check',
      'Tailored monthly installment options',
      'Available across flagship & certified lines',
    ],
    accent: 'mint',
    icon: 'wallet',
  },
  {
    id: 'concierge-care',
    eyebrow: 'After-Sales Partnership',
    title: 'Dedicated Apple Care & Support',
    description:
      'From choosing the right storage tier to transferring years of memories and troubleshooting updates, our specialists remain your long-term digital partner.',
    features: [
      'Personalized buying consultation',
      'WhatsApp & in-store post-purchase help',
      'Guided backup & iCloud transfer setup',
    ],
    accent: 'plum',
    icon: 'sparkles',
  },
];

export const EXPERIENCE_PILLARS = [
  {
    step: '01',
    title: 'Curated Authenticity',
    description:
      'Every sealed unit and certified pre-owned device is verified for genuine serial integrity, uncompromised internals, and dependable performance.',
  },
  {
    step: '02',
    title: 'Transparent Valuation',
    description:
      'Clear, upfront pricing across purchases, trade-ins, and upgrades—built on trust earned over a decade across Malabar.',
  },
  {
    step: '03',
    title: 'Store Hospitality',
    description:
      'Step into thoughtfully designed, solar-powered spaces where unhurried consultations replace crowded retail counters.',
  },
  {
    step: '04',
    title: 'Lifecycle Support',
    description:
      'Our relationship begins at unboxing. Whether upgrading next season or needing quick advice, Calipho stays one message away.',
  },
];

export const STORE_LOCATIONS: StoreLocation[] = [
  {
    id: 'calicut',
    city: 'Calicut',
    label: 'Kozhikode Experience Store',
    isFlagship: true,
    addressLine1: 'Falcon 7 Tower, Kottaram Road',
    addressLine2: 'Nadakkavu, Kozhikode, Kerala',
    pin: '673 006',
    phoneDisplay: '+91 623 555 66 11',
    phoneHref: 'tel:+916235556611',
    whatsappHref:
      'https://wa.me/916235556611?text=Hello%20Calipho%20Calicut%2C%20I%20would%20like%20to%20visit%20or%20inquire%20about%20a%20device.',
    mapsHref:
      'https://www.google.com/maps/search/?api=1&query=Falcon+7+Tower+Kottaram+Road+Nadakkavu+Kozhikode+673006',
    instagramHandle: '@calipho_',
    instagramUrl: 'https://www.instagram.com/calipho_',
    hours: 'Open Daily · 10:00 AM – 10:00 PM',
    highlights: ['Flagship Lounge', 'Certified Pre-Owned Vault', 'Full Accessories Wall'],
  },
  {
    id: 'nadapuram',
    city: 'Nadapuram',
    label: 'Nadapuram Experience Store',
    addressLine1: 'A4, City Centre Kasthoorikulam',
    addressLine2: 'Near HP Petrol Bunk, Nadapuram, Kerala',
    pin: '673 504',
    phoneDisplay: '+91 623 555 66 53',
    phoneHref: 'tel:+916235556653',
    whatsappHref:
      'https://wa.me/916235556653?text=Hello%20Calipho%20Nadapuram%2C%20I%20would%20like%20to%20inquire%20about%20a%20device%20or%20accessory.',
    mapsHref:
      'https://www.google.com/maps/search/?api=1&query=City+Centre+Kasthoorikulam+Nadapuram+Kerala+673504',
    instagramHandle: '@calipho.nadapuram',
    instagramUrl: 'https://www.instagram.com/calipho.nadapuram',
    hours: 'Open Daily · 10:00 AM – 10:00 PM',
    highlights: ['Instant Trade-In Desk', 'Apple Ecosystem', 'EMI Assistance'],
  },
  {
    id: 'perinthalmanna',
    city: 'Perinthalmanna',
    label: 'Perinthalmanna Experience Store',
    addressLine1: 'Calipho, Opposite Mend',
    addressLine2: 'Bypass Road, Perinthalmanna, Kerala',
    phoneDisplay: '+91 623 555 66 52',
    phoneHref: 'tel:+916235556652',
    whatsappHref:
      'https://wa.me/916235556652?text=Hello%20Calipho%20Perinthalmanna%2C%20I%20would%20like%20to%20inquire%20about%20a%20device%20or%20accessory.',
    mapsHref:
      'https://www.google.com/maps/search/?api=1&query=Calipho+Bypass+Road+Opposite+Mend+Perinthalmanna+Kerala',
    instagramHandle: '@calipho.perinthalmanna',
    instagramUrl: 'https://www.instagram.com/calipho.perinthalmanna',
    hours: 'Open Daily · 10:00 AM – 10:00 PM',
    highlights: ['Sealed & Certified Range', 'MagSafe Studio', 'Easy Parking'],
  },
];
