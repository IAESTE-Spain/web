import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";

import type { Locale } from "@iaeste/validators/locale";

import { LeadSection } from "@/components/leads/lead-section";
import { FaqSection } from "@/components/sections/faq-section";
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
  return generatePageMetadata(locale, "/students");
}

export default async function StudentsPage({ params }: PageProps) {
  const content = await siteContent();
  const { locale } = await params;
  const [page, home, faqs, committees, t] = await Promise.all([
    content.getStaticPage("students", locale),
    content.getHomePage(locale),
    content.listFaqs(locale, "students"),
    content.listCommittees(locale),
    getTranslations({ locale }),
  ]);

  // The lead form is the page's closing ask and the `#info` slot that
  // "interest form" links open, so no closing band follows it.
  const closing = page.closing ?? home.cta;
  return (
    <StaticPageView page={page} locale={locale} closing={null}>
      <FaqSection
        title={
          page.faq?.title ??
          t("Common.faqFor", { audience: t("Faq.students").toLowerCase() })
        }
        items={faqs}
      />
      <LeadSection
        title={closing?.title ?? t("Finder.formTitle")}
        lead={closing?.lead ?? t("Finder.formLead")}
        image={closing?.image}
        committees={committees}
        locale={locale}
      />
    </StaticPageView>
  );
}
