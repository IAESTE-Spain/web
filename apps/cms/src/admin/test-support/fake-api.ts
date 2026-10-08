import type { ApiClient } from "../api/client";
import { createAdminApi } from "../api/client";

export const TOKEN = "test-admin-token-0123456789abcdef0123456789";

export interface Call {
  method: string;
  url: URL;
  headers: Headers;
  body: unknown;
}

type Responder = (call: Call) => Response | Promise<Response>;

/**
 * An admin API client whose requests go to `respond` instead of the network,
 * and a log of what was sent. For testing query building and error mapping
 * without running the API.
 */
export function fakeApi(respond: Responder): {
  api: ApiClient;
  calls: Call[];
} {
  const calls: Call[] = [];
  const fakeFetch: typeof fetch = async (input, init) => {
    const request = new Request(input, init);
    const text = await request.text();
    const call: Call = {
      method: request.method,
      url: new URL(request.url),
      headers: request.headers,
      body: text ? (JSON.parse(text) as unknown) : undefined,
    };
    calls.push(call);
    return respond(call);
  };
  const api = createAdminApi({
    baseUrl: "http://api.test",
    token: TOKEN,
    fetch: fakeFetch,
  });
  return { api, calls };
}

export const json = (body: unknown, status = 200) =>
  Response.json(body, { status });

/** A client whose every request fails like a refused connection. */
export function downApi(): ApiClient {
  return createAdminApi({
    baseUrl: "http://api.test",
    token: TOKEN,
    fetch: () => Promise.reject(new TypeError("fetch failed")),
  });
}

export const editor = {
  id: 2,
  email: "editor@example.com",
  role: "editor" as const,
};
export const administrator = {
  id: 1,
  email: "admin@example.com",
  role: "administrator" as const,
};
/** An editor who works for a local committee. */
export const committeeEditor = {
  id: 4,
  email: "valencia@example.com",
  role: "editor" as const,
  committee: 7,
};
