import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";

import type { Locale } from "@iaeste/validators/locale";

import { LeadSection } from "@/components/leads/lead-section";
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
  const [page, home, faqs, committees, t] = await Promise.all([
    content.getStaticPage("students", locale),
    content.getHomePage(locale),
    content.listFaqs(locale, "students"),
    content.listCommittees(locale),
    getTranslations({ locale }),
  ]);

  // The lead form is the `#info` slot that "interest form" links open, so the
  // closing band keeps the default id.
  const closing = page.closing ?? home.cta;
  return (
    <StaticPageView
      page={page}
      locale={locale}
      closing={
        <CtaBand
          title={closing?.title ?? t("Contact.committeeFirst")}
          lead={closing?.lead ?? t("Contact.committeeFirstBody")}
          image={closing?.image}
          primary={
            closing?.primary ?? {
              label: t("Contact.findCommittee"),
              href: "/committees",
            }
          }
          secondary={closing?.secondary}
        />
      }
    >
      <FaqSection
        title={
          page.faq?.title ??
          t("Common.faqFor", { audience: t("Faq.students").toLowerCase() })
        }
        items={faqs}
      />
      <LeadSection
        title={home.cta?.title ?? t("Finder.formTitle")}
        lead={home.cta?.lead ?? t("Finder.formLead")}
        image={home.cta?.image}
        committees={committees}
        locale={locale}
      />
    </StaticPageView>
  );
}
