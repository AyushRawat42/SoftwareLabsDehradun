import IndustrySolutionTemplate from '@/components/IndustrySolutionTemplate';
import { industrySolutions } from '@/lib/industry-solution-content';
import { createMetadata } from '@/lib/seo-config';

export const metadata = createMetadata('/solutions/college-erp-software');

export default function CollegeErpSoftwarePage() {
  return <IndustrySolutionTemplate content={industrySolutions['college-erp-software']} />;
}
