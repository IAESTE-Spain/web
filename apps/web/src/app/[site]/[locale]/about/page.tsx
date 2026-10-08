import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";

import type { Locale } from "@iaeste/validators/locale";

import { CommitteeContact } from "@/components/committee/contact";
import { FactList } from "@/components/content/fact-list";
import { CtaBand } from "@/components/sections/cta-band";
import { StaticPageView } from "@/components/sections/static-page";
import { TeamSection } from "@/components/sections/team-section";
import { siteContent } from "@/lib/content";
import { generatePageMetadata } from "@/lib/seo/metadata";

interface PageProps {
  params: Promise<{ locale: Locale }>;
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { locale } = await params;
  return generatePageMetadata(locale, "/about");
}

/**
 * On a committee's site the page also says how to reach the committee and
 * ends on the way to join it.
 */
export default async function AboutPage({ params }: PageProps) {
  const content = await siteContent();
  const { locale } = await params;
  const [page, home, team, committeeSite, t] = await Promise.all([
    content.getStaticPage("about", locale),
    content.getHomePage(locale),
    content.listTeam(locale),
    content.getCommitteeSite(locale),
    getTranslations({ locale }),
  ]);
  const join = committeeSite?.join;
  const showFacts = !page.facts?.length && home.facts.length > 0;
  // After the page's own sections, light tones alternate: the figures are
  // always the deeper one, then the team, then the committee's contact.
  const tones = ["paper-deep", "paper"] as const;
  const teamTone = tones[showFacts ? 1 : 0];
  const contactTone = tones[(Number(showFacts) + Number(team.length > 0)) % 2];

  return (
    <StaticPageView
      page={page}
      locale={locale}
      closing={
        join ? (
          <CtaBand
            title={join.title}
            lead={join.lead || undefined}
            image={join.heroImage}
            primary={{
              label: t("Committee.joinCta"),
              href: "/get-involved",
            }}
          />
        ) : undefined
      }
    >
      {showFacts ? (
        <FactList
          facts={home.facts}
          locale={locale}
          title={
            committeeSite
              ? t("Committee.figures", { name: committeeSite.committee.name })
              : t("Common.figures")
          }
        />
      ) : null}
      <TeamSection
        title={page.team?.title ?? t("Common.team")}
        lead={page.team?.lead}
        members={team}
        tone={committeeSite ? teamTone : undefined}
      />
      {committeeSite ? (
        <CommitteeContact
          committee={committeeSite.committee}
          locale={locale}
          tone={contactTone}
        />
      ) : null}
    </StaticPageView>
  );
}
