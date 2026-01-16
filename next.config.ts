import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  reactStrictMode: true, // optional but recommended
  devIndicators: {
    buildActivity: false, // ✅ disables the lower-left Next.js bubble
  },
};

export default nextConfig;
