import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";

import type { Locale } from "@iaeste/validators/locale";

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

export default async function GetInvolvedPage({ params }: PageProps) {
  const content = await siteContent();
  const { locale } = await params;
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
