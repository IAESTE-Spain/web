import assert from "node:assert/strict";
import { describe, it } from "node:test";

import { confirmUrl, oneClickUnsubscribeUrl, unsubscribeUrl } from "./links";

const config = {
  apiPublicUrl: "https://api.iaeste.example/",
  webPublicUrl: "https://iaeste.example",
};

describe("links", () => {
  it("sends email links to the localised website page with the token", () => {
    assert.equal(
      confirmUrl(config, "es", "abc"),
      "https://iaeste.example/es/confirmado?token=abc",
    );
    assert.equal(
      confirmUrl(config, "ca", "abc"),
      "https://iaeste.example/ca/confirmat?token=abc",
    );
    assert.equal(
      unsubscribeUrl(config, "en", "abc"),
      "https://iaeste.example/en/unsubscribed?token=abc",
    );
  });

  it("points the one-click unsubscribe header at the public API origin", () => {
    assert.equal(
      oneClickUnsubscribeUrl(config, "abc"),
      "https://api.iaeste.example/v1/unsubscribe?token=abc",
    );
  });
});
