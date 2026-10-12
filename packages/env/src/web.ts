import { createEnv } from "@t3-oss/env-nextjs";
import { z } from "zod";

import { nodeEnv, secret, skipValidation } from "./shared";

/** Configuration for `apps/web`. */
export const env = createEnv({
  shared: {
    NODE_ENV: nodeEnv,
  },
  server: {
    /** Canonical public origin, e.g. https://iaeste.es. Used as `metadataBase`. */
    WEB_PUBLIC_URL: z.url(),
    /** CMS origin on the internal network, for server-side content fetches. */
    CMS_INTERNAL_URL: z.url(),
    /** Public CMS origin, for media URLs sent to the browser. */
    CMS_PUBLIC_URL: z.url(),
    /** Shared secret the CMS sends to `/api/revalidate`. */
    WEB_REVALIDATE_SECRET: secret,
    /** Shared secret that signs draft-preview links. */
    CMS_PREVIEW_SECRET: secret,
    /**
     * Where content comes from: `cms` (the Payload REST API) or `fixtures`
     * (local sample content, for working without a CMS). When unset: `cms`
     * in production, `fixtures` otherwise (see `apps/web/src/lib/content`).
     */
    CONTENT_SOURCE: z.enum(["cms", "fixtures"]).optional(),
    /**
     * API origin on the internal network. The lead form's server action
     * posts here, forwarding the visitor's address. Through a public proxy
     * every visitor would share one rate limit and one consent IP.
     */
    API_INTERNAL_URL: z.url(),
    /**
     * `true` keeps search engines out: robots.txt disallows everything and
     * every page carries `X-Robots-Tag: noindex`. For provisional or staging
     * deployments that must not compete with the canonical site.
     */
    WEB_NOINDEX: z.stringbool().default(false),
    /**
     * Umami instance origin, e.g. https://analytics.example.com. The site
     * loads `${UMAMI_URL}/script.js`. With `UMAMI_WEBSITE_ID`, turns on
     * analytics; leave either unset to send nothing (development, tests).
     */
    UMAMI_URL: z.url().optional(),
    /** The Umami website every host of the site reports to. */
    UMAMI_WEBSITE_ID: z.uuid().optional(),
  },
  experimental__runtimeEnv: {
    NODE_ENV: process.env.NODE_ENV,
  },
  emptyStringAsUndefined: true,
  skipValidation,
});
