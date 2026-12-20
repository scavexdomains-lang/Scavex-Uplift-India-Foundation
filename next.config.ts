import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    formats: ["image/avif", "image/webp"],
    remotePatterns: [],
  },
  async rewrites() {
    return [
      { source: "/index.html", destination: "/" },
      { source: "/about.html", destination: "/about" },
      { source: "/charity-services.html", destination: "/charity-services" },
      { source: "/funds-and-donations.html", destination: "/funds-and-donations" },
      { source: "/join-with-us.html", destination: "/join-with-us" },
      { source: "/gallery.html", destination: "/gallery" },
      { source: "/contact-us.html", destination: "/contact-us" },
      { source: "/policies.html", destination: "/policies" },
    ];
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
        ],
      },
    ];
  },
};

export default nextConfig;
