/**
 * Checks the SEO surface of a running site against its own sitemap:
 *
 * - `robots.txt` points at the sitemap; the sitemap lists every page with
 *   an alternate per locale plus `x-default`.
 * - Every page answers 200 with a title, a description, a canonical equal to
 *   its URL, hreflang links that match the sitemap, resolve and point back,
 *   Open Graph and Twitter tags, a markdown alternate and valid JSON-LD.
 * - Every social card is a 1200×630 JPEG under 300 KB.
 * - Every page has a markdown version (`.md` and `Accept: text/markdown`)
 *   and is listed in `/llms.txt`.
 * - Every redirect from the old iaeste.es is permanent and lands on a page.
 *
 * Usage: `pnpm --filter @iaeste/web check:seo [base-url] [--committee]`
 * (default `http://localhost:3000`). Exits 1 when a check fails.
 *
 * `--committee` checks a local committee's site (`lleida.iaeste.es`): it has
 * no FAQ page, and the old iaeste.es redirects belong to the national site.
 */
import { defaultLocale, locales } from "@iaeste/validators/locale";

import type { Head, SitemapEntry } from "./seo/parse";
import { markdownPath } from "../src/lib/markdown/negotiate";
import { matchPath } from "../src/lib/routes";
import { legacyRedirects } from "../src/lib/seo/legacy-redirects";
import { jsonLdTypes, validateJsonLd } from "../src/lib/seo/validate-json-ld";
import { SITE_NAMES } from "../src/lib/site-name";
import {
  hreflangs,
  jpegSize,
  metaContent,
  normalUrl,
  parseHtml,
  parseSitemap,
} from "./seo/parse";

const OG_MAX_BYTES = 300 * 1024;
const CONCURRENCY = 4;

const args = process.argv.slice(2);
const committee = args.includes("--committee");
const base = (
  args.find((arg) => !arg.startsWith("--")) ?? "http://localhost:3000"
).replace(/\/+$/, "");
const REQUIRED_JSON_LD = committee
  ? ["NGO", "WebSite"]
  : ["NGO", "WebSite", "Article", "Event", "FAQPage"];
const errors: string[] = [];
const warnings: string[] = [];

function fail(where: string, message: string) {
  errors.push(`${where}: ${message}`);
}

function warn(where: string, message: string) {
  warnings.push(`${where}: ${message}`);
}

/** Maps an absolute URL on the checked site to `base`, so any host works. */
function local(url: string): string {
  const parsed = new URL(url, base);
  return `${base}${parsed.pathname}${parsed.search}`;
}

/** The absolute URL of a page's markdown version. */
function markdownUrl(url: string): string {
  return new URL(markdownPath(new URL(url).pathname), url).href;
}

async function mapLimit<T, R>(
  items: T[],
  limit: number,
  run: (item: T) => Promise<R>,
): Promise<R[]> {
  const results: R[] = new Array<R>(items.length);
  let next = 0;
  const workers = Array.from({ length: limit }, async () => {
    while (next < items.length) {
      const index = next++;
      results[index] = await run(items[index] as T);
    }
  });
  await Promise.all(workers);
  return results;
}

async function get(path: string, init: RequestInit = {}) {
  return fetch(path.startsWith("http") ? path : `${base}${path}`, {
    redirect: "manual",
    ...init,
  });
}

async function checkRobots(): Promise<void> {
  const response = await get("/robots.txt");
  const text = await response.text();
  if (response.status !== 200) {
    fail("/robots.txt", `status ${response.status}`);
    return;
  }
  if (!/^Sitemap: \S+\/sitemap\.xml$/m.test(text)) {
    fail("/robots.txt", "no Sitemap line pointing at /sitemap.xml");
  }
  if (/^Disallow: \/\s*$/m.test(text))
    fail("/robots.txt", "disallows the whole site");
  if (!/^Disallow: \/api\/$/m.test(text))
    warn("/robots.txt", "does not disallow /api/");
}

async function loadSitemap(): Promise<SitemapEntry[]> {
  const response = await get("/sitemap.xml");
  const xml = await response.text();
  if (response.status !== 200) {
    fail("/sitemap.xml", `status ${response.status}`);
    return [];
  }
  if (
    !xml.startsWith("<?xml") ||
    !xml.includes("sitemaps.org/schemas/sitemap/0.9")
  ) {
    fail("/sitemap.xml", "not a sitemap document");
  }
  const entries = parseSitemap(xml);
  const seen = new Set<string>();
  for (const entry of entries) {
    const where = `sitemap ${entry.loc}`;
    if (seen.has(entry.loc)) fail(where, "listed twice");
    seen.add(entry.loc);
    if (!/^https?:\/\//.test(entry.loc)) fail(where, "loc is not absolute");
    for (const locale of [...locales, "x-default"]) {
      if (!entry.alternates[locale]) fail(where, `no ${locale} alternate`);
    }
    if (entry.alternates["x-default"] !== entry.alternates[defaultLocale]) {
      fail(where, `x-default is not the ${defaultLocale} page`);
    }
    if (!Object.values(entry.alternates).includes(entry.loc)) {
      fail(where, "its alternates do not include itself");
    }
    if (entry.lastmod && Number.isNaN(Date.parse(entry.lastmod))) {
      fail(where, `invalid lastmod ${entry.lastmod}`);
    }
  }
  return entries;
}

interface PageResult {
  url: string;
  head: Head | null;
  ogImage?: string;
  jsonLd: unknown[];
}

function checkHead(url: string, head: Head): PageResult {
  const where = new URL(url).pathname;
  const result: PageResult = { url, head, jsonLd: [] };
  const locale = matchPath(where)?.locale;
  // Every committee's name starts with IAESTE («IAESTE LC Lleida»).
  const siteName = committee ? "IAESTE" : SITE_NAMES[locale ?? defaultLocale];

  if (head.lang !== locale)
    fail(where, `<html lang="${head.lang}">, expected ${locale}`);
  if (!head.title) fail(where, "no <title>");
  else if (!head.title.includes(siteName)) {
    fail(where, `title "${head.title}" does not carry "${siteName}"`);
  } else if (head.title.length > 70) {
    warn(where, `title is ${head.title.length} characters`);
  }

  const description = metaContent(head, "description");
  if (!description) fail(where, "no meta description");
  else if (description.length < 50 || description.length > 170) {
    warn(where, `description is ${description.length} characters`);
  }
  if (metaContent(head, "robots")?.includes("noindex")) fail(where, "noindex");
  if (head.h1Count !== 1) fail(where, `${head.h1Count} <h1> elements`);

  const canonicals = head.links.filter((link) => link.rel === "canonical");
  if (canonicals.length !== 1)
    fail(where, `${canonicals.length} canonical links`);
  else if (normalUrl(canonicals[0]?.href ?? "") !== url) {
    fail(where, `canonical ${canonicals[0]?.href} is not the page URL`);
  }

  const markdown = head.links.find(
    (link) => link.rel === "alternate" && link.type === "text/markdown",
  );
  if (markdown?.href !== markdownUrl(url)) {
    fail(where, `markdown alternate is ${markdown?.href ?? "missing"}`);
  }

  const image = metaContent(head, "og:image");
  if (!image || !/^https?:\/\//.test(image))
    fail(where, "og:image is not an absolute URL");
  else result.ogImage = image;
  const expected: Record<string, string> = {
    "og:image:width": "1200",
    "og:image:height": "630",
    "og:image:type": "image/jpeg",
    "twitter:card": "summary_large_image",
  };
  for (const [key, value] of Object.entries(expected)) {
    const actual = metaContent(head, key);
    if (actual !== value)
      fail(where, `${key} is ${actual ?? "missing"}, expected ${value}`);
  }
  if (!metaContent(head, "og:site_name")?.includes(siteName))
    fail(where, `og:site_name does not carry "${siteName}"`);
  for (const key of ["og:image:alt", "og:title", "og:description", "og:url"]) {
    if (!metaContent(head, key)) fail(where, `${key} is missing`);
  }
  if (normalUrl(metaContent(head, "og:url") ?? "") !== url)
    fail(where, "og:url is not the page URL");
  if (metaContent(head, "twitter:image") !== image) {
    fail(where, "twitter:image differs from og:image");
  }

  for (const block of head.jsonLd) {
    try {
      result.jsonLd.push(JSON.parse(block));
    } catch {
      fail(where, "JSON-LD block is not valid JSON");
    }
  }
  for (const problem of validateJsonLd(result.jsonLd))
    fail(where, `JSON-LD ${problem}`);
  return result;
}

async function checkPage(entry: SitemapEntry): Promise<PageResult> {
  const url = entry.loc;
  const where = new URL(url).pathname;
  const response = await get(local(url));
  if (response.status !== 200) {
    fail(where, `status ${response.status}`);
    return { url, head: null, jsonLd: [] };
  }
  const head = parseHtml(await response.text());
  const result = checkHead(url, head);

  const links = hreflangs(head);
  for (const locale of [...locales, "x-default"]) {
    if (links[locale] !== entry.alternates[locale]) {
      fail(
        where,
        `hreflang ${locale} is ${links[locale] ?? "missing"}, sitemap says ${entry.alternates[locale] ?? "nothing"}`,
      );
    }
  }
  return result;
}

function checkReciprocity(pages: PageResult[]) {
  const byUrl = new Map(pages.map((page) => [page.url, page]));
  for (const page of pages) {
    if (!page.head) continue;
    const where = new URL(page.url).pathname;
    const own = hreflangs(page.head);
    const locale = matchPath(where)?.locale ?? "";
    for (const [lang, href] of Object.entries(own)) {
      if (lang === "x-default") continue;
      const other = byUrl.get(href);
      if (!other?.head) {
        fail(where, `hreflang ${lang} → ${href} is not a page in the sitemap`);
        continue;
      }
      if (hreflangs(other.head)[locale] !== page.url) {
        fail(where, `hreflang ${lang} → ${href} does not link back`);
      }
    }
  }
}

async function checkOgImage(url: string) {
  const response = await get(local(url));
  const where = `og ${new URL(url).pathname}`;
  if (response.status !== 200) {
    fail(where, `status ${response.status}`);
    return;
  }
  const type = response.headers.get("content-type");
  if (type !== "image/jpeg") fail(where, `content-type ${type}`);
  const bytes = new Uint8Array(await response.arrayBuffer());
  if (bytes.byteLength >= OG_MAX_BYTES) {
    fail(where, `${Math.round(bytes.byteLength / 1024)} KB, limit 300 KB`);
  }
  const size = jpegSize(bytes);
  if (size?.width !== 1200 || size.height !== 630) {
    fail(
      where,
      `size ${size ? `${size.width}×${size.height}` : "unreadable"}, expected 1200×630`,
    );
  }
}

function checkMarkdownBody(where: string, response: Response, body: string) {
  if (response.status !== 200) {
    fail(where, `status ${response.status}`);
    return;
  }
  if (!response.headers.get("content-type")?.startsWith("text/markdown")) {
    fail(where, `content-type ${response.headers.get("content-type")}`);
  }
  if (!body.startsWith("# ")) fail(where, "does not start with a heading");
  const tag = /<\/?(div|span|p|script|style|section|br|img|a)\b[^>]*>/i.exec(
    body,
  );
  if (tag) fail(where, `contains HTML (${tag[0]})`);
}

async function checkMarkdown(url: string, llms: string) {
  const path = new URL(url).pathname;
  const suffixedPath = markdownPath(path);
  const suffixed = await get(suffixedPath);
  const suffixedBody = await suffixed.text();
  checkMarkdownBody(suffixedPath, suffixed, suffixedBody);

  const negotiated = await get(path, { headers: { Accept: "text/markdown" } });
  const negotiatedBody = await negotiated.text();
  checkMarkdownBody(
    `${path} (Accept: text/markdown)`,
    negotiated,
    negotiatedBody,
  );
  if (negotiatedBody !== suffixedBody) {
    fail(path, "Accept: text/markdown and .md return different documents");
  }
  if (!llms.includes(`(${markdownUrl(url)})`))
    fail("/llms.txt", `does not list ${markdownUrl(url)}`);
}

async function checkLegacyRedirects() {
  const pages = legacyRedirects();
  // A trailing slash is how the old site linked most pages.
  const sources = pages.flatMap((redirect) =>
    redirect.source.endsWith("index.html")
      ? [redirect]
      : [redirect, { ...redirect, source: `${redirect.source}/` }],
  );
  await mapLimit(sources, CONCURRENCY, async ({ source, destination }) => {
    let path = source;
    const statuses: number[] = [];
    for (let hop = 0; hop < 4; hop++) {
      const response = await get(path);
      statuses.push(response.status);
      const location = response.headers.get("location");
      if (response.status < 300 || response.status >= 400 || !location) break;
      path = new URL(location, base).pathname;
    }
    const where = `redirect ${source}`;
    if (
      statuses.slice(0, -1).some((status) => status !== 301 && status !== 308)
    ) {
      fail(where, `non-permanent hop (${statuses.join(" → ")})`);
    }
    if (statuses.length > 3) fail(where, `${statuses.length - 1} hops`);
    if (path !== destination || statuses.at(-1) !== 200) {
      fail(
        where,
        `ends at ${path} (${statuses.join(" → ")}), expected ${destination}`,
      );
    }
  });
}

async function main() {
  console.log(`Checking ${base}`);
  await checkRobots();
  const entries = await loadSitemap();
  if (entries.length === 0) fail("/sitemap.xml", "lists no pages");

  const pages = await mapLimit(entries, CONCURRENCY, checkPage);
  checkReciprocity(pages);

  const types = new Set(pages.flatMap((page) => jsonLdTypes(page.jsonLd)));
  for (const type of REQUIRED_JSON_LD) {
    if (!types.has(type)) fail("site", `no page carries ${type} JSON-LD`);
  }

  const images = [
    ...new Set(
      pages.map((page) => page.ogImage).filter((url): url is string => !!url),
    ),
  ];
  await mapLimit(images, CONCURRENCY, checkOgImage);

  const llms = await (await get("/llms.txt")).text();
  await mapLimit(entries, CONCURRENCY, (entry) =>
    checkMarkdown(entry.loc, llms),
  );

  if (!committee) await checkLegacyRedirects();

  for (const warning of warnings) console.log(`warn  ${warning}`);
  for (const error of errors) console.log(`fail  ${error}`);
  console.log(
    `\n${entries.length} pages, ${images.length} social cards, ${committee ? 0 : legacyRedirects().length} redirects: ${errors.length} failures, ${warnings.length} warnings`,
  );
  process.exitCode = errors.length > 0 ? 1 : 0;
}

await main();
