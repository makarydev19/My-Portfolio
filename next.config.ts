import type { NextConfig } from 'next';

// `cacheComponents` stays off: it keeps visited routes mounted inside <Activity>, which would
// duplicate #main and leave GSAP ScrollTriggers alive on hidden pages. Every route is static.
const nextConfig: NextConfig = {
  devIndicators: false,
  poweredByHeader: false,
  images: {
    formats: ['image/avif', 'image/webp'],
    qualities: [70, 80],
  },
};

export default nextConfig;
