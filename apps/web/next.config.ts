import path from "node:path";
import type { NextConfig } from "next";
import type { RemotePattern } from "next/dist/shared/lib/image-config";
import createNextIntlPlugin from "next-intl/plugin";

import { env } from "@iaeste/env/web";

import { legacyRedirects } from "./src/lib/seo/legacy-redirects";

const withNextIntl = createNextIntlPlugin("./src/i18n/request.ts");

/**
 * CMS uploads (`/api/media/file/…` on `CMS_PUBLIC_URL`) go through the image
 * optimiser. The origin is read when the config loads, so it must be set at
 * build time. A CMS on this machine (development) resolves to a loopback
 * address, which Next.js refuses to fetch from unless told otherwise.
 */
function cmsImages(): { patterns: RemotePattern[]; local: boolean } {
  const origin = env.CMS_PUBLIC_URL as string | undefined;
  if (!origin) return { patterns: [], local: false };
  const url = new URL(origin);
  return {
    patterns: [
      {
        protocol: url.protocol === "https:" ? "https" : "http",
        hostname: url.hostname,
        port: url.port,
        pathname: "/api/media/file/**",
      },
    ],
    local: ["localhost", "127.0.0.1", "[::1]"].includes(url.hostname),
  };
}

const media = cmsImages();

const nextConfig: NextConfig = {
  output: "standalone",
  // Trace from the repository root so workspace packages end up in the
  // standalone output.
  outputFileTracingRoot: path.join(import.meta.dirname, "../.."),
  // Files the social-card route reads from disk at runtime.
  outputFileTracingIncludes: {
    "/api/logo": ["./public/brand/spain-*.svg", "./assets/fonts/*.woff"],
    "/og/[...path]": [
      "./public/brand/emblem-white.svg",
      "./assets/fonts/*.woff",
    ],
    "/post/[template]": [
      "./public/brand/emblem-white.svg",
      "./assets/fonts/*.woff",
    ],
    "/cover/[network]": [
      "./public/brand/emblem-white.svg",
      "./public/brand/spain-horizontal-white.svg",
      "./public/brand/committees/*-horizontal-white.svg",
      "./public/images/stock-*.jpg",
      "./assets/fonts/*.woff",
    ],
  },
  // Workspace packages ship TypeScript source.
  transpilePackages: [
    "@iaeste/api-client",
    "@iaeste/content-seed",
    "@iaeste/env",
    "@iaeste/ui",
    "@iaeste/validators",
  ],
  poweredByHeader: false,
  reactStrictMode: true,
  images: {
    formats: ["image/avif", "image/webp"],
    remotePatterns: media.patterns,
    dangerouslyAllowLocalIP: media.local,
  },
  // The CoCon site's own robots file; every other file is the same on any host.
  rewrites: () =>
    Promise.resolve({
      beforeFiles: [
        {
          source: "/robots.txt",
          has: [{ type: "host", value: "cocon\\..+" }],
          destination: "/cocon/robots.txt",
        },
      ],
      afterFiles: [],
      fallback: [],
    }),
  redirects: () => Promise.resolve(legacyRedirects()),
};

export default withNextIntl(nextConfig);
