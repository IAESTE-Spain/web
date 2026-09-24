import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";

import type { Locale } from "@iaeste/validators/locale";

import { CtaBand } from "@/components/sections/cta-band";
import { FaqSection } from "@/components/sections/faq-section";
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
  return generatePageMetadata(locale, "/students");
}

export default async function StudentsPage({ params }: PageProps) {
  const { locale } = await params;
  const [page, home, faqs, t] = await Promise.all([
    content.getStaticPage("students", locale),
    content.getHomePage(locale),
    content.listFaqs(locale, "students"),
    getTranslations({ locale }),
  ]);

  return (
    <StaticPageView page={page}>
      <FaqSection
        title={t("Common.faqFor", {
          audience: t("Faq.students").toLowerCase(),
        })}
        items={faqs}
      />
      <CtaBand
        id="info"
        title={home.cta.title}
        lead={home.cta.lead}
        primary={{ label: t("Contact.findCommittee"), href: "/committees" }}
        secondary={home.cta.secondary}
      />
    </StaticPageView>
  );
}
