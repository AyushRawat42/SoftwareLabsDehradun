import type { Metadata } from 'next';

export const SITE_URL = 'https://www.thesoftwarelab.in';
export const SITE_NAME = 'Software Lab';
export const DEFAULT_OG_IMAGE = `${SITE_URL}/opengraph-image`;

type PageSEO = {
  title: string;
  description: string;
  keywords: string[];
  absoluteTitle?: boolean;
};

export const PAGE_SEO = {
  '/': {
    title: 'Software Lab | Technical SEO, AEO & Next.js Agency',
    description:
      'Engineering-led Technical SEO, AEO, Next.js web development, and GA4 conversion tracking by Software Lab to turn search traffic into qualified leads.',
    keywords: [
      'Software Lab',
      'Technical SEO Agency',
      'Answer Engine Optimization',
      'AEO Services',
      'Next.js Web Development',
      'GA4 Conversion Tracking',
    ],
    absoluteTitle: true,
  },
  '/services': {
    title: 'SEO, AEO, Next.js & ERP Capabilities | Software Lab',
    description:
      'Explore Software Lab capabilities: Answer Engine Optimization (AEO), Local SEO, Next.js web development, custom ERP/CRM/SaaS, Google Ads & GA4 tracking.',
    keywords: [
      'SEO and AEO services Dehradun',
      'Next.js web development agency India',
      'custom ERP and CRM development',
      'Google Ads and GA4 conversion tracking',
    ],
    absoluteTitle: true,
  },
  '/services/web-development': {
    title: 'Next.js Web Development & Migrations | Software Lab',
    description:
      'Custom Next.js & React websites engineered for sub-second mobile speed, technical SEO, WordPress migrations, and higher B2B and institutional lead flow.',
    keywords: [
      'Next.js web development agency India',
      'custom web application development',
      'Next.js website developer India',
      'WordPress to Next.js migration',
    ],
    absoluteTitle: true,
  },
  '/services/custom-software-development': {
    title: 'Custom Software Development in India | Software Lab',
    description:
      'Build custom software, operational portals, and workflow automation around your exact processes with Software Lab, serving organizations across India.',
    keywords: [
      'custom software development India',
      'custom business software',
      'workflow automation software',
      'operational portals',
    ],
    absoluteTitle: true,
  },
  '/services/erp-development': {
    title: 'Custom ERP Software Development India | Software Lab',
    description:
      'Build modular custom ERP software for colleges, schools, and businesses—unifying admissions, fees, attendance, and reporting with Next.js & PostgreSQL.',
    keywords: ['ERP development India', 'custom ERP software', 'school ERP development', 'college ERP systems'],
    absoluteTitle: true,
  },
  '/services/crm-development': {
    title: 'Custom CRM Software Development India | Software Lab',
    description:
      'Organize leads, customer records, WhatsApp workflows, and sales pipelines with custom CRM software engineered around your team by Software Lab.',
    keywords: ['CRM development India', 'custom CRM software', 'lead management system', 'sales pipeline software'],
    absoluteTitle: true,
  },
  '/services/saas-development': {
    title: 'Multi-Tenant SaaS Development India | Software Lab',
    description:
      'Design and build scalable multi-tenant SaaS products with clean TypeScript architecture, tenant isolation, and clearly scoped MVP releases in India.',
    keywords: ['SaaS development India', 'multi-tenant SaaS', 'SaaS product development', 'subscription software'],
    absoluteTitle: true,
  },
  '/services/seo-services': {
    title: 'SEO & AI Search (AEO) Services India | Software Lab',
    description:
      'Capture high-intent organic leads with Answer Engine Optimization (AEO), technical SEO, schema markup, and Google Maps visibility from Software Lab.',
    keywords: ['SEO services India', 'AEO services Dehradun', 'technical SEO services', 'local SEO'],
    absoluteTitle: true,
  },
  '/services/google-ads-management': {
    title: 'Google Ads Management Flat Retainers | Software Lab',
    description:
      'Flat monthly Google Search & Performance Max retainers with zero percentage-of-spend markup, aligned landing pages, and verified lead attribution.',
    keywords: ['Google Ads management India', 'Google Search campaigns', 'Performance Max management', 'lead tracking'],
    absoluteTitle: true,
  },
  '/services/analytics-conversion-tracking': {
    title: 'GA4 & GTM Conversion Tracking Setup | Software Lab',
    description:
      'Implement and validate GA4 key events, Google Tag Manager dataLayers, and Meta Pixel deduplication so every form, call, and WhatsApp lead counts.',
    keywords: ['GA4 setup India', 'Google Tag Manager', 'conversion tracking', 'Meta Pixel implementation'],
    absoluteTitle: true,
  },
  '/services/custom-software-erp': {
    title: 'Custom Software, SaaS & ERP Portals | Software Lab',
    description:
      'Custom cloud software, college and school ERP portals, Hotel PMS, and WhatsApp-integrated CRMs engineered by Software Lab for institutional leaders.',
    keywords: [
      'custom software development India',
      'college and school ERP software',
      'institutional ERP portals India',
      'multi-tenant SaaS development',
      'custom CRM & Hotel PMS India',
    ],
    absoluteTitle: true,
  },
  '/services/seo-digital-marketing': {
    title: 'Technical SEO & Google Ads Retainers | Software Lab',
    description:
      'Flat monthly SEO and Google/Meta Ads retainers focused on qualified inquiries—technical SEO sprints, local rankings, and transparent attribution.',
    keywords: [
      'technical SEO agency India',
      'SEO and Google Ads retainer',
      'local SEO services Dehradun',
      'B2B lead generation agency',
    ],
    absoluteTitle: true,
  },
  '/services/web-analytics-tracking': {
    title: 'GA4, GTM & Meta CAPI Tracking Setup | Software Lab',
    description:
      'Stop wasting ad spend on blind data. Server-side Meta CAPI, GA4 key events, and Google Tag Manager tracking for forms, calls, and WhatsApp clicks.',
    keywords: [
      'conversion tracking setup services',
      'GA4 and GTM setup India',
      'Meta Conversions API setup',
      'GA4 for B2B lead generation',
    ],
    absoluteTitle: true,
  },
  '/industries/education-healthcare': {
    title: 'Admissions Portals & Healthcare SEO | Software Lab',
    description:
      'High-converting Next.js websites, GA4/GTM call and WhatsApp tracking, and institutional ERP portals for college directors, principals & clinics.',
    keywords: [
      'college website development agency India',
      'institutional ERP software for colleges',
      'hospital website and patient inquiry funnel',
      'admissions conversion tracking GA4 GTM',
      'education & healthcare web portals India',
    ],
    absoluteTitle: true,
  },
  '/industries/education': {
    title: 'Education Software & School Portals | Software Lab',
    description:
      'Education websites, school parent-student portals, and college ERP planning tailored for schools, colleges, universities, and coaching academies.',
    keywords: ['education software development', 'school management software', 'college ERP', 'student management systems'],
    absoluteTitle: true,
  },
  '/industries/healthcare': {
    title: 'Healthcare Digital & Clinic Solutions | Software Lab',
    description:
      'Fast healthcare websites, patient enquiry journeys, and scoped operational portals engineered for clinics, hospitals, and medical institutes in India.',
    keywords: ['healthcare software development India', 'healthcare website development', 'patient enquiry portal', 'healthcare digital solutions'],
    absoluteTitle: true,
  },
  '/industries/business-automation': {
    title: 'Business Workflow Automation Software | Software Lab',
    description:
      'Replace disconnected spreadsheets with custom workflow automation, role-based operational portals, and clear reporting for growing businesses.',
    keywords: ['business automation software', 'workflow automation', 'custom operational software', 'business process software'],
    absoluteTitle: true,
  },
  '/solutions/school-management-software': {
    title: 'School Management Software & Portal | Software Lab',
    description:
      'Mobile-first school management software and parent-student portals for attendance, circulars, homework, and fee workflows tailored to your school.',
    keywords: ['school management software India', 'school ERP software', 'parent student portal', 'student management system'],
    absoluteTitle: true,
  },
  '/solutions/college-erp-software': {
    title: 'College ERP Software & Campus Portal | Software Lab',
    description:
      'Modular college ERP software for academic administration, NEP 2020 credits, NAAC reporting, and student lifecycle workflows across campuses.',
    keywords: ['college ERP software', 'university ERP India', 'college management system', 'academic administration software'],
    absoluteTitle: true,
  },
  '/work': {
    title: 'Deployed Web, SEO & ERP Case Studies | Software Lab',
    description:
      'Explore production Next.js websites, technical SEO, GA4/GTM tracking, and ERP builds for SIMS College, Mahadevi Pharmacy & Aspire Academy.',
    keywords: [
      'Next.js web development portfolio India',
      'Sushila Institute of Medical Sciences website',
      'Mahadevi College of Pharmacy website',
      'Aspire Academy admissions portal',
      'higher education ERP & Hotel PMS case studies',
    ],
    absoluteTitle: true,
  },
  '/about': {
    title: 'About Software Lab | SEO, AEO & Engineering Studio',
    description:
      'Meet Software Lab—an engineering-led Technical SEO, AEO, Next.js web development, and GA4 conversion tracking studio serving institutions & businesses.',
    keywords: [
      'Software Lab',
      'Technical SEO and AEO agency India',
      'founder-led software agency India',
      'GA4 GTM Meta CAPI agency India',
    ],
    absoluteTitle: true,
  },
  '/contact': {
    title: 'Free 3-Min AI Visibility & SEO Audit | Software Lab',
    description:
      'Request your free 3-minute AI Visibility & Local SEO video audit—or scope a Next.js website, Google Ads retainer, or custom ERP with Software Lab.',
    keywords: [
      'free AI visibility and SEO audit India',
      'GA4 GTM conversion tracking audit',
      'SEO agency Dehradun contact',
      'custom ERP consultation India',
      'Software Lab contact',
    ],
    absoluteTitle: true,
  },
  '/blog': {
    title: 'SEO, AEO, Next.js & GA4 Guides | Software Lab Blog',
    description:
      'Actionable guides on Answer Engine Optimization, technical SEO, Next.js speed optimization, and GA4/GTM conversion tracking for local and B2B leads.',
    keywords: [
      'Next.js performance optimization blog',
      'technical SEO guides India',
      'GA4 GTM conversion tracking B2B',
      'education & healthcare lead generation',
    ],
    absoluteTitle: true,
  },
  '/dehradun': {
    title: 'Dehradun Local SEO, Web & Ads Agency | Software Lab',
    description:
      'Dehradun-based SEO, AEO, Next.js web engineering & Google Ads partner helping local colleges, clinics, and academies win daily search inquiries.',
    keywords: [
      'SEO agency in dehradun',
      'AEO services dehradun',
      'web developer in dehradun',
      'digital marketing agency in dehradun',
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
  'college-erp-software-development-company-guide',
  'wordpress-to-nextjs-migration-services-guide',
  'conversion-tracking-services-india-guide',
  'school-management-software-development-guide',
  'google-ads-management-company-guide',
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
  const normalizedPath = path === '/' ? '/' : path.replace(/\/+$/, '');
  const fullUrl = normalizedPath === '/' ? `${SITE_URL}/` : `${SITE_URL}${normalizedPath}`;
  const title: Metadata['title'] = page.absoluteTitle ? { absolute: page.title } : page.title;

  return {
    metadataBase: new URL(SITE_URL),
    title,
    description: page.description,
    keywords: [...page.keywords],
    alternates: { canonical: fullUrl },
    openGraph: {
      type: 'website',
      locale: 'en_IN',
      url: fullUrl,
      siteName: SITE_NAME,
      title: page.title,
      description: page.description,
      images: [
        {
          url: DEFAULT_OG_IMAGE,
          width: 1200,
          height: 630,
          alt: `${SITE_NAME} — Technical SEO, AEO & Next.js Engineering`,
        },
      ],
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
  const normalizedPath = path === '/' ? '/' : path.replace(/\/+$/, '');
  const fullUrl = `${SITE_URL}${normalizedPath}`;
  const resolvedTitle: Metadata['title'] = metaTitle ? { absolute: metaTitle } : title;
  const socialTitle = metaTitle ?? `${title} | ${SITE_NAME}`;

  return {
    metadataBase: new URL(SITE_URL),
    title: resolvedTitle,
    description,
    keywords,
    alternates: { canonical: fullUrl },
    openGraph: {
      type: 'article',
      locale: 'en_IN',
      url: fullUrl,
      siteName: SITE_NAME,
      title: socialTitle,
      description,
      images: [
        {
          url: DEFAULT_OG_IMAGE,
          width: 1200,
          height: 630,
          alt: `${SITE_NAME} — SEO & AI Search Insights`,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: socialTitle,
      description,
      images: [DEFAULT_OG_IMAGE],
    },
  };
}
