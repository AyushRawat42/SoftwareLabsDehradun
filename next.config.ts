import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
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
        statusCode: 308,
      },
    ];
  },
};

export default nextConfig;
