import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  trailingSlash: false,
  images: {
    formats: ['image/avif', 'image/webp'],
  },
  async redirects() {
    return [
      {
        source: '/:path*',
        has: [
          {
            type: 'host',
            value: 'thesoftwarelab.in',
          },
        ],
        destination: 'https://www.thesoftwarelab.in/:path*',
        statusCode: 301,
      },
    ];
  },
};

export default nextConfig;
