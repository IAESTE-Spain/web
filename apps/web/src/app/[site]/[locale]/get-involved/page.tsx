import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArrowDownIcon } from "lucide-react";
import { getTranslations } from "next-intl/server";

import type { Locale } from "@iaeste/validators/locale";
import { Button } from "@iaeste/ui/components/button";

import type { CommitteeSite, ContentSource } from "@/lib/content";
import { CommitteePageView } from "@/components/committee/page";
import { Volunteers } from "@/components/content/volunteers";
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
    <>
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
      <Volunteers content={content} locale={locale} />
    </>
  );
}

/** Only committee sites have it; the proxy redirects the national one. */
export default async function GetInvolvedPage({ params }: PageProps) {
  const content = await siteContent();
  const { locale } = await params;
  const site = await content.getCommitteeSite(locale);
  if (!site) notFound();
  return <CommitteeJoin site={site} content={content} locale={locale} />;
}
