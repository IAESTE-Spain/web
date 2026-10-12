import assert from "node:assert/strict";
import { beforeEach, describe, it, mock } from "node:test";

// `draftMode()` throws outside a request. With Draft Mode off, every read is
// a published one.
mock.module("next/headers", {
  namedExports: {
    draftMode: () => Promise.resolve({ isEnabled: false }),
    cookies: () => Promise.resolve({ get: () => undefined }),
  },
});

const { payloadSource } = await import("./index");

const lleida = payloadSource({ kind: "committee", slug: "lleida" });
const SCOPE = ["where[committee.slug][equals]", "lleida"] as const;

let requests: URL[] = [];
mock.method(globalThis, "fetch", (input: URL) => {
  requests.push(input);
  return Promise.resolve(Response.json({ docs: [] }));
});

beforeEach(() => {
  requests = [];
});

/** The CMS requests made to `/api/<collection>`. */
const to = (collection: string) =>
  requests.filter((url) => url.pathname === `/api/${collection}`);

function assertScoped(urls: URL[]) {
  assert.ok(urls.length > 0);
  for (const url of urls) {
    assert.equal(url.searchParams.get(SCOPE[0]), SCOPE[1], url.search);
  }
}

describe("payload source on a committee site", () => {
  it("looks a post's slug up among the committee's posts only", async () => {
    assert.equal(await lleida.getPost("es", "hola"), null);
    const lookups = to("posts");
    assert.ok(
      lookups.every((url) => url.searchParams.has("where[slug][equals]")),
    );
    assertScoped(lookups);
  });

  it("scopes event and experience lookups to the committee", async () => {
    await lleida.getEvent("en", "hello");
    await lleida.getExperience("ca", "hola");
    assertScoped(to("events"));
    assertScoped(to("experiences"));
  });

  it("reads only the committee's own pages and site", async () => {
    assert.equal(await lleida.getCommitteePage("es", "acoge"), null);
    assertScoped(to("committee-pages"));
    assert.equal(await lleida.getCommitteeSite("es"), null);
    assertScoped(to("committee-sites"));
  });
});
