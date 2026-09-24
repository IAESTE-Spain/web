import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";

import type { Locale } from "@iaeste/validators/locale";

import { CtaBand } from "@/components/sections/cta-band";
import { StaticPageView } from "@/components/sections/static-page";
import { content } from "@/lib/content";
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

export default async function GetInvolvedPage({ params }: PageProps) {
  const { locale } = await params;
  const [page, t] = await Promise.all([
    content.getStaticPage("get-involved", locale),
    getTranslations({ locale }),
  ]);

  return (
    <StaticPageView page={page}>
      <CtaBand
        id="info"
        title={t("Committees.noCommittee")}
        lead={t("Committees.noCommitteeBody")}
        primary={{ label: t("Contact.write"), href: "/contact" }}
        secondary={{ label: t("Contact.findCommittee"), href: "/committees" }}
      />
    </StaticPageView>
  );
}
