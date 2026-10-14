import path from "node:path";
import type { NextConfig } from "next";
import { withPayload } from "@payloadcms/next/withPayload";

const nextConfig: NextConfig = {
  // No `output: "standalone"`: its file tracer only follows imports it can
  // see statically, and it drops payload/bin.js and large parts of
  // payload/dist that the CLI reaches through dynamic requires — a
  // standalone runtime can't run `payload migrate`. The production image
  // ships the full pruned node_modules instead (see apps/cms/Dockerfile).
  outputFileTracingRoot: path.join(import.meta.dirname, "../.."),
  transpilePackages: [
    "@iaeste/api-client",
    "@iaeste/email",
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
