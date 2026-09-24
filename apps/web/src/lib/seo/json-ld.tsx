import type {
  EventItem,
  Experience,
  FaqItem,
  Post,
  RichText,
  SiteSettings,
} from "@/lib/content";
import { absoluteUrl, SITE_NAME } from "@/lib/site";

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

export function organizationJsonLd(settings: SiteSettings): Thing {
  return {
    "@context": "https://schema.org",
    "@type": "NGO",
    "@id": absoluteUrl("/#organization"),
    name: SITE_NAME,
    alternateName: ["IAESTE España", "IAESTE Spain"],
    url: absoluteUrl("/"),
    logo: absoluteUrl("/brand/lockup-navy.svg"),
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
    sameAs: settings.socials.map((social) => social.url),
  };
}

export function articleJsonLd(
  doc: Post | Experience,
  path: string,
  locale: string,
): Thing {
  const image = "person" in doc ? doc.photo : doc.cover;
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: doc.title,
    description: doc.excerpt,
    inLanguage: locale,
    datePublished: doc.publishedAt,
    dateModified: doc.updatedAt,
    mainEntityOfPage: absoluteUrl(path),
    ...(image ? { image: absoluteUrl(image.url) } : {}),
    author:
      "person" in doc
        ? { "@type": "Person", name: doc.person }
        : { "@id": absoluteUrl("/#organization") },
    publisher: { "@id": absoluteUrl("/#organization") },
  };
}

export function eventJsonLd(
  event: EventItem,
  path: string,
  locale: string,
): Thing {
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
      ? { "@type": "VirtualLocation", url: absoluteUrl(path) }
      : {
          "@type": "Place",
          name: event.place,
          address: {
            "@type": "PostalAddress",
            addressLocality: event.city,
            addressCountry: "ES",
          },
        },
    url: absoluteUrl(path),
    ...(event.cover ? { image: absoluteUrl(event.cover.url) } : {}),
    organizer: { "@id": absoluteUrl("/#organization") },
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
