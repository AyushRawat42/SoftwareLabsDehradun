import ServicePageTemplate from '@/components/ServicePageTemplate';
import { services } from '@/lib/service-content';
import { createMetadata } from '@/lib/seo-config';

export const metadata = createMetadata('/services/google-ads-management');

export default function GoogleAdsManagementPage() {
  return <ServicePageTemplate service={services['google-ads-management']} />;
}
