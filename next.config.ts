import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  images: {
    formats: ['image/avif', 'image/webp'],
  },
  async redirects() {
    return [
      {
        source: '/services/custom-software-erp',
        destination: '/services/custom-software-development',
        statusCode: 301,
      },
      {
        source: '/services/seo-digital-marketing',
        destination: '/services/seo-services',
        statusCode: 301,
      },
      {
        source: '/services/web-analytics-tracking',
        destination: '/services/analytics-conversion-tracking',
        statusCode: 301,
      },
      {
        source: '/industries/education-healthcare',
        destination: '/industries/education',
        statusCode: 301,
      },
    ];
  },
};

export default nextConfig;
