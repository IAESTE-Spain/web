import type { Metadata } from "next";
import { notFound } from "next/navigation";

import type { Locale } from "@iaeste/validators/locale";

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

/** A committee's join page, with the volunteers' testimonials after it. */
function CommitteeJoin({
  site,
  content,
  locale,
}: {
  site: CommitteeSite;
  content: ContentSource;
  locale: Locale;
}) {
  return (
    <>
      <CommitteePageView
        page={site.join}
        site={site}
        content={content}
        locale={locale}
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
