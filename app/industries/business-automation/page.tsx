import IndustrySolutionTemplate from '@/components/IndustrySolutionTemplate';
import { industrySolutions } from '@/lib/industry-solution-content';
import { createMetadata } from '@/lib/seo-config';

export const metadata = createMetadata('/industries/business-automation');

export default function BusinessAutomationIndustryPage() {
  return <IndustrySolutionTemplate content={industrySolutions['business-automation']} />;
}
