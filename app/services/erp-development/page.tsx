import ServicePageTemplate from '@/components/ServicePageTemplate';
import { services } from '@/lib/service-content';
import { createMetadata } from '@/lib/seo-config';

export const metadata = createMetadata('/services/erp-development');

export default function ErpDevelopmentPage() {
  return <ServicePageTemplate service={services['erp-development']} />;
}
