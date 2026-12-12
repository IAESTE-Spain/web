/**
 * The markdown of a committee's page: its hero's button, then each section
 * the committee picked, in order, with the same texts the HTML page shows.
 */
import type { Writer } from "./render";
import type {
  CallToAction,
  CommitteeSection,
  CommitteeSite,
  CommitteeSitePage,
  Fact,
} from "@/lib/content";
import { exchangeSteps } from "@/lib/home-steps";
import ca from "../../../messages/ca.json";
import en from "../../../messages/en.json";
import es from "../../../messages/es.json";

const MESSAGES = { es, en, ca };

/** A list item with a title, its text's own bullets and paragraphs nested under it. */
export function titledItem(title: string, text = "", marker = "- "): string {
  const separator = text.startsWith("- ") ? "\n" : " ";
  return `${marker}${title}${text ? separator + text : ""}`.replace(
    /\n(?=.)/g,
    `\n${" ".repeat(marker.length)}`,
  );
}

export const list = (items: string[]) =>
  items.map((item) => `- ${item}`).join("\n");

export const factsMarkdown = (facts: Fact[]) =>
  list(facts.map((fact) => `**${fact.value}** ${fact.label}`));

export const linkMarkdown = (cta: CallToAction | undefined, w: Writer) =>
  cta ? `[${cta.label}](${w.href(cta.href)})` : "";

const block = (...parts: (string | undefined)[]) =>
  parts.filter(Boolean).join("\n\n");

async function sectionMarkdown(
  section: CommitteeSection,
  site: CommitteeSite,
  w: Writer,
): Promise<string> {
  const copy = MESSAGES[w.locale];
  const { committee, join } = site;
  const joinLink = {
    label: copy.Committee.joinCta,
    href: "/get-involved",
  };

  switch (section.kind) {
    case "figures":
      return block(
        `## ${section.heading ?? copy.Committee.figures.replace("{name}", committee.name)}`,
        factsMarkdown(section.facts),
      );
    // Listed in full on their own pages, which the markdown index links.
    case "upcomingEvents":
    case "latestPosts":
    case "experiences":
      return "";
    case "team": {
      const members = await w.content.listTeam(w.locale);
      if (members.length === 0) return "";
      return block(
        `## ${section.heading ?? copy.Common.team}`,
        section.intro,
        list(
          members.map((member) =>
            [`**${member.name}**`, member.role].filter(Boolean).join(", "),
          ),
        ),
      );
    }
    case "contact":
      return block(
        `## ${section.heading ?? copy.Committee.contactTitle}`,
        list(
          [
            committee.universities.length > 0
              ? `**${w.t.universities}:** ${committee.universities.join(", ")}`
              : "",
            committee.email ? `**${w.t.email}:** ${committee.email}` : "",
            committee.website ? `**${w.t.website}:** ${committee.website}` : "",
            committee.socials.length > 0
              ? `**${w.t.follow}:** ${committee.socials
                  .map((social) => `[${social.handle}](${social.url})`)
                  .join(", ")}`
              : "",
          ].filter(Boolean),
        ),
      );
    case "joinForm":
      return block(
        `## ${section.heading ?? copy.Committee.formTitle}`,
        section.intro ??
          copy.Committee.formLead.replace("{name}", committee.name),
      );
    case "companyForm":
      return block(
        `## ${section.heading ?? copy.OrganisationForm.title}`,
        section.intro ?? copy.OrganisationForm.lead,
        committee.email
          ? `${copy.OrganisationForm.orEmail} ${committee.email}`
          : "",
      );
    case "faq":
      return block(
        `## ${section.heading ?? copy.Committee.faq}`,
        section.questions
          .map((item) => `### ${item.question}\n\n${w.rich(item.answer)}`)
          .join("\n\n"),
      );
    case "exchange":
      return block(
        `## ${section.heading}`,
        section.intro,
        exchangeSteps(w.locale)
          .map(
            (step, index) =>
              `${String(index + 1)}. **${step.title}.** ${step.body}`,
          )
          .join("\n"),
        linkMarkdown(section.link, w),
      );
    case "ctaBand": {
      // Without a heading, the closing ask to join, as the page draws it.
      if (section.heading === undefined) {
        return block(
          `## ${join.hero.title}`,
          join.hero.lead,
          linkMarkdown(joinLink, w),
        );
      }
      return block(
        `## ${section.heading}`,
        section.body,
        linkMarkdown(section.button ?? joinLink, w),
      );
    }
    case "cards":
      return block(
        section.heading ? `## ${section.heading}` : "",
        section.intro,
        section.items
          .map((item) => titledItem(`**${item.title}.**`, item.description))
          .join("\n"),
      );
    case "imageText":
      return block(
        section.heading ? `## ${section.heading}` : "",
        w.rich(section.body),
        linkMarkdown(section.link, w),
      );
    case "carousel":
      return block(
        section.heading ? `## ${section.heading}` : "",
        section.intro,
        list(section.images.map((image) => image.caption ?? image.alt)),
      );
    case "logos":
      return block(
        section.heading ? `## ${section.heading}` : "",
        section.intro,
        list(
          section.logos.map((logo) =>
            logo.href ? `[${logo.alt}](${logo.href})` : logo.alt,
          ),
        ),
      );
    case "quote": {
      const who = [section.name, section.role].filter(Boolean).join(", ");
      return who ? `> ${section.quote}\n>\n> ${who}` : `> ${section.quote}`;
    }
    default: {
      const unknown: never = section;
      return unknown;
    }
  }
}

/** The body of home, about, join or a committee page of `site`. */
export async function sectionsMarkdown(
  page: CommitteeSitePage,
  site: CommitteeSite,
  w: Writer,
): Promise<string[]> {
  const sections = await Promise.all(
    page.sections.map((section) => sectionMarkdown(section, site, w)),
  );
  return [linkMarkdown(page.hero.primary, w), ...sections];
}
