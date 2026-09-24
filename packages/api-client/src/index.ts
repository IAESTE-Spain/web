import type { ClientRequestOptions } from "hono/client";
import { hc } from "hono/client";

import type { AppType } from "@iaeste/api";

/**
 * Typed client for `apps/api`. Request and response types come straight from
 * the Hono routes, so there is nothing to regenerate when the API changes.
 *
 * @example
 *   const api = createApiClient(env.NEXT_PUBLIC_API_URL);
 *   const res = await api.v1.leads.$post({ json: lead });
 */
export function createApiClient(
  baseUrl: string,
  options?: ClientRequestOptions,
) {
  return hc<AppType>(baseUrl, options);
}

export type ApiClient = ReturnType<typeof createApiClient>;
export type { AppType };
