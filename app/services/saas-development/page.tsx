import ServicePageTemplate from '@/components/ServicePageTemplate';
import { services } from '@/lib/service-content';
import { createMetadata } from '@/lib/seo-config';

export const metadata = createMetadata('/services/saas-development');

export default function SaasDevelopmentPage() {
  return <ServicePageTemplate service={services['saas-development']} />;
}
