import assert from "node:assert/strict";
import { describe, it } from "node:test";

import { confirmUrl, unsubscribeUrl, webResultUrl } from "./links";

const config = {
  apiPublicUrl: "https://api.iaeste.example/",
  webPublicUrl: "https://iaeste.example",
};

describe("links", () => {
  it("builds email links on the public API origin", () => {
    assert.equal(
      confirmUrl(config, "abc"),
      "https://api.iaeste.example/v1/leads/confirm?token=abc",
    );
    assert.equal(
      unsubscribeUrl(config, "abc"),
      "https://api.iaeste.example/v1/unsubscribe?token=abc",
    );
  });

  it("redirects to the localised result page", () => {
    assert.equal(
      webResultUrl(config, "confirmed", "es", "expired"),
      "https://iaeste.example/es/confirmado?result=expired",
    );
    assert.equal(
      webResultUrl(config, "unsubscribed", "en", "unsubscribed"),
      "https://iaeste.example/en/unsubscribed?result=unsubscribed",
    );
  });
});
