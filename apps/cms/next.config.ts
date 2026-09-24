import path from "node:path";
import type { NextConfig } from "next";
import { withPayload } from "@payloadcms/next/withPayload";

const nextConfig: NextConfig = {
  output: "standalone",
  outputFileTracingRoot: path.join(import.meta.dirname, "../.."),
  transpilePackages: [
    "@iaeste/api-client",
    "@iaeste/env",
    "@iaeste/validators",
  ],
  poweredByHeader: false,
  images: {
    localPatterns: [{ pathname: "/api/media/file/**" }],
  },
  redirects() {
    return Promise.resolve([
      { source: "/", destination: "/admin", permanent: false },
    ]);
  },
};

export default withPayload(nextConfig, { devBundleServerPackages: false });
