import { createEnv } from "@t3-oss/env-core";
import { z } from "zod";

import { nodeEnv, originList, secret, sender, skipValidation } from "./shared";

/** Configuration for `apps/api`. */
export const env = createEnv({
  server: {
    NODE_ENV: nodeEnv,
    API_PORT: z.coerce.number().int().positive().default(3002),
    /** Public origin of the API, used to build confirmation and unsubscribe links. */
    API_PUBLIC_URL: z.url(),
    /** The API's own database (`iaeste_app`). Never the CMS database. */
    DATABASE_URL: z.url(),
    /** Origins allowed to call the API from a browser. */
    CORS_ALLOWED_ORIGINS: originList,
    /** Bearer token for `/v1/admin/*`. Only the CMS server holds it. */
    API_ADMIN_TOKEN: secret,
    /** Public site origin, for links in emails. */
    WEB_PUBLIC_URL: z.url(),
    /** Resend API key. Without it, emails are logged instead of sent. */
    RESEND_API_KEY: z.string().min(1).optional(),
    /** Sender for opt-in, notification and broadcast emails. */
    EMAIL_FROM: sender,
    /**
     * Inbox notified about leads whose university has no committee, or whose
     * committee has no email.
     */
    LEADS_NOTIFY_TO: z.email(),
    /** The CMS on the internal network, read for each committee's universities and email. */
    CMS_INTERNAL_URL: z.url(),
  },
  runtimeEnv: process.env,
  emptyStringAsUndefined: true,
  skipValidation,
});
