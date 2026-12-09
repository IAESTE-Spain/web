/**
 * `/llms.txt`: a markdown index of the site for language models, following
 * https://llmstxt.org. Every entry links to the page's markdown version.
 */
import type { Locale } from "@iaeste/validators/locale";
import type { SiteKey } from "@iaeste/validators/site";
import { locales } from "@iaeste/validators/locale";

import type { Absolute } from "./render";
import type { SiteEntry } from "@/lib/pages";
import { contentFor } from "@/lib/content";
import { siteEntries } from "@/lib/pages";
import { markdownPath } from "./negotiate";

const HEADINGS: Record<Locale, { pages: string; detail: string }> = {
  es: { pages: "Páginas en español", detail: "Artículos y experiencias" },
  en: { pages: "Pages in English", detail: "Articles and experiences" },
  ca: { pages: "Pàgines en català", detail: "Articles i experiències" },
};

function line(page: SiteEntry, absolute: Absolute): string {
  const link = `- [${page.title}](${absolute(markdownPath(page.path))})`;
  return page.description ? `${link}: ${page.description}` : link;
}

export async function renderLlmsTxt(
  absolute: Absolute,
  site: SiteKey,
): Promise<string> {
  const settings = await contentFor(site).getSiteSettings("en");
  const sections: string[] = [
    `# ${settings.name}`,
    settings.description ? `> ${settings.description}` : "",
    "IAESTE Spain (IAESTE España) is the Spanish member of IAESTE, the International Association for the Exchange of Students for Technical Experience. The site is published in Spanish (no prefix), English (`/en`) and Catalan (`/ca`). Append `.md` to any page URL (`/index.md` for the Spanish home page), or send `Accept: text/markdown`, to get its markdown version.",
  ];

  for (const locale of locales) {
    const entries = await siteEntries(site, locale);
    const isPage = (page: SiteEntry) =>
      page.kind === "home" || page.kind === "page";
    const pages = entries.filter(isPage);
    const details = entries.filter((page) => !isPage(page));
    sections.push(
      `## ${HEADINGS[locale].pages}\n\n${pages.map((page) => line(page, absolute)).join("\n")}`,
    );
    if (details.length > 0) {
      sections.push(
        `## ${HEADINGS[locale].detail}\n\n${details.map((page) => line(page, absolute)).join("\n")}`,
      );
    }
  }
  return `${sections.filter(Boolean).join("\n\n")}\n`;
}
