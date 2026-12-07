import ServicePageTemplate from '@/components/ServicePageTemplate';
import { services } from '@/lib/service-content';
import { createMetadata } from '@/lib/seo-config';

export const metadata = createMetadata('/services/crm-development');

export default function CrmDevelopmentPage() {
  return <ServicePageTemplate service={services['crm-development']} />;
}
