import type { MetadataRoute } from 'next';
import { BLOG_POSTS } from '@/lib/blog-posts';
import { CASE_STUDIES } from '@/lib/case-studies';
import { ROUTE_PATHS, SITE_URL } from '@/lib/seo-config';

const SITE_LAST_MODIFIED = new Date('2026-12-15T00:00:00.000Z');

const routePriorities: Record<string, number> = {
  '/': 1.0,
  '/about': 0.75,
  '/dehradun': 0.95,
  '/services': 0.9,
  '/services/web-development': 0.9,
  '/services/custom-software-erp': 0.85,
  '/services/seo-digital-marketing': 0.9,
  '/services/web-analytics-tracking': 0.85,
  '/services/custom-software-development': 0.85,
  '/services/erp-development': 0.85,
  '/services/crm-development': 0.8,
  '/services/saas-development': 0.8,
  '/services/seo-services': 0.95,
  '/services/google-ads-management': 0.85,
  '/services/analytics-conversion-tracking': 0.85,
  '/industries/education-healthcare': 0.9,
  '/industries/education': 0.85,
  '/industries/healthcare': 0.85,
  '/industries/business-automation': 0.8,
  '/solutions/school-management-software': 0.85,
  '/solutions/college-erp-software': 0.85,
  '/work': 0.85,
  '/contact': 0.9,
  '/blog': 0.75,
};

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = ROUTE_PATHS.map((path) => ({
    url: path === '/' ? `${SITE_URL}/` : `${SITE_URL}${path}`,
    lastModified: SITE_LAST_MODIFIED,
    changeFrequency:
      path === '/' || path === '/blog' || path === '/work'
        ? ('weekly' as const)
        : ('monthly' as const),
    priority: routePriorities[path] ?? 0.7,
  }));

  const caseStudies = CASE_STUDIES.map(({ slug }) => ({
    url: `${SITE_URL}/case-studies/${slug}`,
    lastModified: SITE_LAST_MODIFIED,
    changeFrequency: 'monthly' as const,
    priority: 0.75,
  }));

  const articles = BLOG_POSTS.map((post) => ({
    url: `${SITE_URL}/blog/${post.slug}`,
    lastModified: new Date(`${post.updatedAt ?? post.publishedAt}T00:00:00.000Z`),
    changeFrequency: 'monthly' as const,
    priority: 0.7,
  }));

  return [...staticRoutes, ...caseStudies, ...articles];
}
