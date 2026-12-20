import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "standalone",
  /* Application screenshots render at quality 90 to keep fine UI text legible. */
  images: {
    qualities: [75, 90],
  },
  /* Baseline security headers (deliberately no CSP — see deployment notes). */
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "DENY" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=()",
          },
          {
            key: "Strict-Transport-Security",
            value: "max-age=63072000; includeSubDomains",
          },
        ],
      },
    ];
  },
  reactStrictMode: false,
};

export default nextConfig;
