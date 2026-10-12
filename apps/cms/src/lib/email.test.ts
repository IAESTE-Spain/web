import assert from "node:assert/strict";
import { describe, it } from "node:test";
import type { Payload } from "payload";

import { emailAdapter, parseSender } from "./email";

describe("parseSender", () => {
  it("splits a named sender", () => {
    assert.deepEqual(parseSender("IAESTE Spain <hola@iaeste.es>"), {
      name: "IAESTE Spain",
      address: "hola@iaeste.es",
    });
  });

  it("uses a bare address as its own name", () => {
    for (const from of ["hola@iaeste.es", "<hola@iaeste.es>"]) {
      assert.deepEqual(parseSender(from), {
        name: "hola@iaeste.es",
        address: "hola@iaeste.es",
      });
    }
  });
});

describe("emailAdapter", () => {
  it("logs emails without a key outside production", () => {
    assert.equal(
      emailAdapter(undefined, undefined, { production: false }),
      undefined,
    );
  });

  it("refuses to start without a key in production, not when loaded", () => {
    const adapter = emailAdapter(undefined, undefined, { production: true });
    assert.equal(typeof adapter, "function");
    const payload = {} as Payload;
    assert.throws(() => adapter?.({ payload }), /RESEND_API_KEY is required/);
  });
});
