type Cell = string | number | boolean | null | undefined;

/**
 * Cells a spreadsheet would run as a formula (`=`, `+`, `-`, `@`, tab, CR).
 * Lead fields are typed by the public, so they are neutralised with a
 * leading apostrophe.
 */
const formulaStart = /^[=+\-@\t\r]/;

function encode(value: Cell): string {
  if (value === null || value === undefined) return "";
  let text = String(value);
  if (typeof value === "string" && formulaStart.test(text)) text = `'${text}`;
  return /[",\r\n]/.test(text) ? `"${text.replace(/"/g, '""')}"` : text;
}

/**
 * RFC 4180 CSV with CRLF line endings and a UTF-8 byte-order mark, so Excel
 * opens accented names correctly.
 */
export function toCsv(
  headers: readonly string[],
  rows: readonly (readonly Cell[])[],
): string {
  const lines = [headers, ...rows].map((row) => row.map(encode).join(","));
  return `\uFEFF${lines.join("\r\n")}\r\n`;
}
