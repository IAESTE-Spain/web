import assert from "node:assert/strict";
import { describe, it } from "node:test";

import { emailLinkResult } from "./email-links";

describe("emailLinkResult", () => {
  it("maps the API's answer to what the page shows", () => {
    assert.equal(emailLinkResult("confirmed", 200), "confirmed");
    assert.equal(emailLinkResult("unsubscribed", 200), "unsubscribed");
    assert.equal(emailLinkResult("confirmed", 410), "expired");
    assert.equal(emailLinkResult("confirmed", 404), "invalid");
    assert.equal(emailLinkResult("unsubscribed", 400), "invalid");
  });

  it("reports an API that failed or could not be reached", () => {
    assert.equal(emailLinkResult("confirmed", 500), "error");
    assert.equal(emailLinkResult("unsubscribed", 502), "error");
    assert.equal(emailLinkResult("confirmed", undefined), "error");
  });
});
