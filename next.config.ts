import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

const securityHeaders = [
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=(), payment=(), usb=()",
  },
];

const config: NextConfig = {
  output: "standalone",
  reactStrictMode: true,
  poweredByHeader: false,
  devIndicators: false,
  redirects: () => Promise.resolve([{ source: "/", destination: "/en", permanent: false }]),
  headers: () => Promise.resolve([{ source: "/(.*)", headers: securityHeaders }]),
};

export default createNextIntlPlugin("./shared/i18n/request.ts")(config);
