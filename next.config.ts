import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "cdn.sanity.io",
      },
    ],
  },
  // styled-components is required by the embedded Sanity Studio
  compiler: {
    styledComponents: true,
  },
};

export default nextConfig;
