/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    return [
      { source: '/diseno', destination: '/design', permanent: true },
      { source: '/ux-ui', destination: '/design', permanent: true },
      { source: '/developer', destination: '/software-developer', permanent: true },
      { source: '/about/blog', destination: '/blog', permanent: true },
      { source: '/about/blog/:slug', destination: '/blog/:slug', permanent: true },
    ];
  },
  images: {
    domains: ['images.unsplash.com', 'via.placeholder.com'],
    formats: ['image/avif', 'image/webp'],
    minimumCacheTTL: 60 * 60 * 24 * 30,
  },
};

export default nextConfig;
