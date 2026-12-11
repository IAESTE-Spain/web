import type { Metadata } from "next";
import { ArrowDownIcon } from "lucide-react";
import { getTranslations } from "next-intl/server";

import type { Locale } from "@iaeste/validators/locale";
import { Button } from "@iaeste/ui/components/button";

import { FactList } from "@/components/content/fact-list";
import { Volunteers } from "@/components/content/volunteers";
import { LeadSection } from "@/components/leads/lead-section";
import { FaqSection } from "@/components/sections/faq-section";
import { PageSections } from "@/components/sections/page-sections";
import { StaticPageView } from "@/components/sections/static-page";
import { siteContent } from "@/lib/content";
import { generatePageMetadata } from "@/lib/seo/metadata";
import { studentsPage } from "@/lib/students-page";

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
    studentsPage(content, locale),
    content.getHomePage(locale),
    content.listFaqs(locale, "students"),
    content.listCommittees(locale),
    getTranslations({ locale }),
  ]);

  // The lead form is the page's ask and the `#info` slot that "interest
  // form" links open, so it has no closing band. What people look up later
  // (requirements, figures, questions) comes after the form.
  const details = page.sections.filter((section) => section.id === "details");
  const pitch = page.sections.filter((section) => section.id !== "details");
  const closing = page.closing ?? home.cta;
  return (
    <StaticPageView
      page={{ ...page, sections: pitch, facts: undefined }}
      locale={locale}
      closing={null}
      sectionActions={{
        "start-committee": (
          <Button asChild variant="outline">
            <a
              href="#info"
              data-track="cta-click"
              data-track-place="start-committee"
            >
              {t("Contact.write")}
              <ArrowDownIcon />
            </a>
          </Button>
        ),
      }}
    >
      <Volunteers content={content} locale={locale} />
      <LeadSection
        title={closing?.title ?? t("Finder.formTitle")}
        lead={closing?.lead ?? t("Finder.formLead")}
        image={closing?.image}
        committees={committees}
        locale={locale}
      />
      <FactList
        variant="strip"
        facts={page.facts ?? []}
        locale={locale}
        title={t("Common.figures")}
      />
      <PageSections sections={details} />
      <FaqSection
        title={
          page.faq?.title ??
          t("Common.faqFor", { audience: t("Faq.students").toLowerCase() })
        }
        items={faqs}
      />
    </StaticPageView>
  );
}
