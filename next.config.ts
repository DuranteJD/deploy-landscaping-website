import type { NextConfig } from "next";

const isDev = process.env.NODE_ENV === "development";

// The reviews widget on the home page is the only third party the site loads.
const reviews = "https://api.blootrue.com";

const csp = [
  "default-src 'self'",
  // 'unsafe-inline' covers the inline scripts Next.js puts in static pages.
  // Nonces would avoid it, but they force every page to render per request.
  `script-src 'self' 'unsafe-inline' ${reviews}${isDev ? " 'unsafe-eval'" : ""}`,
  `style-src 'self' 'unsafe-inline' ${reviews}`,
  `img-src 'self' data: blob: ${reviews}`,
  `font-src 'self' data: ${reviews}`,
  `connect-src 'self' ${reviews}${isDev ? " ws:" : ""}`,
  `frame-src ${reviews}`,
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
].join("; ");

const securityHeaders = [
  { key: "X-Frame-Options", value: "DENY" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=()",
  },
  // Report-Only logs violations in the browser console but blocks nothing.
  // To enforce the policy, rename the key to "Content-Security-Policy".
  { key: "Content-Security-Policy-Report-Only", value: csp },
];

const nextConfig: NextConfig = {
  /* config options here */
  // Dev only: let phones on the local network load the dev scripts. Without
  // this, pages opened at http://192.168.1.x:3000 render but never hydrate.
  allowedDevOrigins: ["192.168.1.*"],
  experimental: {
    agentFeedback: true,
  },
  async headers() {
    return [{ source: "/(.*)", headers: securityHeaders }];
  },
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
