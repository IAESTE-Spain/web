import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";

import type { Locale } from "@iaeste/validators/locale";

import {
  linkToOwnForm,
  OrganisationSection,
} from "@/components/leads/organisation-section";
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
  return generatePageMetadata(locale, "/universities");
}

export default async function UniversitiesPage({ params }: PageProps) {
  const content = await siteContent();
  const { locale } = await params;
  const [page, faqs, t] = await Promise.all([
    content.getStaticPage("universities", locale),
    content.listFaqs(locale, "universities"),
    getTranslations({ locale }),
  ]);

  // The form is the page's closing ask, so no closing band follows it.
  return (
    <StaticPageView page={linkToOwnForm(page)} locale={locale} closing={null}>
      <FaqSection
        title={
          page.faq?.title ??
          t("Common.faqFor", { audience: t("Faq.universities").toLowerCase() })
        }
        items={faqs}
      />
      <OrganisationSection
        interest="university"
        intro={page.closing}
        locale={locale}
      />
    </StaticPageView>
  );
}
