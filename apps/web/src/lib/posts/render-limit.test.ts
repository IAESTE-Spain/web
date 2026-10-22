import assert from "node:assert/strict";
import { describe, it } from "node:test";

import { createRenderLimit } from "./render-limit";

const from = (ip: string) =>
  new Request("https://iaeste.test/post/offer", {
    headers: { "x-forwarded-for": ip },
  });
const ok = () => Promise.resolve(new Response("png"));

describe("createRenderLimit", () => {
  it("answers 429 past an address's share, until the next minute", async () => {
    const limit = createRenderLimit({ perMinute: 2, concurrent: 4, queued: 4 });
    const at = 60_000 * 10;
    assert.equal((await limit(from("1.1.1.1"), ok, at)).status, 200);
    assert.equal((await limit(from("1.1.1.1"), ok, at)).status, 200);
    const refused = await limit(from("1.1.1.1"), ok, at + 15_000);
    assert.equal(refused.status, 429);
    assert.equal(refused.headers.get("Retry-After"), "45");
    assert.equal((await limit(from("2.2.2.2"), ok, at)).status, 200);
    assert.equal((await limit(from("1.1.1.1"), ok, at + 60_000)).status, 200);
  });

  it("runs a few at once, queues the next and turns away the rest", async () => {
    const limit = createRenderLimit({
      perMinute: 99,
      concurrent: 1,
      queued: 1,
    });
    let release: (() => void) | undefined;
    const slow = () =>
      new Promise<Response>((resolve) => {
        release = () => {
          resolve(new Response("png"));
        };
      });
    const first = limit(from("1.1.1.1"), slow);
    const second = limit(from("1.1.1.1"), ok);
    assert.equal((await limit(from("1.1.1.1"), ok)).status, 503);
    release?.();
    assert.equal((await first).status, 200);
    assert.equal((await second).status, 200);
    assert.equal((await limit(from("1.1.1.1"), ok)).status, 200);
  });
});
