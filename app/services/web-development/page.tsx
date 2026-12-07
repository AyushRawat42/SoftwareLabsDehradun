import ServicePageTemplate from '@/components/ServicePageTemplate';
import { services } from '@/lib/service-content';
import { createMetadata } from '@/lib/seo-config';

export const metadata = createMetadata('/services/web-development');

export default function WebDevelopmentPage() {
  return <ServicePageTemplate service={services['web-development']} />;
}
