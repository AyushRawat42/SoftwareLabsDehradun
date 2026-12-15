import { JsonLd } from '@/components/JsonLd';
import { homepageFaqs, homepageServices } from '@/data/homepage';

const siteUrl = 'https://www.thesoftwarelab.in';
const organizationId = `${siteUrl}/#organization`;

const homepageSchema = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': ['Organization', 'ProfessionalService'],
      '@id': organizationId,
      name: 'Software Lab',
      url: siteUrl,
      telephone: '+91-9870871386',
      email: 'softwarelabdehradun@gmail.com',
      areaServed: 'India',
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'Dehradun',
        addressRegion: 'Uttarakhand',
        addressCountry: 'IN',
      },
    },
    {
      '@type': 'WebSite',
      '@id': `${siteUrl}/#website`,
      url: siteUrl,
      name: 'Software Lab',
      publisher: { '@id': organizationId },
      inLanguage: 'en-IN',
    },
    ...homepageServices.map((service) => ({
      '@type': 'Service',
      '@id': `${siteUrl}/#${service.id}`,
      name: service.title,
      description: service.hook,
      url: `${siteUrl}${service.href}`,
      provider: { '@id': organizationId },
      areaServed: 'India',
    })),
    {
      '@type': 'FAQPage',
      '@id': `${siteUrl}/#faq`,
      mainEntity: homepageFaqs.map(({ question, answer }) => ({
        '@type': 'Question',
        name: question,
        acceptedAnswer: { '@type': 'Answer', text: answer },
      })),
    },
  ],
};

export default function JsonLdSchema() {
  return <JsonLd data={homepageSchema} />;
}
