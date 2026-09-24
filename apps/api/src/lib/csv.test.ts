import assert from "node:assert/strict";
import { describe, it } from "node:test";

import { toCsv } from "./csv";

describe("toCsv", () => {
  it("quotes where needed, uses CRLF and starts with a BOM", () => {
    const csv = toCsv(
      ["a", "b"],
      [
        ["plain", 'with "quotes", commas'],
        [null, "line\nbreak"],
      ],
    );

    assert.equal(
      csv,
      '\uFEFFa,b\r\nplain,"with ""quotes"", commas"\r\n,"line\nbreak"\r\n',
    );
  });

  it("neutralises cells a spreadsheet would run as formulas", () => {
    const csv = toCsv(
      ["name"],
      [['=HYPERLINK("x")'], ["+34 600"], ["@SUM"], [-3]],
    );

    assert.equal(
      csv,
      '\uFEFFname\r\n"\'=HYPERLINK(""x"")"\r\n\'+34 600\r\n\'@SUM\r\n-3\r\n',
    );
  });
});
