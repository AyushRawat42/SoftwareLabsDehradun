import ServicePageTemplate from '@/components/ServicePageTemplate';
import { services } from '@/lib/service-content';
import { createMetadata } from '@/lib/seo-config';

export const metadata = createMetadata('/services/analytics-conversion-tracking');

export default function AnalyticsConversionTrackingPage() {
  return <ServicePageTemplate service={services['analytics-conversion-tracking']} />;
}
