export type ComparisonRow = {
  traditional: string;
  softwareLab: string;
};

export type ServiceBullet = {
  title: string;
  description: string;
};

export type HomepageService = {
  id: string;
  label: string;
  title: string;
  hook: string;
  bullets: ServiceBullet[];
  ctaLabel: string;
  href: string;
};

export type HomepageFAQ = {
  question: string;
  answer: string;
};

export const comparisonRows = [
  {
    traditional: 'Hand you PDF audit checklists and wait for your dev team',
    softwareLab: 'Ship technical fixes, schema, and speed upgrades directly in code',
  },
  {
    traditional: 'Chase vanity blog traffic that never converts',
    softwareLab: 'Engineer high-intent service pages wired to verified lead tracking',
  },
  {
    traditional: 'Optimize only for legacy Google keywords',
    softwareLab: 'Structure entities and citations for Google + AI answer engines',
  },
  {
    traditional: 'Take a percentage cut of your monthly ad spend',
    softwareLab: 'Transparent flat retainers; your growth budget stays in your ads',
  },
] satisfies ComparisonRow[];

export const homepageServices = [
  {
    id: 'seo-aeo',
    label: 'Core specialty',
    title: 'Technical SEO & Answer Engine Optimization (AEO)',
    hook: 'Turn your website into the default answer across Google Search, Google Maps, and AI assistants.',
    bullets: [
      {
        title: 'Technical & Crawl Architecture',
        description: 'Fix indexation leaks, canonical conflicts, Core Web Vitals, and broken heading/DOM hierarchies.',
      },
      {
        title: 'AEO & Entity Structuring',
        description: 'Implement rich JSON-LD schemas (Organization, Service, Course, FAQPage) and clean factual structure that LLMs reliably parse and cite.',
      },
      {
        title: 'High-Intent Content & Local Authority',
        description: 'Build bottom-of-funnel landing pages and Google Business Profile signals targeting buyers ready to inquire.',
      },
    ],
    ctaLabel: 'Explore SEO & AEO',
    href: '/services/seo-digital-marketing',
  },
  {
    id: 'paid-ads',
    label: 'Immediate leads',
    title: 'Performance Ads & Conversion Tracking',
    hook: 'Organic search compounds over months. Capture high-intent leads this week while your SEO and AEO rankings build.',
    bullets: [
      {
        title: 'Google & Meta Ads Management',
        description: 'High-intent search campaigns and retargeting built around cost-per-qualified-lead, with zero percentage-of-ad-spend fees.',
      },
      {
        title: 'Bulletproof Attribution',
        description: 'Server-side GA4, Google Tag Manager, Meta CAPI, and WhatsApp/call/form conversion tracking so every rupee is accounted for.',
      },
    ],
    ctaLabel: 'See Paid Ads & Tracking',
    href: '/services/google-ads-management',
  },
  {
    id: 'web-engineering',
    label: 'Infrastructure upgrade',
    title: 'High-Speed Next.js Website Rebuilds',
    hook: 'When slow WordPress themes or cluttered templates hold back your rankings and ad Quality Scores, we rebuild the foundation.',
    bullets: [
      {
        title: 'SEO-First Migrations',
        description: 'Sub-second, server-rendered Next.js builds engineered for 95+ Lighthouse scores without losing existing URL equity.',
      },
      {
        title: 'Conversion-Focused Landing Systems',
        description: 'Clean, mobile-first architecture built specifically to convert organic search and paid ad traffic into calls and forms.',
      },
    ],
    ctaLabel: 'View Web Engineering',
    href: '/services/web-development',
  },
] satisfies HomepageService[];

export type HomepageCaseStudy = {
  name: string;
  domain: string;
  href?: string;
  tags: string[];
  description: string;
};

export const CASE_STUDIES = [
  {
    name: 'Sushila Institute of Medical Sciences',
    domain: 'sims.college',
    href: 'https://sims.college/',
    tags: ['Next.js', 'Technical SEO', 'Google Ads', 'GA4 / GTM'],
    description: 'Custom server-rendered Next.js platform, structured medical course schema, ongoing technical SEO, conversion tracking, and active Google Ads retainer.',
  },
  {
    name: 'Aspire Sports & Defence Academy',
    domain: 'theaspireacademy.in',
    href: 'https://www.theaspireacademy.in/',
    tags: ['Next.js', 'Technical SEO', 'Paid Ad Tracking'],
    description: 'Full Next.js website engineering, crawl-clean architecture, search optimization, and end-to-end admission lead tracking across search and paid channels.',
  },
  {
    name: 'Mahadevi College of Pharmacy',
    domain: 'Education Sector',
    tags: ['Next.js', 'SEO', 'Conversion Attribution'],
    description: 'High-speed Next.js web application built for mobile admissions traffic, paired with technical SEO foundations and campaign conversion tracking.',
  },
] satisfies HomepageCaseStudy[];

export const processSteps = [
  {
    number: '01',
    title: 'Free 15-Minute SEO, AEO & Leak Audit',
    description: 'We inspect your live site, crawl health, AI visibility, and ad tracking setup, then send a short breakdown of exactly where you are losing rankings and leads.',
  },
  {
    number: '02',
    title: 'Plug Tracking Leaks & Launch Quick Wins',
    description: 'We fix broken GA4/GTM attribution, deploy critical technical SEO and schema patches, and optionally launch targeted Google Ads so inquiries start immediately.',
  },
  {
    number: '03',
    title: 'Compound Organic & AI Authority',
    description: 'Monthly technical SEO, AEO content architecture, and performance refinements lower your cost per acquisition month over month.',
  },
] as const;

export const homepageFaqs = [
  {
    question: 'What is Answer Engine Optimization (AEO), and why does it matter alongside SEO?',
    answer: "Answer Engine Optimization structures your website's code, entities, and factual copy so AI systems like ChatGPT, Google AI Overviews, Gemini, and Perplexity can reliably extract and cite your business. Traditional SEO gets you ranked in search results; AEO ensures AI assistants recommend you directly.",
  },
  {
    question: 'How is Software Lab different from a traditional SEO agency?',
    answer: 'Traditional SEO agencies hand off audit spreadsheets and rely on third-party developers to implement fixes. Software Lab is led by full-stack web engineers—we implement technical SEO, JSON-LD schema, Core Web Vitals upgrades, and GA4/GTM conversion tracking directly inside your codebase.',
  },
  {
    question: 'Do I need to rebuild my website in Next.js to work with Software Lab?',
    answer: "No. We run technical SEO, AEO structuring, conversion tracking, and paid ads on existing WordPress, Shopify, and custom sites. We only recommend a Next.js rebuild if your current site's speed, template bloat, or architecture is actively blocking rankings or wasting ad spend.",
  },
  {
    question: 'How do your pricing and retainers work?',
    answer: 'We operate on fixed project fees and transparent flat monthly retainers. Unlike traditional ad agencies, we never charge a percentage-of-ad-spend commission—meaning your entire ad budget goes directly to acquiring customers.',
  },
] satisfies HomepageFAQ[];
