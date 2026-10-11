type Tree = Record<string, unknown>;

function isTree(value: unknown): value is Tree {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function merge(base: unknown, extra: unknown): unknown {
  if (extra === undefined) return base;
  if (Array.isArray(extra)) {
    const rows: unknown[] = Array.isArray(base) ? base : [];
    return extra.map((row, index) => merge(rows[index], row));
  }
  // A rich text document is one value, never merged node by node.
  if (!isTree(extra) || !isTree(base) || "root" in extra) return extra;
  const result: Tree = { ...base };
  for (const [key, value] of Object.entries(extra)) {
    result[key] = merge(base[key], value);
  }
  return result;
}

/**
 * `extra` written over `base` the way Payload reads a localised document:
 * groups merge field by field, array rows merge by position, and whatever
 * `extra` leaves undefined keeps the value in `base`.
 */
export function deepMerge<A extends object, B extends object>(
  base: A,
  extra: B,
): A & B {
  return merge(base, extra) as A & B;
}
