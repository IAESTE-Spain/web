import type { SiteKey } from "@iaeste/validators/site";
import { NATIONAL_SITE } from "@iaeste/validators/site";

/**
 * The site of the page being rendered, from the `[site]` segment the proxy
 * adds. Server Components only: route handlers and server actions read the
 * host instead (`./host`).
 *
 * The root-params module only exists inside a Next.js build, so it is
 * imported when called; modules that merely import the content layer stay
 * loadable under `node:test`.
 */
export async function currentSiteKey(): Promise<SiteKey> {
  const { site } = await import("next/root-params");
  // CoCon's pages have no `[site]` segment; their content is national.
  return (await site()) ?? NATIONAL_SITE;
}
