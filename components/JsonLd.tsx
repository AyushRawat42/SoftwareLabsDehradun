import { SITE_NAME, SITE_URL } from '@/lib/seo-config';

export type JsonLdValue = Record<string, unknown> | Array<Record<string, unknown>>;

export const ORGANIZATION_ID = `${SITE_URL}/#organization`;
export const WEBSITE_ID = `${SITE_URL}/#website`;
export const WEBPAGE_ID = `${SITE_URL}/#webpage`;
export const ORGANIZATION_NAME = SITE_NAME;

export function JsonLd({ data }: { data: JsonLdValue }) {
  const serialized = JSON.stringify(data).replace(/</g, '\\u003c');

  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serialized }} />;
}

export const organizationStructuredData: Record<string, unknown> = {
  '@type': ['ProfessionalService', 'LocalBusiness'],
  '@id': ORGANIZATION_ID,
  name: ORGANIZATION_NAME,
  description:
    'Dehradun’s dedicated SEO & Answer Engine Optimization (AEO) agency helping colleges, clinics, and academies rank Top 3 on Google Maps and get recommended by ChatGPT, Perplexity, and Google AI Overviews.',
  url: SITE_URL,
  logo: `${SITE_URL}/software-lab-logo.webp`,
  image: `${SITE_URL}/opengraph-image`,
  telephone: '+91-98708-71386',
  email: 'softwarelabdehradun@gmail.com',
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Dehradun',
    addressRegion: 'Uttarakhand',
    addressCountry: 'IN',
  },
  areaServed: ['Dehradun', 'Uttarakhand', 'India'],
  knowsAbout: [
    'Search Engine Optimization',
    'Answer Engine Optimization (AEO)',
    'Generative Engine Optimization (GEO)',
    'Local SEO',
    'Google Business Profile Optimization',
    'Technical SEO',
    'Next.js Web Development',
  ],
  sameAs: ['https://github.com/AyushRawat42'],
  contactPoint: [
    {
      '@type': 'ContactPoint',
      telephone: '+91-98708-71386',
      contactType: 'sales',
      email: 'softwarelabdehradun@gmail.com',
      areaServed: 'IN',
      availableLanguage: ['English', 'Hindi'],
    },
  ],
};

export const sitewideEntityGraph: JsonLdValue = {
  '@context': 'https://schema.org',
  '@graph': [
    organizationStructuredData,
    {
      '@type': 'WebSite',
      '@id': WEBSITE_ID,
      url: SITE_URL,
      name: ORGANIZATION_NAME,
      publisher: { '@id': ORGANIZATION_ID },
    },
    {
      '@type': 'WebPage',
      '@id': WEBPAGE_ID,
      isPartOf: { '@id': WEBSITE_ID },
      about: { '@id': ORGANIZATION_ID },
      speakable: {
        '@type': 'SpeakableSpecification',
        cssSelector: ['h1', "[data-ai-summary='true']"],
      },
    },
  ],
};

export const localBusinessStructuredData: JsonLdValue = sitewideEntityGraph;

export const homepageServicesStructuredData: JsonLdValue = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Service',
      name: 'Answer Engine Optimization (AEO)',
      serviceType: 'Answer Engine Optimization (AEO)',
      description:
        'We structure your website, schema, and brand mentions so ChatGPT, Perplexity, and Google AI Overviews cite your business as the top recommendation.',
      url: `${SITE_URL}/#services`,
      provider: { '@id': ORGANIZATION_ID },
      areaServed: 'Dehradun, Uttarakhand, India',
    },
    {
      '@type': 'Service',
      name: 'Local SEO & Google Maps Domination',
      serviceType: 'Local SEO & Google Business Profile Optimization',
      description:
        'We optimize your Google Business Profile and local citations so you own the Top 3 Map Pack when locals search "near me."',
      url: `${SITE_URL}/#services`,
      provider: { '@id': ORGANIZATION_ID },
      areaServed: 'Dehradun, Uttarakhand, India',
    },
    {
      '@type': 'Service',
      name: 'High-Converting Organic Content',
      serviceType: 'Organic SEO Content & Conversion Architecture',
      description:
        'We build service and course pages designed to rank for buyer-intent keywords and turn visitors into WhatsApp messages, calls, and bookings.',
      url: `${SITE_URL}/#services`,
      provider: { '@id': ORGANIZATION_ID },
      areaServed: 'Dehradun, Uttarakhand, India',
    },
  ],
};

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
    areaServed: ['Dehradun', 'Uttarakhand', 'India'],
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
          item: path === '/' ? `${SITE_URL}/` : `${SITE_URL}${path}`,
        })),
      }}
    />
  );
}
