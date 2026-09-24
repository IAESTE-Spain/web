import assert from "node:assert/strict";
import { readdir, readFile } from "node:fs/promises";
import path from "node:path";
import { describe, it } from "node:test";

/**
 * House style: text is always set in sentence case. Nothing on the site is
 * transformed to capitals, so the site and the packages it renders must not
 * use the Tailwind utility or the CSS property that does it.
 */
const ROOTS = [
  path.join(import.meta.dirname, ".."),
  path.join(import.meta.dirname, "../../../../packages/ui/src"),
];

const FORBIDDEN = [
  /\buppercase\b/,
  /text-transform\s*:\s*uppercase/i,
  /textTransform\s*:\s*["']uppercase["']/,
  /font-variant(-caps)?\s*:\s*(all-)?small-caps/i,
];

async function sourceFiles(dir: string): Promise<string[]> {
  const entries = await readdir(dir, { withFileTypes: true });
  const nested = await Promise.all(
    entries.map((entry) => {
      const full = path.join(dir, entry.name);
      if (entry.isDirectory()) return sourceFiles(full);
      return Promise.resolve(
        /\.(tsx?|css)$/.test(entry.name) && !entry.name.endsWith(".test.ts")
          ? [full]
          : [],
      );
    }),
  );
  return nested.flat();
}

describe("sentence case", () => {
  it("never transforms text to capitals", async () => {
    const files = (await Promise.all(ROOTS.map(sourceFiles))).flat();
    assert.ok(files.length > 0);
    const offenders: string[] = [];
    for (const file of files) {
      const lines = (await readFile(file, "utf8")).split("\n");
      lines.forEach((line, index) => {
        if (FORBIDDEN.some((pattern) => pattern.test(line))) {
          offenders.push(`${path.relative(process.cwd(), file)}:${index + 1}`);
        }
      });
    }
    assert.deepEqual(offenders, [], "Use sentence case instead of capitals");
  });
});
