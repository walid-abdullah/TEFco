import { SITE_URL } from './site';

export const KEYWORDS = [
  'video editing agency USA',
  'video editing agency Europe',
  'video editing agency London',
  'video editing agency New York',
  'short-form video editing agency',
  'reels editing service for creators',
  'podcast video editing retainer',
  'UGC paid ads video production',
  'YouTube long-form video editors',
  'SaaS motion graphics and product demo videos',
  'video production retainer North America',
  'video editing agency UK and EU',
  'high retention social video agency',
  'content repurposing agency USA'
];

export const GLOBAL_META = {
  siteTitle: 'The Editly Foundry Co. | Global Video Production & Editing Agency (US • Europe • Global)',
  siteDescription:
    'The Editly Foundry Co. is a premier global video editing agency serving high-growth brands and top creators across the United States, Europe, North America, and worldwide. 48-hour turnarounds, dedicated editor pods, and conversion-engineered video post-production.',
  ogImage: '/Logo/editly-social-share-v2.png'
};

export const PRIORITY_PAGES = [
  { path: '/', priority: 'P1' },
  { path: '/services', priority: 'P1' },
  { path: '/pricing', priority: 'P1' },
  { path: '/book-a-call', priority: 'P1' },
  { path: '/work', priority: 'P1' },
  { path: '/contact', priority: 'P2' }
];

export const CANONICAL_OVERRIDES = [];

export const ORGANIZATION = {
  name: 'The Editly Foundry Co.',
  url: SITE_URL,
  logo: `${SITE_URL}/Logo/the-editly-foundry-co-horizontal-color-on-white.svg`,
  phone: '+8801886755888',
  email: 'theeditlyfoundry@gmail.com',
  areaServed: ['North America', 'United Kingdom', 'Europe', 'South America'],
  address: {
    street: '47 Macdonough St',
    locality: 'Brooklyn',
    region: 'NY',
    postalCode: '11216',
    country: 'United States'
  },
  founder: {
    name: 'Walid Abdullah',
    url: 'https://www.walidabdullah.me/',
    jobTitle: 'Founder',
    sameAs: ['https://www.walidabdullah.me/', 'https://www.linkedin.com/in/walid-abdullah/', 'https://github.com/walid-abdullah']
  },
  sameAs: [
    'https://www.linkedin.com/company/theeditly-foundry/',
    'https://www.youtube.com/@TheEditlyFoundryCo',
    'https://www.instagram.com/theeditly_foundry/',
    'https://www.facebook.com/editly.foundry/'
  ]
};

