import type { Maybe } from "./wire";

/** Trimmed text, or undefined when empty. */
export function str(value: Maybe<string>): string | undefined {
  const trimmed = value?.trim();
  if (!trimmed) return undefined;
  return trimmed;
}
