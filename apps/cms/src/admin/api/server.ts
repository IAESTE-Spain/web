import { env } from "@iaeste/env/cms";

import type { ApiClient } from "./client";
import { createAdminApi } from "./client";

let client: ApiClient | undefined;

/**
 * The admin API client bound to this server's configuration. Only server
 * code may import this module: `@iaeste/env/cms` throws if a server variable
 * is read in the browser, and the token must never get there.
 */
export function getAdminApi(): ApiClient {
  client ??= createAdminApi({
    baseUrl: env.API_INTERNAL_URL,
    token: env.API_ADMIN_TOKEN,
  });
  return client;
}
