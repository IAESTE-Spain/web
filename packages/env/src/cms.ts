import { createEnv } from "@t3-oss/env-nextjs";
import { z } from "zod";

import { nodeEnv, secret, sender, skipValidation } from "./shared";

/**
 * Configuration for `apps/cms`. Server-only: the Payload admin has no
 * `NEXT_PUBLIC_` variables.
 */
export const env = createEnv({
  shared: {
    NODE_ENV: nodeEnv,
  },
  server: {
    /** The CMS's own database (`iaeste_cms`). Never the API database. */
    CMS_DATABASE_URL: z.url(),
    /** Payload's signing secret for cookies and tokens. */
    CMS_PAYLOAD_SECRET: secret,
    /** Public origin of the CMS, e.g. https://cms.iaeste.es. */
    CMS_PUBLIC_URL: z.url(),
    /** Directory for uploaded media. A persistent volume in production. */
    CMS_MEDIA_DIR: z.string().min(1).default(".data/media"),
    /** Shared secret for signed draft-preview links on the public site. */
    CMS_PREVIEW_SECRET: secret,
    /** Sender for account emails (invitations, password resets). */
    CMS_EMAIL_FROM: sender.optional(),
    /** Public site origin, for preview links. */
    WEB_PUBLIC_URL: z.url(),
    /** Public site origin on the internal network, for revalidation calls. */
    WEB_INTERNAL_URL: z.url(),
    /** Shared secret for the public site's revalidation endpoint. */
    WEB_REVALIDATE_SECRET: secret,
    /** API origin on the internal network, for the admin views. */
    API_INTERNAL_URL: z.url(),
    /** Bearer token for the API's `/v1/admin/*` endpoints. */
    API_ADMIN_TOKEN: secret,
    /** Resend API key. Without it, Payload logs emails instead of sending. */
    RESEND_API_KEY: z.string().min(1).optional(),
    /** First administrator created by `pnpm seed` in development. */
    CMS_SEED_ADMIN_EMAIL: z.email().optional(),
    /** Password for the seeded administrator. Development only. */
    CMS_SEED_ADMIN_PASSWORD: z.string().min(12).optional(),
    /**
     * A throwaway database for the access integration tests, which skip
     * without it. Every run drops and recreates its tables, so never point it
     * at real data.
     */
    CMS_TEST_DATABASE_URL: z.url().optional(),
  },
  experimental__runtimeEnv: {
    NODE_ENV: process.env.NODE_ENV,
  },
  emptyStringAsUndefined: true,
  skipValidation,
});
