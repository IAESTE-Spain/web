/**
 * Content negotiation for the markdown versions of pages. Kept free of Next
 * imports so `proxy.ts` and the tests share it.
 *
 * A page is served as markdown when its URL ends in `.md`
 * (`/es/experiencias/ana.md`, `/es.md` for the home page) or when the request
 * prefers `text/markdown` over `text/html` in its `Accept` header.
 */
import { locales } from "@iaeste/validators/locale";

/** Where the markdown route handler lives. */
export const MARKDOWN_ROUTE_PREFIX = "/md";

interface MediaRange {
  type: string;
  q: number;
}

function parseAccept(header: string): MediaRange[] {
  return header
    .split(",")
    .map((part) => {
      const [type = "", ...params] = part.trim().toLowerCase().split(";");
      const qParam = params.find((param) => param.trim().startsWith("q="));
      const q = qParam ? Number(qParam.trim().slice(2)) : 1;
      return { type: type.trim(), q: Number.isFinite(q) ? q : 0 };
    })
    .filter((range) => range.type !== "");
}

function quality(ranges: MediaRange[], type: string): number {
  const exact = ranges.find((range) => range.type === type);
  if (exact) return exact.q;
  const [major] = type.split("/");
  const wildcard = ranges.find((range) => range.type === `${major}/*`);
  if (wildcard) return wildcard.q;
  return ranges.find((range) => range.type === "*/*")?.q ?? 0;
}

/** True when `text/markdown` is explicitly accepted and beats `text/html`. */
export function prefersMarkdown(accept: string | null | undefined): boolean {
  if (!accept) return false;
  const ranges = parseAccept(accept);
  const markdown = ranges.find((range) => range.type === "text/markdown");
  if (!markdown || markdown.q <= 0) return false;
  return markdown.q >= quality(ranges, "text/html");
}

function isLocalizedPath(pathname: string): boolean {
  return locales.some(
    (locale) => pathname === `/${locale}` || pathname.startsWith(`/${locale}/`),
  );
}

/**
 * The path to rewrite to, or null to serve the page as usual. The result is
 * `MARKDOWN_ROUTE_PREFIX` plus the page's public path.
 */
export function markdownRewrite(
  pathname: string,
  accept: string | null | undefined,
): string | null {
  if (pathname.endsWith(".md")) {
    const page = pathname.slice(0, -".md".length).replace(/\/index$/, "");
    return isLocalizedPath(page) ? `${MARKDOWN_ROUTE_PREFIX}${page}` : null;
  }
  const page = pathname.length > 1 ? pathname.replace(/\/+$/, "") : pathname;
  if (isLocalizedPath(page) && prefersMarkdown(accept)) {
    return `${MARKDOWN_ROUTE_PREFIX}${page}`;
  }
  return null;
}
