import type { SocialLink } from "../types";
import type { Maybe } from "./wire";
import { str } from "./shared";

const NETWORKS = new Set<SocialLink["network"]>([
  "instagram",
  "linkedin",
  "facebook",
  "x",
  "tiktok",
  "youtube",
]);

const isNetwork = (value: Maybe<string>): value is SocialLink["network"] =>
  NETWORKS.has(value as SocialLink["network"]);

/**
 * A readable handle from a profile URL: `@iaeste_spain` for Instagram, X
 * and TikTok, the last path segment for the rest.
 */
export function handleFromUrl(
  network: SocialLink["network"],
  url: string,
): string {
  let segments: string[];
  try {
    segments = new URL(url).pathname.split("/").filter(Boolean);
  } catch {
    return url;
  }
  const last = segments.at(-1);
  if (!last) return url;
  const bare = last.replace(/^@/, "");
  return ["instagram", "x", "tiktok", "youtube"].includes(network) &&
    (network !== "youtube" || last.startsWith("@"))
    ? `@${bare}`
    : bare;
}

/** Social profiles with a known network and a URL, in the editor's order. */
export function mapSocials(
  list: Maybe<{ platform?: Maybe<string>; url?: Maybe<string> }[]>,
): SocialLink[] {
  return (list ?? []).flatMap((social) => {
    const url = str(social.url);
    if (!url || !isNetwork(social.platform)) return [];
    return [
      {
        network: social.platform,
        url,
        handle: handleFromUrl(social.platform, url),
      },
    ];
  });
}
