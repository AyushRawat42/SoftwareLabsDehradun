import ServicePageTemplate from '@/components/ServicePageTemplate';
import { services } from '@/lib/service-content';
import { createMetadata } from '@/lib/seo-config';

export const metadata = createMetadata('/services/seo-services');

export default function SeoServicesPage() {
  return <ServicePageTemplate service={services['seo-services']} />;
}
