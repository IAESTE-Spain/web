/**
 * Small, dependency-free parsers for what `check-seo.ts` reads: the tags in
 * a page's `<head>`, the sitemap and the dimensions of a JPEG.
 */

export type Attributes = Record<string, string>;

const ENTITIES: Record<string, string> = {
  amp: "&",
  lt: "<",
  gt: ">",
  quot: '"',
  apos: "'",
  "#39": "'",
  "#x27": "'",
};

export function decodeEntities(value: string): string {
  return value.replace(/&(#?\w+);/g, (match, name: string) => {
    if (ENTITIES[name]) return ENTITIES[name];
    if (/^#\d+$/.test(name)) return String.fromCodePoint(Number(name.slice(1)));
    if (/^#x[\da-f]+$/i.test(name)) {
      return String.fromCodePoint(parseInt(name.slice(2), 16));
    }
    return match;
  });
}

function parseAttributes(source: string): Attributes {
  const attributes: Attributes = {};
  const pattern = /([\w:-]+)\s*=\s*(?:"([^"]*)"|'([^']*)')/g;
  for (const match of source.matchAll(pattern)) {
    const [, name = "", double, single] = match;
    attributes[name.toLowerCase()] = decodeEntities(double ?? single ?? "");
  }
  return attributes;
}

export interface Head {
  lang: string | undefined;
  title: string | undefined;
  meta: Attributes[];
  links: Attributes[];
  jsonLd: string[];
  h1Count: number;
}

/** The SEO-relevant parts of an HTML document. */
export function parseHtml(html: string): Head {
  const headEnd = html.indexOf("</head>");
  const head = headEnd === -1 ? html : html.slice(0, headEnd);
  const title = /<title[^>]*>([\s\S]*?)<\/title>/i.exec(head)?.[1];
  const htmlTag = /<html\b([^>]*)>/i.exec(html)?.[1] ?? "";
  return {
    lang: parseAttributes(htmlTag).lang,
    title: title === undefined ? undefined : decodeEntities(title).trim(),
    meta: [...head.matchAll(/<meta\b([^>]*)>/gi)].map((m) =>
      parseAttributes(m[1] ?? ""),
    ),
    links: [...head.matchAll(/<link\b([^>]*)>/gi)].map((m) =>
      parseAttributes(m[1] ?? ""),
    ),
    jsonLd: [
      ...html.matchAll(
        /<script\b[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/gi,
      ),
    ].map((m) => m[1] ?? ""),
    h1Count: [...html.matchAll(/<h1\b/gi)].length,
  };
}

/** Content of `<meta name|property="key">`, or undefined. */
export function metaContent(head: Head, key: string): string | undefined {
  return head.meta.find((meta) => meta.property === key || meta.name === key)
    ?.content;
}

/** One spelling per URL: Next.js writes a home page as its bare origin. */
export function normalUrl(url: string): string {
  return URL.canParse(url) ? new URL(url).href : url;
}

/** `hreflang → href` from the `<link rel="alternate">` tags. */
export function hreflangs(head: Head): Record<string, string> {
  const result: Record<string, string> = {};
  for (const link of head.links) {
    if (link.rel === "alternate" && link.hreflang && link.href) {
      result[link.hreflang] = normalUrl(link.href);
    }
  }
  return result;
}

export interface SitemapEntry {
  loc: string;
  alternates: Record<string, string>;
  lastmod: string | undefined;
}

export function parseSitemap(xml: string): SitemapEntry[] {
  return [...xml.matchAll(/<url>([\s\S]*?)<\/url>/g)].map((match) => {
    const body = match[1] ?? "";
    const alternates: Record<string, string> = {};
    for (const link of body.matchAll(/<xhtml:link\b([^>]*)\/?>/g)) {
      const attributes = parseAttributes(link[1] ?? "");
      if (attributes.hreflang && attributes.href) {
        alternates[attributes.hreflang] = attributes.href;
      }
    }
    return {
      loc: decodeEntities(/<loc>([^<]*)<\/loc>/.exec(body)?.[1] ?? "").trim(),
      alternates,
      lastmod: /<lastmod>([^<]*)<\/lastmod>/.exec(body)?.[1],
    };
  });
}

/** Width and height from a JPEG's start-of-frame marker, or null. */
export function jpegSize(
  bytes: Uint8Array,
): { width: number; height: number } | null {
  if (bytes[0] !== 0xff || bytes[1] !== 0xd8) return null;
  let offset = 2;
  while (offset + 9 < bytes.length) {
    if (bytes[offset] !== 0xff) return null;
    const marker = bytes[offset + 1] ?? 0;
    const length = ((bytes[offset + 2] ?? 0) << 8) | (bytes[offset + 3] ?? 0);
    // SOF0–SOF15, except DHT (C4), JPG (C8) and DAC (CC).
    if (
      marker >= 0xc0 &&
      marker <= 0xcf &&
      ![0xc4, 0xc8, 0xcc].includes(marker)
    ) {
      return {
        height: ((bytes[offset + 5] ?? 0) << 8) | (bytes[offset + 6] ?? 0),
        width: ((bytes[offset + 7] ?? 0) << 8) | (bytes[offset + 8] ?? 0),
      };
    }
    offset += 2 + length;
  }
  return null;
}
