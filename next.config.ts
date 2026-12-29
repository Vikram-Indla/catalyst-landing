import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

const config: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  devIndicators: false,
  redirects: () => Promise.resolve([{ source: "/", destination: "/en", permanent: false }]),
};

export default createNextIntlPlugin("./shared/i18n/request.ts")(config);
