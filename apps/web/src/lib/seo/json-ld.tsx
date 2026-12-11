import type { Locale } from "@iaeste/validators/locale";
import type { SiteKey } from "@iaeste/validators/site";

import type {
  EventItem,
  Experience,
  FaqItem,
  Post,
  RichText,
  SiteSettings,
} from "@/lib/content";
import type { Site } from "@/lib/sites/registry";
import { absoluteUrl } from "@/lib/site";
import { SITE_AUTHOR } from "@/lib/site-author";
import { SITE_NAMES } from "@/lib/site-name";

type Thing = Record<string, unknown>;

/** Renders structured data. `<` is escaped so content cannot close the tag. */
export function JsonLd({ data }: { data: Thing | Thing[] }) {
  return (
    <script
      type="application/ld+json"
      // Serialised JSON with `<` escaped; no HTML from content reaches here.
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, "\\u003c"),
      }}
    />
  );
}

export function plainText(value: RichText): string {
  return value
    .map((block) => {
      switch (block.type) {
        case "paragraph":
          return block.children.map((child) => child.text).join("");
        case "heading":
        case "quote":
          return block.text;
        case "list":
          return block.items
            .map((item) => item.map((child) => child.text).join(""))
            .join(" ");
        case "image":
          return block.caption ?? "";
        case "rule":
          return "";
      }
    })
    .filter(Boolean)
    .join("\n\n");
}

/**
 * The organisation behind a site. A committee is its own NGO, part of
 * IAESTE Spain, which is in turn part of IAESTE.
 */
export function organizationJsonLd(
  settings: SiteSettings,
  site: Site,
  locale: Locale,
): Thing {
  const url = (path: string) => absoluteUrl(path, site.key);
  const contact = {
    ...(settings.emails.general ? { email: settings.emails.general } : {}),
    ...(settings.description ? { description: settings.description } : {}),
    sameAs: settings.socials.map((social) => social.url),
  };
  if (site.kind === "committee") {
    return {
      "@context": "https://schema.org",
      "@type": "NGO",
      "@id": url("/#organization"),
      name: site.name,
      url: url("/"),
      logo: absoluteUrl("/brand/lockup-navy.svg"),
      ...contact,
      parentOrganization: {
        "@type": "NGO",
        "@id": absoluteUrl("/#organization"),
        name: SITE_NAMES[locale],
        url: absoluteUrl("/"),
      },
    };
  }
  return {
    "@context": "https://schema.org",
    "@type": "NGO",
    "@id": url("/#organization"),
    name: SITE_NAMES[locale],
    alternateName: Object.values(SITE_NAMES),
    url: url("/"),
    logo: url("/brand/lockup-navy.svg"),
    ...(settings.emails.general ? { email: settings.emails.general } : {}),
    ...(settings.description ? { description: settings.description } : {}),
    ...(settings.office?.lines.length
      ? {
          address: {
            "@type": "PostalAddress",
            streetAddress: settings.office.lines.join(", "),
            addressCountry: "ES",
          },
        }
      : {}),
    parentOrganization: {
      "@type": "Organization",
      name: "IAESTE",
      url: "https://iaeste.org",
    },
    sameAs: contact.sameAs,
  };
}

/**
 * The site itself: published by its organisation, built by its author. The
 * `creator` is a condition of the licence: see LICENSE-ADDITIONAL-TERMS.md.
 */
export function websiteJsonLd(site: Site, locale: Locale): Thing {
  const url = (path: string) => absoluteUrl(path, site.key);
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": url("/#website"),
    name: site.kind === "committee" ? site.name : SITE_NAMES[locale],
    url: url("/"),
    publisher: { "@id": url("/#organization") },
    creator: {
      "@type": "Person",
      "@id": SITE_AUTHOR.id,
      name: SITE_AUTHOR.name,
      url: SITE_AUTHOR.url,
      sameAs: SITE_AUTHOR.sameAs,
    },
  };
}

export function articleJsonLd(
  doc: Post | Experience,
  path: string,
  locale: string,
  site: SiteKey,
): Thing {
  const url = (target: string) => absoluteUrl(target, site);
  const image = "person" in doc ? doc.photo : doc.cover;
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: doc.title,
    description: doc.excerpt,
    inLanguage: locale,
    datePublished: doc.publishedAt,
    dateModified: doc.updatedAt,
    mainEntityOfPage: url(path),
    ...(image ? { image: url(image.url) } : {}),
    author:
      "person" in doc
        ? { "@type": "Person", name: doc.person }
        : { "@id": url("/#organization") },
    publisher: { "@id": url("/#organization") },
  };
}

export function eventJsonLd(
  event: EventItem,
  path: string,
  locale: string,
  site: SiteKey,
): Thing {
  const url = (target: string) => absoluteUrl(target, site);
  return {
    "@context": "https://schema.org",
    "@type": "Event",
    name: event.title,
    description: event.excerpt,
    inLanguage: locale,
    startDate: event.startsAt,
    ...(event.endsAt ? { endDate: event.endsAt } : {}),
    eventStatus: "https://schema.org/EventScheduled",
    eventAttendanceMode: event.online
      ? "https://schema.org/OnlineEventAttendanceMode"
      : "https://schema.org/OfflineEventAttendanceMode",
    location: event.online
      ? { "@type": "VirtualLocation", url: url(path) }
      : {
          "@type": "Place",
          name: event.place,
          address: {
            "@type": "PostalAddress",
            addressLocality: event.city,
            addressCountry: "ES",
          },
        },
    url: url(path),
    ...(event.cover ? { image: url(event.cover.url) } : {}),
    organizer: { "@id": url("/#organization") },
  };
}

export function faqJsonLd(items: FaqItem[]): Thing {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: plainText(item.answer) },
    })),
  };
}
