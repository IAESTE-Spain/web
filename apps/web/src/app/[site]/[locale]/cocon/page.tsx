import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";

import type { Locale } from "@iaeste/validators/locale";
import { Button } from "@iaeste/ui/components/button";

import type { PageSection } from "@/lib/content";
import { Container } from "@/components/sections/container";
import { PageHero } from "@/components/sections/page-hero";
import { PageSections } from "@/components/sections/page-sections";
import { siteContent } from "@/lib/content";
import { generatePageMetadata } from "@/lib/seo/metadata";
import styles from "./page.module.css";

interface PageProps {
  params: Promise<{ locale: Locale }>;
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { locale } = await params;
  return generatePageMetadata(locale, "/cocon");
}

/**
 * The CoCon event page. Layout and section order stay in code; copy and the
 * banner photo come from the `cocon` global in the CMS.
 */
export default async function CoConPage({ params }: PageProps) {
  const { locale } = await params;
  const content = await siteContent();
  const [t, page] = await Promise.all([
    getTranslations({ locale, namespace: "CoCon" }),
    content.getStaticPage("cocon", locale),
  ]);
  const sections = page.sections.filter(
    (section): section is PageSection & { heading: string } =>
      Boolean(section.heading),
  );

  return (
    <>
      <PageHero
        before={
          page.eyebrow ? (
            <p className="text-sky text-sm font-semibold">{page.eyebrow}</p>
          ) : undefined
        }
        title={page.title}
        lead={page.lead}
        image={page.heroImage}
      >
        {sections.length > 0 ? (
          <nav aria-label={t("navLabel")}>
            <ul className="flex flex-wrap gap-2">
              {sections.map((section) => (
                <li key={section.id}>
                  <Button
                    asChild
                    variant="outline"
                    size="sm"
                    className={styles.navLink}
                  >
                    <a href={`#${section.id}`}>{section.heading}</a>
                  </Button>
                </li>
              ))}
            </ul>
          </nav>
        ) : null}
      </PageHero>
      {page.notice ? (
        <Container className="pt-section">
          <p className="text-lead text-ink-soft max-w-3xl">{page.notice}</p>
        </Container>
      ) : null}
      <div className={styles.sections}>
        <PageSections sections={page.sections} />
      </div>
    </>
  );
}
