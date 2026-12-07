import ServicePageTemplate from '@/components/ServicePageTemplate';
import { services } from '@/lib/service-content';
import { createMetadata } from '@/lib/seo-config';

export const metadata = createMetadata('/services/custom-software-development');

export default function CustomSoftwareDevelopmentPage() {
  return <ServicePageTemplate service={services['custom-software-development']} />;
}
