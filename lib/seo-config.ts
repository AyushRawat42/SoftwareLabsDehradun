import type { Metadata } from 'next';

export const SITE_URL = 'https://www.thesoftwarelab.in';
export const SITE_NAME = 'The Software Lab';
export const DEFAULT_OG_IMAGE = `${SITE_URL}/opengraph-image`;

type PageSEO = {
  title: string;
  description: string;
  keywords: string[];
  absoluteTitle?: boolean;
};

export const PAGE_SEO = {
  '/': {
    title: 'Software Lab | SEO Agency in Dehradun & AEO Services',
    description:
      'Software Lab is an SEO agency in Dehradun offering AEO services Dehradun colleges, clinics, and academies rely on to capture daily leads from Google, Maps, ChatGPT, and Perplexity.',
    keywords: [
      'SEO Agency in Dehradun',
      'AEO Services Dehradun',
      'Answer Engine Optimization Dehradun',
      'Local SEO Dehradun',
      'Google Maps SEO Dehradun',
      'The Software Lab',
    ],
    absoluteTitle: true,
  },
  '/services': {
    title: 'All Capabilities: SEO, AEO, Next.js Web Dev, ERP & Ads | Software Lab',
    description:
      'Explore all Software Lab capabilities: Answer Engine Optimization (AEO), Local SEO, Next.js web development, custom ERP/CRM/SaaS engineering, Google Ads, and GA4 tracking.',
    keywords: [
      'SEO and AEO services Dehradun',
      'Next.js web development agency India',
      'custom ERP and CRM development',
      'Google Ads and GA4 conversion tracking',
    ],
    absoluteTitle: true,
  },
  '/services/web-development': {
    title: 'Next.js Web Development & Fast Lead-Gen Websites | Software Lab',
    description:
      'Custom Next.js and React websites built for sub-second mobile speed, technical SEO, and higher lead conversions. Based in Dehradun, serving India & global clients.',
    keywords: [
      'Next.js web development agency India',
      'custom web application development',
      'fast website developer in Dehradun',
      'WordPress to Next.js migration',
    ],
    absoluteTitle: true,
  },
  '/services/custom-software-development': {
    title: 'Custom Software Development Company in India',
    description:
      'Build custom software and operational portals around your workflows, users and requirements with The Software Lab.',
    keywords: ['custom software development India', 'custom business software', 'workflow automation software', 'operational portals'],
  },
  '/services/erp-development': {
    title: 'ERP Development Company in India',
    description:
      'Plan custom ERP modules for schools, colleges and businesses, with workflows and delivery scope matched to organizational needs.',
    keywords: ['ERP development India', 'custom ERP software', 'school ERP development', 'college ERP systems'],
  },
  '/services/crm-development': {
    title: 'CRM Development Company in India',
    description:
      'Organize leads, customer records, sales stages and follow-up with CRM workflows designed around your team.',
    keywords: ['CRM development India', 'custom CRM software', 'lead management system', 'sales pipeline software'],
  },
  '/services/saas-development': {
    title: 'SaaS Development Company in India',
    description:
      'Plan and build subscription web products with tenant-aware access, product workflows and a clearly scoped first release.',
    keywords: ['SaaS development India', 'multi-tenant SaaS', 'SaaS product development', 'subscription software'],
  },
  '/services/seo-services': {
    title: 'SEO Services Company in India',
    description:
      'Improve technical accessibility, content relevance and search measurement with practical SEO services from The Software Lab.',
    keywords: ['SEO services India', 'technical SEO services', 'local SEO', 'search optimization'],
  },
  '/services/google-ads-management': {
    title: 'Google Ads Management Company in India',
    description:
      'Manage search and Performance Max campaigns with aligned landing pages, validated lead tracking and clear reporting.',
    keywords: ['Google Ads management India', 'Google Search campaigns', 'Performance Max management', 'lead tracking'],
  },
  '/services/analytics-conversion-tracking': {
    title: 'Analytics & Conversion Tracking Services in India',
    description:
      'Implement and validate GA4, Google Tag Manager and Pixel events to measure meaningful website and campaign conversions.',
    keywords: ['GA4 setup India', 'Google Tag Manager', 'conversion tracking', 'Meta Pixel implementation'],
  },
  '/services/custom-software-erp': {
    title: 'Custom Software, SaaS & Institutional ERP Development in India',
    description:
      'Custom cloud software, college and school ERP portals, Hotel PMS, and WhatsApp-integrated CRMs engineered in Dehradun for institutional & B2B decision-makers.',
    keywords: [
      'custom software development India',
      'college and school ERP software',
      'institutional ERP portals Dehradun',
      'multi-tenant SaaS development',
      'custom CRM & Hotel PMS India',
    ],
  },
  '/services/seo-digital-marketing': {
    title: 'Technical SEO & Google Ads Retainers for Lead Growth | Software Lab',
    description:
      'Flat monthly SEO and Google/Meta Ads retainers focused on qualified inquiries—not vanity clicks. Technical SEO, local rankings, and search sprints by Software Lab.',
    keywords: [
      'technical SEO agency India',
      'SEO and Google Ads retainer',
      'local SEO services Dehradun',
      'B2B lead generation agency',
    ],
    absoluteTitle: true,
  },
  '/services/web-analytics-tracking': {
    title: 'GA4, GTM & Meta CAPI Conversion Tracking Setup | Software Lab',
    description:
      'Stop wasting ad spend on blind data. Server-side Meta Conversions API, GA4, and Google Tag Manager lead tracking for forms, calls, and WhatsApp clicks.',
    keywords: [
      'conversion tracking setup services',
      'GA4 and GTM setup India',
      'Meta Conversions API setup',
      'GA4 for B2B lead generation',
    ],
    absoluteTitle: true,
  },
  '/industries/education-healthcare': {
    title: 'Next.js Admissions Portals, Tracking & ERP for Education & Healthcare',
    description:
      'High-converting Next.js websites, GA4/GTM call and WhatsApp conversion tracking, and custom institutional ERP portals for college directors, principals & hospital leaders.',
    keywords: [
      'college website development agency India',
      'institutional ERP software for colleges',
      'hospital website and patient inquiry funnel',
      'admissions conversion tracking GA4 GTM',
      'education & healthcare web portals India',
    ],
  },
  '/industries/education': {
    title: 'Education Software Development for Schools and Colleges',
    description:
      'Education websites, school portals, student workflows and college ERP planning for schools, colleges, universities and coaching institutions.',
    keywords: ['education software development', 'school management software', 'college ERP', 'student management systems'],
  },
  '/industries/healthcare': {
    title: 'Healthcare Software and Digital Solutions in India',
    description:
      'Plan healthcare websites, enquiry journeys and operational portals with requirements and information handling scoped to your organization.',
    keywords: ['healthcare software development India', 'healthcare website development', 'patient enquiry portal', 'healthcare digital solutions'],
  },
  '/industries/business-automation': {
    title: 'Business Automation Software for Growing Organizations',
    description:
      'Map repetitive business processes and plan software workflows for task visibility, approvals and operational reporting.',
    keywords: ['business automation software', 'workflow automation', 'custom operational software', 'business process software'],
  },
  '/solutions/school-management-software': {
    title: 'School Management Software for Schools in India',
    description:
      'Plan school operations, student workflows and parent-student portal experiences around your school’s requirements.',
    keywords: ['school management software India', 'school ERP software', 'parent student portal', 'student management system'],
  },
  '/solutions/college-erp-software': {
    title: 'College ERP Software for Colleges and Universities',
    description:
      'Scope college ERP modules for academic administration, student lifecycle and institutional reporting workflows.',
    keywords: ['college ERP software', 'university ERP India', 'college management system', 'academic administration software'],
  },
  '/work': {
    title: 'Next.js Web, Technical SEO & Campus ERP Case Studies',
    description:
      'Explore deployed Next.js websites, technical SEO, GA4/GTM tracking, and ERP builds for SIMS College, Mahadevi College of Pharmacy, Aspire Academy & more.',
    keywords: [
      'Next.js web development portfolio India',
      'Sushila Institute of Medical Sciences website',
      'Mahadevi College of Pharmacy website',
      'Aspire Academy admissions portal',
      'higher education ERP & Hotel PMS case studies',
    ],
  },
  '/about': {
    title: 'Founder-Led Next.js Engineering & Performance Marketing Studio',
    description:
      'Founder-led Next.js, TypeScript, GA4/GTM, and Meta CAPI studio in Dehradun building deployed institutional portals, custom ERPs, and B2B growth systems.',
    keywords: [
      'Next.js engineering studio Dehradun',
      'founder-led software agency India',
      'GA4 GTM Meta CAPI agency Uttarakhand',
      'The Software Lab Dehradun',
    ],
  },
  '/contact': {
    title: 'Free 15-Min Website Speed, SEO & Conversion Tracking Audit',
    description:
      'Book a free 15-minute website speed, technical SEO, or GA4/GTM conversion tracking audit—or scope a Next.js web app or custom ERP in Dehradun & India.',
    keywords: [
      'free website speed and SEO audit India',
      'GA4 GTM conversion tracking audit',
      'Next.js development proposal Dehradun',
      'custom ERP consultation India',
      'The Software Lab contact',
    ],
  },
  '/blog': {
    title: 'Next.js Performance, Technical SEO & GA4 Tracking Guides',
    description:
      'Actionable guides on Next.js speed optimization, technical SEO, and GA4/GTM conversion tracking for B2B lead generation and institutional growth.',
    keywords: [
      'Next.js performance optimization blog',
      'technical SEO guides India',
      'GA4 GTM conversion tracking B2B',
      'education & healthcare lead generation',
    ],
  },
  '/dehradun': {
    title: 'Next.js Web Development, SEO & Ads Agency in Dehradun | Software Lab',
    description:
      'Dehradun-based web engineering and digital growth partner building fast Next.js websites, technical SEO, Google/Meta Ads, and GA4 tracking for local institutions & businesses.',
    keywords: [
      'software development in dehradun',
      'web developer in dehradun',
      'digital marketing and SEO agency in dehradun',
      'website design company dehradun',
      'Next.js agency Dehradun',
    ],
    absoluteTitle: true,
  },
} as const satisfies Record<string, PageSEO>;

export const BLOG_SLUGS = [
  'whatsapp-call-form-conversion-tracking-ga4-gtm',
  'wordpress-to-nextjs-migration-for-lead-generation',
  'nextjs-vs-wordpress-institutional-corporate-websites',
  'double-inquiries-education-healthcare-google-ads-seo',
  'ga4-gtm-conversion-tracking-for-b2b-lead-generation',
] as const;

export const ROUTE_PATHS = [
  '/',
  '/about',
  '/dehradun',
  '/services',
  '/services/web-development',
  '/services/custom-software-erp',
  '/services/seo-digital-marketing',
  '/services/web-analytics-tracking',
  '/services/custom-software-development',
  '/services/erp-development',
  '/services/crm-development',
  '/services/saas-development',
  '/services/seo-services',
  '/services/google-ads-management',
  '/services/analytics-conversion-tracking',
  '/industries/education-healthcare',
  '/industries/education',
  '/industries/healthcare',
  '/industries/business-automation',
  '/solutions/school-management-software',
  '/solutions/college-erp-software',
  '/work',
  '/blog',
  '/contact',
] as const;

export function createMetadata(path: keyof typeof PAGE_SEO): Metadata {
  const page: PageSEO = PAGE_SEO[path];
  const canonical = path === '/' ? SITE_URL : `${SITE_URL}${path}`;
  const title: Metadata['title'] = page.absoluteTitle ? { absolute: page.title } : page.title;

  return {
    metadataBase: new URL(SITE_URL),
    title,
    description: page.description,
    keywords: [...page.keywords],
    alternates: { canonical },
    openGraph: {
      type: 'website',
      locale: 'en_IN',
      url: canonical,
      siteName: SITE_NAME,
      title: page.title,
      description: page.description,
      images: [{ url: DEFAULT_OG_IMAGE, alt: `${SITE_NAME} — software and digital growth` }],
    },
    twitter: {
      card: 'summary_large_image',
      title: page.title,
      description: page.description,
      images: [DEFAULT_OG_IMAGE],
    },
  };
}

export function createArticleMetadata({
  title,
  metaTitle,
  description,
  path,
  keywords = [],
}: {
  title: string;
  metaTitle?: string;
  description: string;
  path: string;
  keywords?: string[];
}): Metadata {
  const canonical = `${SITE_URL}${path}`;
  const resolvedTitle: Metadata['title'] = metaTitle ? { absolute: metaTitle } : title;
  const socialTitle = metaTitle ?? title;

  return {
    metadataBase: new URL(SITE_URL),
    title: resolvedTitle,
    description,
    keywords,
    alternates: { canonical },
    openGraph: {
      type: 'article',
      locale: 'en_IN',
      url: canonical,
      siteName: SITE_NAME,
      title: socialTitle,
      description,
      images: [{ url: DEFAULT_OG_IMAGE, alt: `${SITE_NAME} insights` }],
    },
    twitter: {
      card: 'summary_large_image',
      title: socialTitle,
      description,
      images: [DEFAULT_OG_IMAGE],
    },
  };
}
