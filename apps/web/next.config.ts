import path from "node:path";
import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

const withNextIntl = createNextIntlPlugin("./src/i18n/request.ts");

const nextConfig: NextConfig = {
  output: "standalone",
  // Trace from the repository root so workspace packages end up in the
  // standalone output.
  outputFileTracingRoot: path.join(import.meta.dirname, "../.."),
  // Workspace packages ship TypeScript source.
  transpilePackages: [
    "@iaeste/api-client",
    "@iaeste/env",
    "@iaeste/ui",
    "@iaeste/validators",
  ],
  poweredByHeader: false,
  reactStrictMode: true,
};

export default withNextIntl(nextConfig);
