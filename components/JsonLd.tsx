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
  '@type': ['Organization', 'ProfessionalService'],
  '@id': ORGANIZATION_ID,
  name: ORGANIZATION_NAME,
  alternateName: SITE_NAME,
  url: SITE_URL,
  logo: `${SITE_URL}/software-lab-logo.webp`,
  image: `${SITE_URL}/opengraph-image`,
  email: 'softwarelabdehradun@gmail.com',
  telephone: '+919870871386',
  priceRange: 'Custom project pricing',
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
    { '@type': 'Place', name: 'Global (Remote)' },
  ],
  knowsAbout: [
    'Next.js Web Application Development',
    'Custom ERP & SaaS Portals',
    'Technical SEO',
    'Google Ads & Meta Ads',
    'GA4 & Google Tag Manager Conversion Tracking',
  ],
  sameAs: ['https://github.com/AyushRawat42'],
  contactPoint: [
    {
      '@type': 'ContactPoint',
      telephone: '+919870871386',
      contactType: 'customer support',
      email: 'softwarelabdehradun@gmail.com',
      areaServed: 'IN',
      availableLanguage: ['English', 'Hindi'],
    },
  ],
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'Core Services',
    itemListElement: [
      {
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: 'End-to-End Web & App Development',
          description:
            'High-converting Next.js web applications, progressive web apps (PWA), and custom institutional portals.',
        },
      },
      {
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: 'Custom CRM & ERP Solutions',
          description:
            'Custom CRM development with WhatsApp integration, campus ERP systems, and cloud operational tools.',
        },
      },
      {
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: 'Full-Funnel Digital Marketing',
          description:
            'Technical SEO, Google Ads management, local SEO, and full-funnel conversion rate optimization.',
        },
      },
    ],
  },
};

export const localBusinessStructuredData: JsonLdValue = organizationStructuredData;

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
