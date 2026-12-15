import type { MetadataRoute } from 'next';
import { SITE_URL } from '@/lib/seo-config';

const DISALLOW_PRIVATE_PATHS = ['/api/', '/_next/', '/private/'];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: [
          'Googlebot',
          'Bingbot',
          'OAI-SearchBot',
          'ChatGPT-User',
          'PerplexityBot',
          'Google-Extended',
          'ClaudeBot',
          'Applebot-Extended',
        ],
        allow: '/',
        disallow: DISALLOW_PRIVATE_PATHS,
      },
      {
        userAgent: '*',
        allow: '/',
        disallow: DISALLOW_PRIVATE_PATHS,
      },
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}
