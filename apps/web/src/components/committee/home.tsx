import { getTranslations } from "next-intl/server";

import type { Locale } from "@iaeste/validators/locale";

import type { CommitteeSite, ContentSource } from "@/lib/content";
import { FactList } from "../content/fact-list";
import { Exchange } from "../home/exchange";
import { ExperiencesRail } from "../home/experiences-rail";
import { HomeHero } from "../home/hero";
import { LatestPosts, UpcomingEvents } from "../home/latest";
import { NextEvent } from "../home/next-event";
import { CtaBand } from "../sections/cta-band";

/**
 * A committee's home page, in the national home's order minus what a
 * committee does not have: who they are and how the exchange works, what
 * is coming up, people from the committee, news, and a closing ask that
 * always leads to joining. Sections without content are left out.
 */
export async function CommitteeHome({
  site,
  content,
  locale,
}: {
  site: CommitteeSite;
  content: ContentSource;
  locale: Locale;
}) {
  const [t, events, posts, featured] = await Promise.all([
    getTranslations({ locale }),
    content.listEvents(locale, { limit: 3 }),
    content.listPosts(locale, { limit: 3 }),
    content.listExperiences(locale, { featured: true, limit: 3 }),
  ]);
  // Featured experiences lead; without any, the latest ones.
  const experiences =
    featured.length > 0
      ? featured
      : await content.listExperiences(locale, { limit: 3 });
  const now = new Date().toISOString();
  const upcoming = events.filter(
    (event) => (event.endsAt ?? event.startsAt) >= now,
  );

  const { home, join, committee } = site;
  const joinLink = { label: t("Committee.joinCta"), href: "/get-involved" };
  const closing = home.cta ?? {
    title: join.title,
    lead: join.lead || undefined,
    image: join.heroImage,
  };
  const primary = closing.primary ?? joinLink;
  // Light and dark sections alternate; the posts follow whatever came last.
  const postsTone =
    upcoming.length > 0 && experiences.length === 0 ? "paper-deep" : "paper";

  return (
    <>
      <HomeHero
        hero={home.hero}
        notice={
          <NextEvent
            event={upcoming[0]}
            locale={locale}
            className="rise mt-8 [--rise-index:4] lg:mt-10"
          />
        }
      />
      <FactList
        variant="strip"
        facts={home.facts}
        locale={locale}
        title={t("Committee.figures", { name: committee.name })}
      />
      {home.about ? <Exchange exchange={home.about} locale={locale} /> : null}
      <UpcomingEvents events={upcoming} locale={locale} />
      <ExperiencesRail
        intro={home.experiences}
        experiences={experiences}
        locale={locale}
      />
      <LatestPosts posts={posts} locale={locale} tone={postsTone} />
      <CtaBand
        title={closing.title}
        lead={closing.lead}
        image={closing.image}
        primary={primary}
        secondary={primary.href === joinLink.href ? undefined : joinLink}
      />
    </>
  );
}
