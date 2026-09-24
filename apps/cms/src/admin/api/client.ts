import type { ApiClient } from "@iaeste/api-client";
import { createApiClient } from "@iaeste/api-client";

export interface AdminApiOptions {
  /** API origin on the internal network (`API_INTERNAL_URL`). */
  baseUrl: string;
  /** Service token for `/v1/admin/*` (`API_ADMIN_TOKEN`). */
  token: string;
  /** Replaces the global `fetch`. Tests pass a fake. */
  fetch?: typeof fetch;
}

/**
 * The API client the admin views use. It carries the service token, so it
 * must only ever be created on the server: in a server component, a server
 * action or a route handler.
 */
export function createAdminApi({
  baseUrl,
  token,
  fetch: customFetch,
}: AdminApiOptions): ApiClient {
  return createApiClient(baseUrl, {
    headers: { Authorization: `Bearer ${token}` },
    ...(customFetch ? { fetch: customFetch } : {}),
    init: { cache: "no-store" },
  });
}

export type { ApiClient };
