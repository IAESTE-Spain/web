/**
 * Builds the markdown version of a page from the content layer, the same data
 * the HTML page renders. Nothing here scrapes HTML.
 */
import type { Locale } from "@iaeste/validators/locale";
import { locales } from "@iaeste/validators/locale";

import type { RichText, StaticPageKey } from "@/lib/content";
import type { ResolvedPage } from "@/lib/pages";
import type { RouteMatch } from "@/lib/routes";
import { content } from "@/lib/content";
import { resolvePage } from "@/lib/pages";
import { localizedPath, publicHref } from "@/lib/routes";
import { richTextToMarkdown } from "./rich-text";

const LABELS = {
  es: {
    language: "Español",
    date: "Fecha",
    place: "Lugar",
    register: "Inscripción",
    source: "Publicado originalmente en",
    whoFor: "Para quién",
    universities: "Universidades",
    website: "Web",
    email: "Correo",
    address: "Dirección",
    follow: "Redes sociales",
    otherLanguages: "Otros idiomas",
    faqCategories: {
      students: "Estudiantes",
      companies: "Empresas",
      universities: "Universidades",
    },
  },
  en: {
    language: "English",
    date: "Date",
    place: "Place",
    register: "Registration",
    source: "Originally published on",
    whoFor: "Who it is for",
    universities: "Universities",
    website: "Website",
    email: "Email",
    address: "Address",
    follow: "Social media",
    otherLanguages: "Other languages",
    faqCategories: {
      students: "Students",
      companies: "Companies",
      universities: "Universities",
    },
  },
} as const;

/** Turns a root-relative path into an absolute URL. */
export type Absolute = (path: string) => string;

const list = (items: string[]) => items.map((item) => `- ${item}`).join("\n");

interface Writer {
  locale: Locale;
  t: (typeof LABELS)[Locale];
  absolute: Absolute;
  href: (value: string) => string;
  rich: (value: RichText) => string;
  link: (label: string, path: string) => string;
}

function writer(locale: Locale, absolute: Absolute): Writer {
  const href = (value: string) => {
    const resolved = publicHref(locale, value);
    return resolved.startsWith("/") ? absolute(resolved) : resolved;
  };
  return {
    locale,
    t: LABELS[locale],
    absolute,
    href,
    rich: (value) => richTextToMarkdown(value, href),
    link: (label, path) => `[${label}](${absolute(path)})`,
  };
}

async function collectionIndex(
  key: StaticPageKey,
  w: Writer,
): Promise<string | null> {
  const { locale } = w;
  switch (key) {
    case "experiences": {
      const docs = await content.listExperiences(locale);
      return list(
        docs.map((doc) => {
          const path = localizedPath(locale, "/experiences/[slug]", {
            slug: doc.slug,
          });
          return `${w.link(doc.title, path)}: ${doc.excerpt}`;
        }),
      );
    }
    case "blog": {
      const docs = await content.listPosts(locale);
      return list(
        docs.map((doc) => {
          const path = localizedPath(locale, "/blog/[slug]", {
            slug: doc.slug,
          });
          return `${w.link(doc.title, path)} (${doc.publishedAt.slice(0, 10)}): ${doc.excerpt}`;
        }),
      );
    }
    case "events": {
      const docs = await content.listEvents(locale);
      return list(
        docs.map((doc) => {
          const path = localizedPath(locale, "/events/[slug]", {
            slug: doc.slug,
          });
          return `${w.link(doc.title, path)} (${doc.startsAt.slice(0, 10)}, ${doc.place})`;
        }),
      );
    }
    case "committees": {
      const committees = await content.listCommittees(locale);
      return committees
        .map((committee) => {
          const facts = [
            `**${w.t.universities}:** ${committee.universities.join(", ")}`,
          ];
          if (committee.email) {
            facts.push(`**${w.t.email}:** ${committee.email}`);
          }
          if (committee.website) {
            facts.push(`**${w.t.website}:** ${committee.website}`);
          }
          return `## ${committee.name} (${committee.city})\n\n${list(facts)}`;
        })
        .join("\n\n");
    }
    default:
      return null;
  }
}

async function pageAppendix(
  key: StaticPageKey,
  w: Writer,
): Promise<string | null> {
  const { locale, t } = w;
  if (key === "faq") {
    const faqs = await content.listFaqs(locale);
    const categories = ["students", "companies", "universities"] as const;
    return categories
      .map((category) => {
        const items = faqs.filter((faq) => faq.category === category);
        if (items.length === 0) return "";
        const answers = items
          .map((faq) => `### ${faq.question}\n\n${w.rich(faq.answer)}`)
          .join("\n\n");
        return `## ${t.faqCategories[category]}\n\n${answers}`;
      })
      .filter(Boolean)
      .join("\n\n");
  }
  if (key === "contact") {
    const settings = await content.getSiteSettings(locale);
    const address = [
      ...settings.address.lines,
      `${settings.address.postalCode} ${settings.address.city}`,
    ].join(", ");
    const socials = settings.socials
      .map((social) => `[${social.handle}](${social.url})`)
      .join(", ");
    return list([
      `**${t.email}:** ${settings.email}`,
      `**${t.address}:** ${address}`,
      `**${t.follow}:** ${socials}`,
    ]);
  }
  return null;
}

async function staticBody(key: StaticPageKey, w: Writer): Promise<string[]> {
  const page = await content.getStaticPage(key, w.locale);
  const sections = page.sections.map(
    (section) => `## ${section.heading}\n\n${w.rich(section.body)}`,
  );
  const cta = page.cta ? `[${page.cta.label}](${w.href(page.cta.href)})` : "";
  const [index, appendix] = await Promise.all([
    collectionIndex(key, w),
    pageAppendix(key, w),
  ]);
  return [index ?? "", ...sections, appendix ?? "", cta];
}

async function homeBody(w: Writer): Promise<string[]> {
  const home = await content.getHomePage(w.locale);
  const facts = list(
    home.facts.map(
      (fact) =>
        `**${fact.value}**: ${fact.label} ([${fact.source.name}](${fact.source.url}))`,
    ),
  );
  const audiences = list(
    home.audiences.map(
      (audience) =>
        `[${audience.title}](${w.href(audience.href)}): ${audience.summary}`,
    ),
  );
  const steps = home.exchange.steps
    .map((step, index) => `${index + 1}. **${step.title}.** ${step.body}`)
    .join("\n");
  return [
    `[${home.hero.primary.label}](${w.href(home.hero.primary.href)})`,
    facts,
    `## ${w.t.whoFor}\n\n${audiences}`,
    `## ${home.exchange.title}\n\n${home.exchange.lead}\n\n${steps}`,
    `## ${home.network.title}\n\n${home.network.lead}\n\n[${home.network.cta.label}](${w.href(home.network.cta.href)})`,
    `## ${home.cta.title}\n\n${home.cta.lead}\n\n[${home.cta.primary.label}](${w.href(home.cta.primary.href)})`,
  ];
}

async function bodyFor(page: ResolvedPage, w: Writer): Promise<string[]> {
  const { locale, t } = w;
  const slug = page.match.params.slug ?? "";

  switch (page.kind) {
    case "home":
      return homeBody(w);
    case "page":
      return staticBody(page.match.route.slice(1) as StaticPageKey, w);
    case "experience": {
      const doc = await content.getExperience(locale, slug);
      if (!doc) return [];
      const source = doc.source
        ? `${t.source} [${doc.source.name}](${doc.source.url}).`
        : "";
      return [
        `> ${doc.quote}\n>\n> ${doc.person}, ${doc.role}`,
        w.rich(doc.body),
        source,
      ];
    }
    case "post": {
      const doc = await content.getPost(locale, slug);
      if (!doc) return [];
      return [`_${doc.publishedAt.slice(0, 10)}_`, w.rich(doc.body)];
    }
    case "event": {
      const doc = await content.getEvent(locale, slug);
      if (!doc) return [];
      const facts = [
        `**${t.date}:** ${doc.startsAt}${doc.endsAt ? ` / ${doc.endsAt}` : ""}`,
        `**${t.place}:** ${[doc.place, doc.city].filter(Boolean).join(", ")}`,
      ];
      if (doc.registrationUrl) {
        facts.push(`**${t.register}:** ${doc.registrationUrl}`);
      }
      return [list(facts), w.rich(doc.body)];
    }
  }
}

/**
 * The markdown document for a route, or null when the page does not exist.
 * Starts with the title and description and ends with links to the page's
 * other languages.
 */
export async function renderMarkdown(
  match: RouteMatch,
  absolute: Absolute,
): Promise<string | null> {
  const page = await resolvePage(match);
  if (!page) return null;

  const w = writer(match.locale, absolute);
  const parts = [
    `# ${page.title}`,
    page.description,
    ...(await bodyFor(page, w)),
  ];

  const others = locales.flatMap((other) => {
    const path = page.alternates[other];
    return other !== match.locale && path
      ? [`[${LABELS[other].language}](${absolute(`${path}.md`)})`]
      : [];
  });
  if (others.length > 0) {
    parts.push(`---\n\n${w.t.otherLanguages}: ${others.join(", ")}`);
  }
  return `${parts.filter(Boolean).join("\n\n")}\n`;
}
