/** @type {import('next').NextConfig} */
const nextConfig = {
  // Every page is pre-rendered to full HTML at build time, so Google sees all
  // content without running JavaScript.
  reactStrictMode: true,
  poweredByHeader: false,
  trailingSlash: false,
  images: {
    formats: ['image/avif', 'image/webp'],
  },
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
        ],
      },
    ];
  },
  // Keep old URLs from the current deploymo.com alive. Add every old URL here
  // with a 301 to its new home before launch.
  async redirects() {
    return [
      // { source: '/old-blog-post-slug', destination: '/blog/new-slug', permanent: true },
    ];
  },
};

export default nextConfig;
