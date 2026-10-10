/**
 * `/llms.txt`: a markdown index of the site for language models, following
 * https://llmstxt.org. Every entry links to the page's markdown version.
 */
import type { Locale } from "@iaeste/validators/locale";
import type { SiteKey } from "@iaeste/validators/site";
import { locales } from "@iaeste/validators/locale";

import type { Absolute } from "./render";
import { contentFor } from "@/lib/content";
import { resolvePage } from "@/lib/pages";
import { localizedPath, matchPath, staticRoutes } from "@/lib/routes";

const HEADINGS: Record<Locale, { pages: string; detail: string }> = {
  es: { pages: "Páginas en español", detail: "Artículos y experiencias" },
  en: { pages: "Pages in English", detail: "Articles and experiences" },
  ca: { pages: "Pàgines en català", detail: "Articles i experiències" },
};

async function entry(
  path: string,
  absolute: Absolute,
  site: SiteKey,
): Promise<string> {
  const match = matchPath(path);
  const page = match ? await resolvePage(match, site) : null;
  if (!page) return "";
  return `- [${page.title}](${absolute(`${path}.md`)}): ${page.description}`;
}

export async function renderLlmsTxt(
  absolute: Absolute,
  site: SiteKey,
): Promise<string> {
  const content = contentFor(site);
  const settings = await content.getSiteSettings("en");
  const sections: string[] = [
    `# IAESTE Spain`,
    settings.description ? `> ${settings.description}` : "",
    "IAESTE Spain (IAESTE España) is the Spanish member of IAESTE, the International Association for the Exchange of Students for Technical Experience. The site is published in Spanish (`/es`), English (`/en`) and Catalan (`/ca`). Append `.md` to any page URL, or send `Accept: text/markdown`, to get its markdown version.",
  ];

  for (const locale of locales) {
    const [experiences, posts, events, committeePages] = await Promise.all([
      content.listExperiences(locale),
      content.listPosts(locale),
      content.listEvents(locale),
      content.listCommitteePages(locale),
    ]);
    const pages = await Promise.all([
      ...staticRoutes.map((route) =>
        entry(localizedPath(locale, route), absolute, site),
      ),
      ...committeePages.map((doc) =>
        entry(
          localizedPath(locale, "/[slug]", { slug: doc.slug }),
          absolute,
          site,
        ),
      ),
    ]);
    const details = await Promise.all([
      ...experiences.map((doc) =>
        entry(
          localizedPath(locale, "/experiences/[slug]", { slug: doc.slug }),
          absolute,
          site,
        ),
      ),
      ...posts.map((doc) =>
        entry(
          localizedPath(locale, "/blog/[slug]", { slug: doc.slug }),
          absolute,
          site,
        ),
      ),
      ...events.map((doc) =>
        entry(
          localizedPath(locale, "/events/[slug]", { slug: doc.slug }),
          absolute,
          site,
        ),
      ),
    ]);
    sections.push(
      `## ${HEADINGS[locale].pages}\n\n${pages.filter(Boolean).join("\n")}`,
    );
    if (details.some(Boolean)) {
      sections.push(
        `## ${HEADINGS[locale].detail}\n\n${details.filter(Boolean).join("\n")}`,
      );
    }
  }
  return `${sections.filter(Boolean).join("\n\n")}\n`;
}
