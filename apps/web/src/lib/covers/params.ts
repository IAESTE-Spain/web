import { z } from "zod";

import { committees } from "@iaeste/content-seed/committees";
import { IMAGE_LIBRARY } from "@iaeste/content-seed/image-library";

import type { CoverNetwork } from "./networks";
import { COVER_LIMITS, coverNetworks } from "./networks";
import { coverBackgrounds } from "./wash";

export type LibraryPhoto = keyof typeof IMAGE_LIBRARY;
export const libraryPhotos = Object.keys(IMAGE_LIBRARY) as [
  LibraryPhoto,
  ...LibraryPhoto[],
];

/** IAESTE Spain's logo, a committee's (by slug) or one sent with the request. */
export const coverLogos = [
  "spain",
  ...committees.map((c) => c.slug),
  "upload",
] as [string, ...string[]];

/** Blank strings count as absent, and surrounding whitespace never counts. */
const text = (max: number) => z.string().trim().min(1).max(max);
const optionalText = (max: number) =>
  z.preprocess((v) => (v === "" ? undefined : v), text(max).optional());

const schema = z.object({
  title: text(COVER_LIMITS.title),
  italic: optionalText(COVER_LIMITS.italic),
  lead: optionalText(COVER_LIMITS.lead),
  host: optionalText(COVER_LIMITS.host),
  handle: optionalText(COVER_LIMITS.handle),
  background: z.enum(coverBackgrounds).default("photo"),
  photo: z.enum(libraryPhotos).default(libraryPhotos[0]),
  logo: z.enum(coverLogos).default("spain"),
  download: z
    .string()
    .optional()
    .transform((v) => v === "1"),
});

export type CoverQuery = z.output<typeof schema> & { network: CoverNetwork };

export function parseCoverQuery(
  network: string,
  params: URLSearchParams,
): { ok: true; query: CoverQuery } | { ok: false; error: string } {
  if (!(coverNetworks as readonly string[]).includes(network))
    return { ok: false, error: "Unknown network" };
  const parsed = schema.safeParse(Object.fromEntries(params));
  if (!parsed.success) {
    const issue = parsed.error.issues[0];
    const field = issue?.path.length ? issue.path.join(".") : "query";
    return {
      ok: false,
      error: `Invalid ${field}: ${issue?.message ?? "bad value"}`,
    };
  }
  return {
    ok: true,
    query: { ...parsed.data, network: network as CoverNetwork },
  };
}
