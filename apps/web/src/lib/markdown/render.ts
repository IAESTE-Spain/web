/**
 * Builds the markdown version of a page from the content layer, the same data
 * the HTML page renders. Nothing here scrapes HTML.
 */
import type { Locale } from "@iaeste/validators/locale";
import type { SiteKey } from "@iaeste/validators/site";
import { locales } from "@iaeste/validators/locale";
import { NATIONAL_SITE } from "@iaeste/validators/site";

import type { AppPathname } from "@/i18n/routing";
import type {
  ContactCard,
  ContentSource,
  PageSection,
  Person,
  RichText,
  StaticPageKey,
} from "@/lib/content";
import type { ResolvedPage } from "@/lib/pages";
import type { RouteMatch } from "@/lib/routes";
import { timeZone } from "@/i18n/routing";
import { contentFor } from "@/lib/content";
import { exchangeSteps } from "@/lib/home-steps";
import { resolvePage } from "@/lib/pages";
import { localizedPath, publicHref } from "@/lib/routes";
import { markdownPath } from "./negotiate";
import { richTextToMarkdown } from "./rich-text";
import {
  factsMarkdown,
  linkMarkdown,
  list,
  sectionsMarkdown,
  titledItem,
} from "./sections";

/** The day of an instant in Spain as YYYY-MM-DD, the way Swedish writes dates. */
const day = (iso: string) =>
  new Date(iso).toLocaleDateString("sv-SE", { timeZone });

const LABELS = {
  es: {
    language: "Español",
    date: "Fecha",
    place: "Lugar",
    register: "Inscripción",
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
      general: "General",
    },
  },
  en: {
    language: "English",
    date: "Date",
    place: "Place",
    register: "Registration",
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
      general: "General",
    },
  },
  ca: {
    language: "Català",
    date: "Data",
    place: "Lloc",
    register: "Inscripció",
    whoFor: "Per a qui",
    universities: "Universitats",
    website: "Web",
    email: "Correu",
    address: "Adreça",
    follow: "Xarxes socials",
    otherLanguages: "Altres idiomes",
    faqCategories: {
      students: "Estudiants",
      companies: "Empreses",
      universities: "Universitats",
      general: "General",
    },
  },
} as const;

/** Turns a root-relative path into an absolute URL. */
export type Absolute = (path: string) => string;

export interface Writer {
  locale: Locale;
  content: ContentSource;
  t: (typeof LABELS)[Locale];
  absolute: Absolute;
  href: (value: string) => string;
  rich: (value: RichText) => string;
  link: (label: string, path: string) => string;
}

function writer(
  locale: Locale,
  absolute: Absolute,
  content: ContentSource,
): Writer {
  const href = (value: string) => {
    const resolved = publicHref(locale, value);
    return resolved.startsWith("/") ? absolute(resolved) : resolved;
  };
  return {
    locale,
    content,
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
      const docs = await w.content.listExperiences(locale);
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
      const docs = await w.content.listPosts(locale);
      return list(
        docs.map((doc) => {
          const path = localizedPath(locale, "/blog/[slug]", {
            slug: doc.slug,
          });
          return `${w.link(doc.title, path)} (${day(doc.publishedAt)}): ${doc.excerpt}`;
        }),
      );
    }
    case "events": {
      const docs = await w.content.listEvents(locale);
      return list(
        docs.map((doc) => {
          const path = localizedPath(locale, "/events/[slug]", {
            slug: doc.slug,
          });
          return `${w.link(doc.title, path)} (${day(doc.startsAt)}, ${doc.place})`;
        }),
      );
    }
    case "committees": {
      const committees = await w.content.listCommittees(locale);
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
    const faqs = await w.content.listFaqs(locale);
    const categories = [
      "students",
      "companies",
      "universities",
      "general",
    ] as const;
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
    const [settings, page] = await Promise.all([
      w.content.getSiteSettings(locale),
      w.content.getStaticPage("contact", locale),
    ]);
    const socials = settings.socials
      .map((social) => `[${social.handle}](${social.url})`)
      .join(", ");
    const channels = (page.channels ?? []).map(
      (channel) => `**${channel.label}:** ${channel.email}`,
    );
    return list(
      [
        ...(channels.length > 0
          ? channels
          : [`**${t.email}:** ${settings.emails.general}`]),
        settings.office?.lines.length
          ? `**${t.address}:** ${settings.office.lines.join(", ")}`
          : "",
        socials ? `**${t.follow}:** ${socials}` : "",
      ].filter(Boolean),
    );
  }
  return null;
}

function personLine(person: Person): string {
  return [`**${person.name}**`, person.role, person.phone, person.email]
    .filter(Boolean)
    .join(" · ");
}

/** A contact's details, then their text, as the first item of their section. */
function contactItem(contact: ContactCard): string {
  const details = personLine(contact);
  const text = [contact.title ? details : "", contact.description]
    .filter(Boolean)
    .join("\n\n");
  return titledItem(contact.title ? `**${contact.title}.**` : details, text);
}

function sectionBody(section: PageSection, w: Writer): string {
  switch (section.kind) {
    case "list":
      return [
        ...(section.contact ? [contactItem(section.contact)] : []),
        ...section.items.map((item, index) => {
          const lead =
            section.style === "timeline" && item.label
              ? `**${item.label}:** ${item.title}.`
              : `**${item.title}.**`;
          const marker =
            section.style === "steps" ? `${String(index + 1)}. ` : "- ";
          return titledItem(lead, item.description, marker);
        }),
      ].join("\n");
    case "logos":
      return list(section.logos.map((logo) => logo.alt).filter(Boolean));
    case "people":
      return list(section.people.map(personLine));
    case "schedule":
      return section.days
        .map(
          (day) =>
            `### ${day.day}\n\n${list(
              day.slots.map(
                (slot) =>
                  `**${slot.time}:** ${slot.title.replace(/\s*\n\s*/g, " ")}`,
              ),
            )}`,
        )
        .join("\n\n");
    default:
      return w.rich(section.body);
  }
}

function sectionMarkdown(section: PageSection, w: Writer): string {
  return [
    section.heading ? `## ${section.heading}` : "",
    section.intro ?? "",
    sectionBody(section, w),
  ]
    .filter(Boolean)
    .join("\n\n");
}

async function staticBody(key: StaticPageKey, w: Writer): Promise<string[]> {
  const page = await w.content.getStaticPage(key, w.locale);
  const sections = page.sections.map((section) => sectionMarkdown(section, w));
  const cta = linkMarkdown(page.cta, w);
  const facts = page.facts?.length ? factsMarkdown(page.facts) : "";
  const closing = page.closing
    ? [
        `## ${page.closing.title}`,
        page.closing.lead ?? "",
        linkMarkdown(page.closing.primary, w),
      ]
        .filter(Boolean)
        .join("\n\n")
    : "";
  const [index, appendix] = await Promise.all([
    collectionIndex(key, w),
    pageAppendix(key, w),
  ]);
  return [
    index ?? "",
    page.notice ?? "",
    ...sections,
    facts,
    appendix ?? "",
    cta,
    closing,
  ];
}

async function homeBody(w: Writer): Promise<string[]> {
  const home = await w.content.getHomePage(w.locale);
  const audiences = list(
    home.audiences.items.map(
      (audience) =>
        `[${audience.title}](${w.href(audience.href)}): ${audience.summary}`,
    ),
  );
  const section = (
    heading: string | undefined,
    ...parts: (string | undefined)[]
  ) =>
    heading ? [`## ${heading}`, ...parts].filter(Boolean).join("\n\n") : "";
  const steps = exchangeSteps(w.locale)
    .map(
      (step, index) => `${String(index + 1)}. **${step.title}.** ${step.body}`,
    )
    .join("\n");
  return [
    linkMarkdown(home.hero.primary, w),
    home.facts.length > 0 ? factsMarkdown(home.facts) : "",
    home.audiences.items.length > 0
      ? `## ${home.audiences.title ?? w.t.whoFor}\n\n${audiences}`
      : "",
    section(
      home.about?.title,
      home.about?.lead,
      steps,
      linkMarkdown(home.about?.link, w),
    ),
    section(
      home.network?.title,
      home.network?.lead,
      linkMarkdown(home.network?.cta, w),
    ),
    section(
      home.cta?.title,
      home.cta?.lead,
      linkMarkdown(home.cta?.primary, w),
    ),
  ];
}

/** The pages a committee's site builds from sections. */
const COMMITTEE_PAGES: Partial<Record<AppPathname, "home" | "about" | "join">> =
  { "/": "home", "/about": "about", "/get-involved": "join" };

/** The body of a page built from a committee's sections; null for others. */
async function committeeBody(
  page: ResolvedPage,
  w: Writer,
): Promise<string[] | null> {
  const { route, params } = page.match;
  const key = COMMITTEE_PAGES[route];
  if (!key && route !== "/[slug]") return null;
  const site = await w.content.getCommitteeSite(w.locale);
  if (!site) return null;
  const own = key
    ? site[key]
    : await w.content.getCommitteePage(w.locale, params.slug ?? "");
  return own ? sectionsMarkdown(own, site, w) : [];
}

async function bodyFor(page: ResolvedPage, w: Writer): Promise<string[]> {
  const committee = await committeeBody(page, w);
  if (committee) return committee;

  const { locale, t } = w;
  const slug = page.match.params.slug ?? "";

  switch (page.kind) {
    case "home":
      return homeBody(w);
    case "page":
      return staticBody(page.match.route.slice(1) as StaticPageKey, w);
    case "experience": {
      const doc = await w.content.getExperience(locale, slug);
      if (!doc) return [];
      return [
        `> ${doc.quote}\n>\n> ${[doc.person, doc.role ?? doc.degree].filter(Boolean).join(", ")}`,
        w.rich(doc.body),
      ];
    }
    case "post": {
      const doc = await w.content.getPost(locale, slug);
      if (!doc) return [];
      return [`_${day(doc.publishedAt)}_`, w.rich(doc.body)];
    }
    case "event": {
      const doc = await w.content.getEvent(locale, slug);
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
  site: SiteKey,
): Promise<string | null> {
  const page = await resolvePage(match, site);
  if (!page) return null;

  const w = writer(match.locale, absolute, contentFor(site));
  return documentMarkdown(page, await bodyFor(page, w), w);
}

/** The markdown document for a fixed page that has no route of its own. */
export async function renderStaticPage(
  key: StaticPageKey,
  page: DocumentHead,
  locale: Locale,
  absolute: Absolute,
): Promise<string> {
  const w = writer(locale, absolute, contentFor(NATIONAL_SITE));
  return documentMarkdown(page, await staticBody(key, w), w);
}

type DocumentHead = Pick<ResolvedPage, "title" | "description" | "alternates">;

function documentMarkdown(
  page: DocumentHead,
  body: string[],
  w: Writer,
): string {
  const parts = [`# ${page.title}`, page.description, ...body];

  const others = locales.flatMap((other) => {
    const path = page.alternates[other];
    return other !== w.locale && path
      ? [`[${LABELS[other].language}](${w.absolute(markdownPath(path))})`]
      : [];
  });
  if (others.length > 0) {
    parts.push(`---\n\n${w.t.otherLanguages}: ${others.join(", ")}`);
  }
  return `${parts.filter(Boolean).join("\n\n")}\n`;
}
