import type { MetadataRoute } from "next";
import { connection } from "next/server";

import { env } from "@iaeste/env/web";

import { absoluteUrl } from "@/lib/site";
import { publishedSiteForHeaders } from "@/lib/sites/request";

export default async function robots(): Promise<MetadataRoute.Robots> {
  // The origin and `WEB_NOINDEX` are runtime configuration; a prerendered
  // file would carry the build's placeholder values.
  await connection();

  const site = await publishedSiteForHeaders();

  if (!site || env.WEB_NOINDEX) {
    return { rules: { userAgent: "*", disallow: "/" } };
  }

  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/api/", "/md/"],
    },
    sitemap: absoluteUrl("/sitemap.xml", site.key),
  };
}
