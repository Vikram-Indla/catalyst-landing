import type { NextConfig } from "next";

const config: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  devIndicators: false,
  async redirects() {
    return [{ source: "/", destination: "/en", permanent: false }];
  },
};

export default config;
