import type { Metadata } from "next";
import { ArrowDownIcon } from "lucide-react";
import { getTranslations } from "next-intl/server";

import type { Locale } from "@iaeste/validators/locale";
import { Button } from "@iaeste/ui/components/button";

import type { CommitteeSite, ContentSource } from "@/lib/content";
import { CommitteePageView } from "@/components/committee/page";
import { Network } from "@/components/home/network";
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
 * A committee's join page. When it has the sign-up form, the hero button
 * jumps to it, which on a phone is a few screens down.
 */
async function CommitteeJoin({
  site,
  content,
  locale,
}: {
  site: CommitteeSite;
  content: ContentSource;
  locale: Locale;
}) {
  const t = await getTranslations({ locale });
  const form = site.join.sections.find(
    (section) => section.kind === "joinForm",
  );
  return (
    <CommitteePageView
      page={site.join}
      site={site}
      content={content}
      locale={locale}
      heroExtra={
        form ? (
          <Button asChild size="lg">
            <a
              href="#info"
              data-track="cta-click"
              data-track-place="get-involved"
            >
              {form.heading ?? t("Committee.formTitle")}
              <ArrowDownIcon />
            </a>
          </Button>
        ) : undefined
      }
    />
  );
}

export default async function GetInvolvedPage({ params }: PageProps) {
  const content = await siteContent();
  const { locale } = await params;
  const committeeSite = await content.getCommitteeSite(locale);
  if (committeeSite) {
    return (
      <CommitteeJoin site={committeeSite} content={content} locale={locale} />
    );
  }
  const [page, committees, t] = await Promise.all([
    content.getStaticPage("get-involved", locale),
    content.listCommittees(locale),
    getTranslations({ locale }),
  ]);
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
