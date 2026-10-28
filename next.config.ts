import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "standalone",
  /* Application screenshots render at quality 90 to keep fine UI text legible. */
  images: {
    qualities: [75, 90],
  },
  typescript: {
    ignoreBuildErrors: true,
  },
  reactStrictMode: false,
};

export default nextConfig;
