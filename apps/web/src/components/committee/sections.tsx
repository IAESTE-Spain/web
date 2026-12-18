import type { ReactNode } from "react";
import { Fragment } from "react";
import { getTranslations } from "next-intl/server";

import type { Locale } from "@iaeste/validators/locale";

import type { BandTone } from "./blocks";
import type {
  Committee,
  CommitteeSection,
  CommitteeSite,
  ContentSource,
  EventItem,
  Experience,
  Post,
  TeamMember,
} from "@/lib/content";
import { isUpcoming } from "@/lib/content/sort";
import { FactList } from "../content/fact-list";
import { FaqList } from "../content/faq-list";
import { Exchange } from "../home/exchange";
import { ExperiencesRail } from "../home/experiences-rail";
import { LatestPosts, UpcomingEvents } from "../home/latest";
import { FormSection, LeadSection } from "../leads/lead-section";
import { OrganisationForm } from "../leads/organisation-form";
import { CtaBand } from "../sections/cta-band";
import { ListBody, LogosBody } from "../sections/page-sections";
import { Section, SectionHeading } from "../sections/section";
import { TeamSection } from "../sections/team-section";
import { Carousel, ImageText, Quote } from "./blocks";
import { CommitteeContact } from "./contact";

/**
 * Where each form section sits on the page, for buttons that jump to it.
 * A page holds at most one of each, so the ids never repeat.
 */
export const formAnchor = { joinForm: "info", companyForm: "company-info" };

/** A section with the documents it lists, fetched only when it is on the page. */
interface Loaded {
  section: CommitteeSection;
  events?: EventItem[];
  posts?: Post[];
  experiences?: Experience[];
  members?: TeamMember[];
  committees?: Committee[];
}

/** The documents behind a section; null when it would show nothing. */
async function load(
  section: CommitteeSection,
  content: ContentSource,
  locale: Locale,
): Promise<Loaded | null> {
  switch (section.kind) {
    case "upcomingEvents": {
      const events = (await content.listEvents(locale, { limit: 3 })).filter(
        (event) => isUpcoming(event),
      );
      return events.length > 0 ? { section, events } : null;
    }
    case "latestPosts": {
      const posts = await content.listPosts(locale, { limit: 3 });
      return posts.length > 0 ? { section, posts } : null;
    }
    case "experiences": {
      // Featured experiences lead; without any, the latest ones.
      const featured = await content.listExperiences(locale, {
        kind: "internship",
        featured: true,
        limit: 3,
      });
      const experiences =
        featured.length > 0
          ? featured
          : await content.listExperiences(locale, {
              kind: "internship",
              limit: 3,
            });
      return experiences.length > 0 ? { section, experiences } : null;
    }
    case "team": {
      const members = await content.listTeam(locale);
      return members.length > 0 ? { section, members } : null;
    }
    case "joinForm":
      return { section, committees: await content.listCommittees(locale) };
    default:
      return { section };
  }
}

/** Sections drawn on a navy band rather than on paper. */
function isNight(section: CommitteeSection): boolean {
  switch (section.kind) {
    case "experiences":
    case "joinForm":
    case "companyForm":
    case "ctaBand":
      return true;
    case "imageText":
    case "carousel":
    case "quote":
      return section.tone === "navy";
    default:
      return false;
  }
}

/**
 * Background per section: light sections alternate paper and paper-deep,
 * and a navy band starts the alternation again on paper.
 */
function tones(sections: CommitteeSection[]): BandTone[] {
  let previous: BandTone = "navy";
  return sections.map((section) => {
    previous = isNight(section)
      ? "navy"
      : previous === "paper"
        ? "paper-deep"
        : "paper";
    return previous;
  });
}

/** A heading in the left column and the content on the right, as on fixed pages. */
function Split({
  tone,
  heading,
  intro,
  headingId,
  children,
}: {
  tone: "paper" | "paper-deep";
  heading?: string;
  intro?: string;
  headingId: string;
  children: ReactNode;
}) {
  return (
    <Section tone={tone} aria-labelledby={heading ? headingId : undefined}>
      {heading ? (
        <div className="grid gap-8 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] md:gap-12">
          <SectionHeading
            id={headingId}
            title={heading}
            lead={intro}
            size="sm"
            className="md:sticky md:top-[calc(var(--header-height)+2rem)] md:max-w-md md:self-start"
          />
          <div>{children}</div>
        </div>
      ) : (
        children
      )}
    </Section>
  );
}

/**
 * The sections a committee picked for a page, in its order. Sections with
 * nothing to show are left out, and the documents a section lists are
 * fetched only when the section is on the page.
 */
export async function SectionList({
  sections,
  site,
  content,
  locale,
}: {
  sections: CommitteeSection[];
  site: CommitteeSite;
  content: ContentSource;
  locale: Locale;
}) {
  const [t, loaded] = await Promise.all([
    getTranslations({ locale }),
    Promise.all(sections.map((section) => load(section, content, locale))),
  ]);
  const shown = loaded.filter((entry) => entry !== null);
  const backgrounds = tones(shown.map((entry) => entry.section));
  const { committee, join } = site;
  const joinLink = { label: t("Committee.joinCta"), href: "/get-involved" };

  function render({ section, ...data }: Loaded, index: number): ReactNode {
    const tone = backgrounds[index] ?? "paper";
    const light = tone === "navy" ? "paper" : tone;
    const headingId = `section-${section.id}`;

    switch (section.kind) {
      case "figures":
        return (
          <FactList
            // Right under the hero the figures are the slim strip.
            variant={index === 0 ? "strip" : "section"}
            facts={section.facts}
            locale={locale}
            title={
              section.heading ??
              t("Committee.figures", { name: committee.name })
            }
            tone={light}
            headingId={headingId}
          />
        );
      case "upcomingEvents":
        return (
          <UpcomingEvents
            events={data.events ?? []}
            locale={locale}
            tone={light}
            title={section.heading}
            headingId={headingId}
          />
        );
      case "latestPosts":
        return (
          <LatestPosts
            posts={data.posts ?? []}
            locale={locale}
            tone={light}
            title={section.heading}
            headingId={headingId}
          />
        );
      case "experiences":
        return (
          <ExperiencesRail
            intro={{
              title: section.heading ?? t("Nav.experiences"),
              lead: section.intro,
            }}
            experiences={data.experiences ?? []}
            locale={locale}
            headingId={headingId}
          />
        );
      case "team":
        return (
          <TeamSection
            title={section.heading ?? t("Common.team")}
            lead={section.intro}
            members={data.members ?? []}
            tone={light}
            headingId={headingId}
          />
        );
      case "contact":
        return (
          <CommitteeContact
            committee={committee}
            locale={locale}
            tone={light}
            title={section.heading}
            headingId={headingId}
          />
        );
      case "joinForm":
        return (
          <LeadSection
            title={section.heading ?? t("Committee.formTitle")}
            lead={
              section.intro ?? t("Committee.formLead", { name: committee.name })
            }
            committees={data.committees ?? []}
            initialUniversity={
              committee.universities.length === 1
                ? committee.universities[0]
                : undefined
            }
            locale={locale}
          />
        );
      case "companyForm":
        return (
          <FormSection
            id={formAnchor.companyForm}
            title={section.heading ?? t("OrganisationForm.title")}
            lead={section.intro ?? t("OrganisationForm.lead")}
            aside={
              committee.email ? (
                <p className="mt-6 text-white/85">
                  {t("OrganisationForm.orEmail")}{" "}
                  <a
                    href={`mailto:${committee.email}`}
                    className="font-semibold text-white underline underline-offset-4"
                  >
                    {committee.email}
                  </a>
                </p>
              ) : undefined
            }
          >
            <OrganisationForm interest="company" committee={committee.slug} />
          </FormSection>
        );
      case "faq":
        return (
          <Split
            tone={light}
            heading={section.heading ?? t("Committee.faq")}
            headingId={headingId}
          >
            <FaqList items={section.questions} />
          </Split>
        );
      case "exchange":
        return (
          <Exchange
            exchange={{
              title: section.heading,
              lead: section.intro,
              link: section.link,
            }}
            locale={locale}
            tone={light}
            headingId={headingId}
          />
        );
      case "ctaBand": {
        // Without a heading, the closing ask to join, in the join page's words.
        const own = section.heading !== undefined;
        return (
          <CtaBand
            id={headingId}
            title={section.heading ?? join.hero.title}
            lead={own ? section.body : join.hero.lead}
            image={section.image ?? (own ? undefined : join.hero.image)}
            primary={(own ? section.button : undefined) ?? joinLink}
          />
        );
      }
      case "cards":
        return (
          <Split
            tone={light}
            heading={section.heading}
            intro={section.intro}
            headingId={headingId}
          >
            <ListBody section={{ style: "cards", items: section.items }} />
          </Split>
        );
      case "logos":
        return (
          <Split
            tone={light}
            heading={section.heading}
            intro={section.intro}
            headingId={headingId}
          >
            <LogosBody logos={section.logos} />
          </Split>
        );
      case "imageText":
        return (
          <ImageText section={section} tone={tone} headingId={headingId} />
        );
      case "carousel":
        return (
          <Carousel
            section={section}
            tone={tone}
            headingId={headingId}
            label={t("Committee.photos")}
          />
        );
      case "quote":
        return <Quote section={section} tone={tone} />;
      default: {
        const unknown: never = section;
        return unknown;
      }
    }
  }

  return shown.map((entry, index) => (
    <Fragment key={entry.section.id}>{render(entry, index)}</Fragment>
  ));
}
