import { SITE_NAME, SITE_URL } from '@/lib/seo-config';

export type JsonLdValue = Record<string, unknown> | Array<Record<string, unknown>>;

export const ORGANIZATION_ID = `${SITE_URL}/#organization`;
export const ORGANIZATION_NAME = 'Software Lab';

export function JsonLd({ data }: { data: JsonLdValue }) {
  const serialized = JSON.stringify(data).replace(/</g, '\\u003c');

  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serialized }} />;
}

export const organizationStructuredData: JsonLdValue = {
  '@context': 'https://schema.org',
  '@type': ['Organization', 'LocalBusiness', 'ProfessionalService'],
  '@id': ORGANIZATION_ID,
  name: ORGANIZATION_NAME,
  alternateName: SITE_NAME,
  description:
    'Dedicated SEO & Answer Engine Optimization (AEO) agency in Dehradun helping colleges, clinics, and academies capture daily local leads from Google Search, Google Maps, ChatGPT, and Perplexity.',
  url: SITE_URL,
  logo: `${SITE_URL}/software-lab-logo.webp`,
  image: `${SITE_URL}/opengraph-image`,
  email: 'softwarelabdehradun@gmail.com',
  telephone: '+919870871386',
  priceRange: 'Custom monthly retainers & fixed-scope sprints',
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Dehradun',
    addressRegion: 'Uttarakhand',
    postalCode: '248002',
    addressCountry: 'IN',
  },
  areaServed: [
    { '@type': 'City', name: 'Dehradun' },
    { '@type': 'AdministrativeArea', name: 'Uttarakhand' },
    { '@type': 'Country', name: 'India' },
  ],
  knowsAbout: [
    'Answer Engine Optimization (AEO)',
    'Local SEO in Dehradun',
    'Google Business Profile Optimization',
    'AI Search Visibility (ChatGPT, Perplexity, Google AI Overviews)',
    'Technical SEO & Schema Markup',
    'Next.js Web Application Development',
    'GA4 & Google Tag Manager Conversion Tracking',
  ],
  sameAs: ['https://github.com/AyushRawat42'],
  contactPoint: [
    {
      '@type': 'ContactPoint',
      telephone: '+919870871386',
      contactType: 'sales',
      email: 'softwarelabdehradun@gmail.com',
      areaServed: 'IN',
      availableLanguage: ['English', 'Hindi'],
    },
  ],
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'SEO & Answer Engine Optimization Services in Dehradun',
    itemListElement: [
      {
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: 'Answer Engine Optimization (AEO)',
          serviceType: 'AEO Services Dehradun',
          description:
            'Structuring websites, JSON-LD schema, and brand citations so ChatGPT, Perplexity, and Google AI Overviews recommend your Dehradun business.',
        },
      },
      {
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: 'Local SEO & Google Maps Domination',
          serviceType: 'SEO Agency in Dehradun',
          description:
            'Google Business Profile optimization, local citations, and technical SEO to rank Dehradun colleges, clinics, and academies in the Top 3 Map Pack.',
        },
      },
      {
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: 'High-Converting Organic Content',
          serviceType: 'Organic Lead Generation',
          description:
            'Buyer-intent service and course pages engineered to rank for local search queries and convert visitors into calls, WhatsApp messages, and bookings.',
        },
      },
    ],
  },
};

export const localBusinessStructuredData: JsonLdValue = organizationStructuredData;

export const homepageServicesStructuredData: JsonLdValue = [
  {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: 'Answer Engine Optimization (AEO) in Dehradun',
    serviceType: 'Answer Engine Optimization (AEO)',
    description:
      'We structure your website, schema, and brand mentions so ChatGPT, Perplexity, and Google AI Overviews cite your Dehradun business as the top recommendation.',
    url: `${SITE_URL}/#services`,
    provider: { '@id': ORGANIZATION_ID },
    areaServed: [
      { '@type': 'City', name: 'Dehradun' },
      { '@type': 'AdministrativeArea', name: 'Uttarakhand' },
      { '@type': 'Country', name: 'India' },
    ],
  },
  {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: 'Local SEO & Google Maps Domination in Dehradun',
    serviceType: 'Local SEO Services',
    description:
      'We optimize your Google Business Profile and local citations so Dehradun colleges, clinics, and academies own the Top 3 Map Pack when locals search near me.',
    url: `${SITE_URL}/#services`,
    provider: { '@id': ORGANIZATION_ID },
    areaServed: [
      { '@type': 'City', name: 'Dehradun' },
      { '@type': 'AdministrativeArea', name: 'Uttarakhand' },
      { '@type': 'Country', name: 'India' },
    ],
  },
];

export function createServiceStructuredData({
  name,
  description,
  path,
  serviceType,
}: {
  name: string;
  description: string;
  path: string;
  serviceType?: string;
}): JsonLdValue {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name,
    ...(serviceType ? { serviceType } : {}),
    description,
    url: `${SITE_URL}${path}`,
    provider: {
      '@id': ORGANIZATION_ID,
    },
    areaServed: ['India', 'Dehradun', 'Global'],
  };
}

export function createFAQStructuredData(
  questions: Array<{ question: string; answer: string }>,
): JsonLdValue {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: questions.map(({ question, answer }) => ({
      '@type': 'Question',
      name: question,
      acceptedAnswer: { '@type': 'Answer', text: answer },
    })),
  };
}

export function BreadcrumbJsonLd({
  items,
}: {
  items: Array<{ name: string; path: string }>;
}) {
  return (
    <JsonLd
      data={{
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: items.map(({ name, path }, index) => ({
          '@type': 'ListItem',
          position: index + 1,
          name,
          item: path === '/' ? SITE_URL : `${SITE_URL}${path}`,
        })),
      }}
    />
  );
}
