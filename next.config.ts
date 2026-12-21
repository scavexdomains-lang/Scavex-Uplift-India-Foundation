import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  compress: true,
  images: {
    formats: ["image/avif", "image/webp"],
    remotePatterns: [],
  },
  async rewrites() {
    return {
      beforeFiles: [
        { source: "/", destination: "/index.html" },
        { source: "/about", destination: "/about.html" },
        { source: "/about/", destination: "/about.html" },
        { source: "/charity-services", destination: "/charity-services.html" },
        { source: "/charity-services/", destination: "/charity-services.html" },
        { source: "/funds-and-donations", destination: "/funds-and-donations.html" },
        { source: "/funds-and-donations/", destination: "/funds-and-donations.html" },
        { source: "/csr-and-fcra", destination: "/csr-and-fcra.html" },
        { source: "/csr-and-fcra/", destination: "/csr-and-fcra.html" },
        { source: "/join-with-us", destination: "/join-with-us.html" },
        { source: "/join-with-us/", destination: "/join-with-us.html" },
        { source: "/gallery", destination: "/gallery.html" },
        { source: "/gallery/", destination: "/gallery.html" },
        { source: "/contact-us", destination: "/contact-us.html" },
        { source: "/contact-us/", destination: "/contact-us.html" },
        { source: "/policies", destination: "/policies.html" },
        { source: "/policies/", destination: "/policies.html" },
        { source: "/admin", destination: "/admin.html" },
        { source: "/admin/", destination: "/admin.html" },
      ],
      afterFiles: [],
      fallback: [],
    };
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "DENY" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
          { key: "X-DNS-Prefetch-Control", value: "on" },
          { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
        ],
      },
      {
        source: "/images/(.*)",
        headers: [
          { key: "Cache-Control", value: "public, max-age=31536000, immutable" },
        ],
      },
      {
        source: "/css/(.*)",
        headers: [
          { key: "Cache-Control", value: "public, max-age=31536000, immutable" },
        ],
      },
      {
        source: "/js/(.*)",
        headers: [
          { key: "Cache-Control", value: "public, max-age=31536000, immutable" },
        ],
      },
      {
        source: "/(sitemap.*\\.xml|llms.*\\.txt|site\\.webmanifest)",
        headers: [
          { key: "Cache-Control", value: "public, max-age=3600, stale-while-revalidate=86400" },
        ],
      },
      {
        source: "/admin(.*)",
        headers: [
          { key: "X-Robots-Tag", value: "noindex, nofollow, noarchive" },
        ],
      },
      {
        source: "/api/(.*)",
        headers: [
          { key: "X-Robots-Tag", value: "noindex, nofollow" },
          { key: "Cache-Control", value: "no-store, max-age=0" },
        ],
      },
    ];
  },
};

export default nextConfig;
