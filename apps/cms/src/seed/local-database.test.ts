import assert from "node:assert/strict";
import { describe, it } from "node:test";

import { isLocalDatabase } from "./local-database";

describe("isLocalDatabase", () => {
  it("accepts this machine by name or address", () => {
    for (const host of ["localhost", "LOCALHOST", "127.0.0.1", "[::1]"]) {
      assert.ok(
        isLocalDatabase(`postgres://u:p@${host}:5432/iaeste_cms`),
        host,
      );
    }
  });

  it("refuses any other host", () => {
    for (const host of [
      "db.example.com",
      "10.0.0.5",
      "postgres",
      "localhost.example.com",
    ]) {
      assert.ok(
        !isLocalDatabase(`postgres://u:p@${host}:5432/iaeste_cms`),
        host,
      );
    }
  });
});
