export type BusinessCategory =
  | 'All'
  | 'Home & Auto'
  | 'Food & Retail'
  | 'Health & Wellness';

export interface BenchmarkMetric {
  value: string;
  label: string;
  detail: string;
}

export interface CaseStudy {
  id: string;
  businessName: string;
  category: Exclude<BusinessCategory, 'All'>;
  location: string;
  turnaround: string;
  imageSrc: string;
  imageAlt: string;
  headlineMetric: string;
  loadTime: string;
  summary: string;
  beforeState: string;
  afterChange: string;
  quote: string;
  quoteAuthor: string;
  quoteRole: string;
  breakdown: {
    metric: string;
    before: string;
    after: string;
  }[];
  mobileFeatures: string[];
}

export interface ServicePackage {
  id: 'essentials' | 'growth' | 'mockup';
  name: string;
  price: string;
  billingNote: string;
  description: string;
  features: string[];
  ctaLabel: string;
  featured?: boolean;
}

export const BENCHMARK_METRICS: BenchmarkMetric[] = [
  {
    value: '< 0.9s',
    label: 'Median Mobile Load',
    detail: 'Tested on standard 4G cellular connections',
  },
  {
    value: '99/100',
    label: 'Google Speed Score',
    detail: 'Clean static markup without script bloat',
  },
  {
    value: '7 Days',
    label: 'Concept to Launch',
    detail: 'Copywriting, mobile build, and domain setup',
  },
  {
    value: '+138%',
    label: 'Avg. Mobile Call Clicks',
    detail: 'Measured 90 days after launch',
  },
];

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: 'true-north-services',
    businessName: 'True North Home Services',
    category: 'Home & Auto',
    location: 'Portland, OR',
    turnaround: 'Launched in 6 Days',
    imageSrc: '/src/assets/images/case_home_service_1796317962043.jpg',
    imageAlt:
      'Technician holding a tablet beside a True North Home Services van in a residential neighborhood',
    headlineMetric: '+142% Qualified Service Calls in 90 Days',
    loadTime: '0.7s Mobile Load',
    summary:
      'Replaced a slow, five-second desktop template with a thumb-first dispatch page featuring one-tap emergency calling and neighborhood coverage.',
    beforeState: 'PDF price sheet and hidden phone number on mobile screens',
    afterChange: 'Sticky click-to-call action and 60-second service area estimator',
    quote:
      'Homeowners used to bounce before our phone number even loaded. Within two months of switching, urgent repair calls more than doubled.',
    quoteAuthor: 'Marcus Bennett',
    quoteRole: 'Owner, True North Home Services',
    breakdown: [
      { metric: 'First Contentful Paint (4G)', before: '4.6s', after: '0.7s' },
      { metric: 'Mobile Lighthouse Performance', before: '44 / 100', after: '99 / 100' },
      { metric: 'Phone Tap Conversion Rate', before: '2.1%', after: '5.1%' },
      { metric: 'Mobile Bounce Rate', before: '68%', after: '29%' },
    ],
    mobileFeatures: [
      '48px tap-to-call dispatch header visible immediately on scroll',
      'Service-area ZIP checker without heavy third-party widgets',
      'Direct Google Business Profile sync for hours and verified reviews',
    ],
  },
  {
    id: 'flour-stone-bakery',
    businessName: 'Flour & Stone Bakery',
    category: 'Food & Retail',
    location: 'Austin, TX',
    turnaround: 'Launched in 5 Days',
    imageSrc: '/src/assets/images/case_artisan_bakery_1796317962000.jpg',
    imageAlt:
      'Warm sunlit interior of Flour & Stone Bakery with sourdough loaves on oak shelves and espresso counter',
    headlineMetric: '+86% Daily Menu & Pre-Order Visits',
    loadTime: '0.6s Mobile Load',
    summary:
      'Eliminated unreadable pinch-to-zoom PDF menus in favor of an instant morning bake schedule, allergy filters, and one-tap map directions.',
    beforeState: '12MB scanned PDF menu that stalled on cellular data',
    afterChange: 'Clean HTML daily bake board with instant allergen filtering',
    quote:
      'Morning commuters check our bake list while walking from the train. Customers finally see what is warm out of the oven without squinting.',
    quoteAuthor: 'Claire Morales',
    quoteRole: 'Co-Founder, Flour & Stone Bakery',
    breakdown: [
      { metric: 'Menu Page Payload', before: '12.4 MB', after: '140 KB' },
      { metric: 'First Contentful Paint (4G)', before: '5.8s', after: '0.6s' },
      { metric: 'Directions Button Clicks / Wk', before: '110', after: '205' },
      { metric: 'Mobile Lighthouse Performance', before: '51 / 100', after: '100 / 100' },
    ],
    mobileFeatures: [
      'Same-day bake schedule editable in under 60 seconds',
      'One-tap Apple Maps and Google Maps storefront routing',
      'Compressed storefront photography under 90 KB per image',
    ],
  },
  {
    id: 'the-grove-clinic',
    businessName: 'The Grove Wellness & Dental',
    category: 'Health & Wellness',
    location: 'Denver, CO',
    turnaround: 'Launched in 7 Days',
    imageSrc: '/src/assets/images/case_local_clinic_1796317961986.jpg',
    imageAlt:
      'Bright pale timber reception desk inside The Grove Wellness & Dental clinic',
    headlineMetric: '+118% Online New-Patient Bookings',
    loadTime: '0.8s Mobile Load',
    summary:
      'Simplified a cluttered 14-page clinic portal into clear insurance FAQs, practitioner bios, and a frictionless mobile appointment request flow.',
    beforeState: 'Confusing desktop portal requiring login before viewing hours',
    afterChange: 'Open-access insurance guide and 3-field mobile booking request',
    quote:
      'New patients told us our old site felt broken on their phones. Now almost half of our hygiene appointments come straight through mobile search.',
    quoteAuthor: 'Dr. Hannah Patel',
    quoteRole: 'Lead Dentist, The Grove Wellness & Dental',
    breakdown: [
      { metric: 'First Contentful Paint (4G)', before: '3.9s', after: '0.8s' },
      { metric: 'Booking Form Completion', before: '19%', after: '42%' },
      { metric: 'New Patient Inquiries / Mo', before: '28', after: '61' },
      { metric: 'Accessibility Contrast Score', before: '74 / 100', after: '100 / 100' },
    ],
    mobileFeatures: [
      'WCAG AA accessible typography and high-contrast booking buttons',
      'Clear accepted-insurance breakdown readable without horizontal scrolling',
      'Zero tracking popups or cookie overlays blocking the first screen',
    ],
  },
  {
    id: 'westside-auto-works',
    businessName: 'Westside Auto Works',
    category: 'Home & Auto',
    location: 'Tacoma, WA',
    turnaround: 'Launched in 6 Days',
    imageSrc: '/src/assets/images/project_auto_shop_1796318191029.jpg',
    imageAlt:
      'Spotless modern independent repair bay at Westside Auto Works with open glass doors',
    headlineMetric: '+94% Mobile Bay Reservations in 60 Days',
    loadTime: '0.7s Mobile Load',
    summary:
      'Built a fast diagnostic estimator and one-tap roadside call header tailored for drivers searching from parking lots and highways.',
    beforeState: 'Slow flash-era site requiring desktop zoom to read hours',
    afterChange: 'Instant vehicle service list with one-tap bay scheduling',
    quote:
      'Drivers rarely sit at a desk when their check engine light comes on. Having a fast phone page changed how local customers find us.',
    quoteAuthor: 'Devon Brooks',
    quoteRole: 'Shop Director, Westside Auto Works',
    breakdown: [
      { metric: 'First Contentful Paint (4G)', before: '4.2s', after: '0.7s' },
      { metric: 'Mobile Lighthouse Performance', before: '49 / 100', after: '99 / 100' },
      { metric: 'Weekly Service Bay Bookings', before: '18', after: '35' },
      { metric: 'Mobile Bounce Rate', before: '64%', after: '31%' },
    ],
    mobileFeatures: [
      'Make/model service selector that fits cleanly on 360px screens',
      'Pinned shop address with instant GPS directions link',
      'Transparent tire, brake, and inspection pricing cards',
    ],
  },
  {
    id: 'modern-oak-barber',
    businessName: 'Modern Oak Barbershop',
    category: 'Food & Retail',
    location: 'Minneapolis, MN',
    turnaround: 'Launched in 4 Days',
    imageSrc: '/src/assets/images/project_barber_studio_1796318192688.jpg',
    imageAlt:
      'Warm pale oak barber stations inside Modern Oak Barbershop with morning sunlight',
    headlineMetric: '+127% Walk-In & Chair Bookings',
    loadTime: '0.5s Mobile Load',
    summary:
      'Replaced a slow social link tree with a dedicated storefront landing page showing live barber availability, cut pricing, and street parking tips.',
    beforeState: 'Instagram bio link leading to a broken booking iframe',
    afterChange: 'Sub-second storefront page with direct chair booking',
    quote:
      'Clients book between meetings in twenty seconds flat. Our no-show rate dropped once the directions and parking notes were clear.',
    quoteAuthor: 'Samir Haddad',
    quoteRole: 'Founder, Modern Oak Barbershop',
    breakdown: [
      { metric: 'First Contentful Paint (4G)', before: '3.4s', after: '0.5s' },
      { metric: 'Booking Tap Completion', before: '27%', after: '61%' },
      { metric: 'Mobile Lighthouse Performance', before: '62 / 100', after: '100 / 100' },
      { metric: 'Directions Clicks / Month', before: '190', after: '430' },
    ],
    mobileFeatures: [
      'Direct barber selection without multi-step account signups',
      'Clear cut & beard pricing table formatted for thumb scrolling',
      'Neighborhood transit and parking instructions right above the fold',
    ],
  },
  {
    id: 'the-foundry-studio',
    businessName: 'The Foundry Strength + Movement',
    category: 'Health & Wellness',
    location: 'Madison, WI',
    turnaround: 'Launched in 6 Days',
    imageSrc: '/src/assets/images/project_fitness_gym_1796318194151.jpg',
    imageAlt:
      'Bright timber training floor and kettlebell rack inside The Foundry Strength studio',
    headlineMetric: '+109% Intro Class Signups in 90 Days',
    loadTime: '0.7s Mobile Load',
    summary:
      'Streamlined class schedules, coach introductions, and first-visit trial passes into a crisp mobile layout with zero popups.',
    beforeState: 'Embedded external schedule table cutting off on phones',
    afterChange: 'Clean daily mobile schedule and 2-step trial class pass',
    quote:
      'People looking for a neighborhood gym check the schedule on their phone at 7 AM. Now they actually finish booking their first session.',
    quoteAuthor: 'Elena Kowalski',
    quoteRole: 'Head Coach, The Foundry Studio',
    breakdown: [
      { metric: 'First Contentful Paint (4G)', before: '4.1s', after: '0.7s' },
      { metric: 'Trial Pass Conversion', before: '3.2%', after: '6.7%' },
      { metric: 'Mobile Lighthouse Performance', before: '53 / 100', after: '99 / 100' },
      { metric: 'Schedule Page Time-to-Action', before: '38s', after: '11s' },
    ],
    mobileFeatures: [
      'Today/Tomorrow mobile class filter without horizontal scrolling',
      'Clear beginner intro pass details and gym address',
      'Fast compressed studio photography with instant text fallback',
    ],
  },
];

export const PROCESS_STEPS = [
  {
    step: '01',
    title: '15-Minute Discovery Call',
    duration: 'Day 1',
    description:
      'We review your services, neighborhood coverage, and what makes customers choose you—no 40-question homework spreadsheets.',
  },
  {
    step: '02',
    title: 'Working Mobile Preview',
    duration: 'Within 48 Hours',
    description:
      'You receive a live test link to open on your own phone. Tap the buttons, test the load speed, and request any wording or photo tweaks.',
  },
  {
    step: '03',
    title: 'Launch & Google Sync',
    duration: 'Day 7',
    description:
      'I connect your domain, configure SSL security, submit local search indexing, and link the live site directly to your Google Business Profile.',
  },
];

export const SERVICE_PACKAGES: ServicePackage[] = [
  {
    id: 'essentials',
    name: 'Local Essentials',
    price: '$750',
    billingNote: 'Flat one-time build · Optional $25/mo hosting & edits',
    description:
      'Everything a neighborhood business needs to look credible, rank locally, and turn phone searches into calls.',
    features: [
      'Custom mobile-first single-page layout',
      'Tap-to-call, hours, and instant map directions',
      'Validated quote or appointment contact form',
      'Google Business Profile alignment & local schema',
      'Sub-second static hosting setup with SSL',
    ],
    ctaLabel: 'Select Local Essentials',
  },
  {
    id: 'growth',
    name: 'Growth & Booking Site',
    price: '$1,450',
    billingNote: 'Flat one-time build · Optional $39/mo hosting & priority edits',
    description:
      'Built for established local teams offering multiple services, locations, or online scheduling workflows.',
    features: [
      'Up to 5 tailored pages (Services, About, Gallery, FAQ, Contact)',
      'Dedicated neighborhood or service-specific landing sections',
      'Integrated calendar booking or menu display',
      'Performance optimization across all pages',
      '30 days of post-launch copy and photo adjustments included',
    ],
    ctaLabel: 'Select Growth & Booking',
    featured: true,
  },
];
