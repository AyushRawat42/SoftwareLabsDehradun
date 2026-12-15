import type { MetadataRoute } from 'next';
import { CASE_STUDY_SLUGS } from '@/lib/case-studies';
import { BLOG_SLUGS, ROUTE_PATHS, SITE_URL } from '@/lib/seo-config';

const routePriorities: Record<string, number> = {
  '/': 1,
  '/about': 0.7,
  '/dehradun': 0.9,
  '/services': 0.9,
  '/services/web-development': 0.9,
  '/services/custom-software-erp': 0.9,
  '/services/seo-digital-marketing': 0.9,
  '/services/web-analytics-tracking': 0.85,
  '/services/custom-software-development': 0.9,
  '/services/erp-development': 0.9,
  '/services/crm-development': 0.85,
  '/services/saas-development': 0.85,
  '/services/seo-services': 0.9,
  '/services/google-ads-management': 0.85,
  '/services/analytics-conversion-tracking': 0.85,
  '/industries/education-healthcare': 0.9,
  '/industries/education': 0.9,
  '/industries/healthcare': 0.85,
  '/industries/business-automation': 0.8,
  '/solutions/school-management-software': 0.9,
  '/solutions/college-erp-software': 0.9,
  '/work': 0.8,
  '/contact': 0.9,
  '/blog': 0.7,
};

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = ROUTE_PATHS.map((path) => ({
    url: path === '/' ? SITE_URL : `${SITE_URL}${path}`,
    changeFrequency: path === '/blog' || path === '/work' ? 'weekly' as const : 'monthly' as const,
    priority: routePriorities[path] ?? 0.7,
  }));
  const caseStudies = CASE_STUDY_SLUGS.map((slug) => ({
    url: `${SITE_URL}/case-studies/${slug}`,
    changeFrequency: 'monthly' as const,
    priority: 0.75,
  }));
  const articles = BLOG_SLUGS.map((slug) => ({
    url: `${SITE_URL}/blog/${slug}`,
    changeFrequency: 'monthly' as const,
    priority: 0.65,
  }));

  return [...staticRoutes, ...caseStudies, ...articles];
}
