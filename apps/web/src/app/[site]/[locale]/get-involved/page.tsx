import type { Metadata } from "next";
import { ArrowDownIcon } from "lucide-react";
import { getTranslations } from "next-intl/server";

import type { Locale } from "@iaeste/validators/locale";
import { Button } from "@iaeste/ui/components/button";

import type { Committee, CommitteeSite } from "@/lib/content";
import { Network } from "@/components/home/network";
import { LeadSection } from "@/components/leads/lead-section";
import { CtaBand } from "@/components/sections/cta-band";
import { StaticPageView } from "@/components/sections/static-page";
import { siteContent } from "@/lib/content";
import { generatePageMetadata } from "@/lib/seo/metadata";

interface PageProps {
  params: Promise<{ locale: Locale }>;
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { locale } = await params;
  return generatePageMetadata(locale, "/get-involved");
}

/**
 * A committee's join page: what the committee does, then the sign-up form
 * set to the committee's city and to joining a committee. The hero button
 * jumps to the form, which on a phone is a few screens down.
 */
async function CommitteeJoin({
  site,
  committees,
  locale,
}: {
  site: CommitteeSite;
  committees: Committee[];
  locale: Locale;
}) {
  const t = await getTranslations({ locale });
  const { join: page, committee } = site;
  return (
    <StaticPageView
      page={page}
      locale={locale}
      closing={null}
      heroExtra={
        <Button asChild size="lg">
          <a href="#info">
            {page.form?.title ?? t("Committee.formTitle")}
            <ArrowDownIcon />
          </a>
        </Button>
      }
    >
      <LeadSection
        title={page.form?.title ?? t("Committee.formTitle")}
        lead={
          page.form?.lead ?? t("Committee.formLead", { name: committee.name })
        }
        committees={committees}
        initialUniversity={
          committee.universities.length === 1
            ? committee.universities[0]
            : undefined
        }
        initialInterest="join_committee"
        locale={locale}
      />
    </StaticPageView>
  );
}

export default async function GetInvolvedPage({ params }: PageProps) {
  const content = await siteContent();
  const { locale } = await params;
  const [page, committees, committeeSite, t] = await Promise.all([
    content.getStaticPage("get-involved", locale),
    content.listCommittees(locale),
    content.getCommitteeSite(locale),
    getTranslations({ locale }),
  ]);
  if (committeeSite) {
    return (
      <CommitteeJoin
        site={committeeSite}
        committees={committees}
        locale={locale}
      />
    );
  }
  const closing = page.closing;

  return (
    <StaticPageView
      page={page}
      locale={locale}
      closing={
        <CtaBand
          id="info"
          title={closing?.title ?? t("Committees.noCommittee")}
          lead={closing?.lead ?? t("Committees.noCommitteeBody")}
          image={closing?.image}
          primary={
            closing?.primary ?? { label: t("Contact.write"), href: "/contact" }
          }
          secondary={
            closing
              ? closing.secondary
              : { label: t("Contact.findCommittee"), href: "/committees" }
          }
        />
      }
    >
      {page.network ? (
        <Network
          network={{
            ...page.network,
            cta: { label: t("Contact.findCommittee"), href: "/committees" },
          }}
          committees={committees}
          locale={locale}
        />
      ) : null}
    </StaticPageView>
  );
}
