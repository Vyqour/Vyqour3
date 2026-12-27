import type { NextConfig } from 'next';

/**
 * Browser calls same-origin `/api/v1/*` (no CORS).
 * Next.js rewrites those to the Nest process.
 *
 * Codespaces: set INTERNAL_API_URL=http://127.0.0.1:4000 (default)
 * so the rewrite never depends on the public -4000 tunnel.
 */
const publicApiOrigin = process.env.NEXT_PUBLIC_API_URL
  ? process.env.NEXT_PUBLIC_API_URL.replace(/\/api\/v1\/?$/, '').replace(/\/+$/, '')
  : '';

const internalApiOrigin = (
  process.env.INTERNAL_API_URL ||
  process.env.API_PROXY_TARGET ||
  publicApiOrigin ||
  'http://127.0.0.1:4000'
).replace(/\/+$/, '');

// Basic browser protections for every page. A Content-Security-Policy is not set
// here on purpose: it needs to be tested together with Razorpay checkout and
// Google sign-in first (start with Content-Security-Policy-Report-Only).
const securityHeaders = [
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'X-Frame-Options', value: 'DENY' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
];

const nextConfig: NextConfig = {
  images: {
    dangerouslyAllowSVG: true,
    contentSecurityPolicy: "default-src 'self'; script-src 'none'; sandbox;",
    remotePatterns: [
      { protocol: 'https', hostname: 'placehold.co' },
      { protocol: 'https', hostname: 'res.cloudinary.com' },
      { protocol: 'https', hostname: 'images.unsplash.com' },
      { protocol: 'https', hostname: 'lh3.googleusercontent.com' },
    ],
  },
  async headers() {
    return [{ source: '/:path*', headers: securityHeaders }];
  },
  async rewrites() {
    return [
      {
        source: '/api/v1/:path*',
        destination: `${internalApiOrigin}/api/v1/:path*`,
      },
    ];
  },
};

export default nextConfig;
