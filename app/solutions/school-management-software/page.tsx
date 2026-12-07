import IndustrySolutionTemplate from '@/components/IndustrySolutionTemplate';
import { industrySolutions } from '@/lib/industry-solution-content';
import { createMetadata } from '@/lib/seo-config';

export const metadata = createMetadata('/solutions/school-management-software');

export default function SchoolManagementSoftwarePage() {
  return <IndustrySolutionTemplate content={industrySolutions['school-management-software']} />;
}
