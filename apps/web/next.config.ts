import path from "node:path";
import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

import { legacyRedirects } from "./src/lib/seo/legacy-redirects";

const withNextIntl = createNextIntlPlugin("./src/i18n/request.ts");

const nextConfig: NextConfig = {
  output: "standalone",
  // Trace from the repository root so workspace packages end up in the
  // standalone output.
  outputFileTracingRoot: path.join(import.meta.dirname, "../.."),
  // Files the social-card route reads from disk at runtime.
  outputFileTracingIncludes: {
    "/og/[...path]": [
      "./public/brand/emblem-white.svg",
      "./assets/fonts/*.woff",
    ],
  },
  // Workspace packages ship TypeScript source.
  transpilePackages: [
    "@iaeste/api-client",
    "@iaeste/env",
    "@iaeste/ui",
    "@iaeste/validators",
  ],
  poweredByHeader: false,
  reactStrictMode: true,
  images: {
    formats: ["image/avif", "image/webp"],
  },
  redirects: () => Promise.resolve(legacyRedirects()),
};

export default withNextIntl(nextConfig);
