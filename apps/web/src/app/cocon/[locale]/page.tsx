import type { Metadata } from "next";
import { ArrowRightIcon } from "lucide-react";
import { getTranslations } from "next-intl/server";

import type { Locale } from "@iaeste/validators/locale";
import { Button } from "@iaeste/ui/components/button";
import { defaultLocale, locales } from "@iaeste/validators/locale";

import type { PageSection } from "@/lib/content";
import { SmartLink } from "@/components/content/smart-link";
import { Actions } from "@/components/sections/actions";
import { Container } from "@/components/sections/container";
import { PageHero } from "@/components/sections/page-hero";
import { PageSections } from "@/components/sections/page-sections";
import { markdownPath } from "@/lib/markdown/negotiate";
import { OG_IMAGE_SIZE, OG_LOCALE, ogImageVersion } from "@/lib/seo/metadata";
import { SITE_NAME } from "@/lib/site";
import { coconPage, coconSummary } from "../content";
import styles from "./page.module.css";

interface PageProps {
  params: Promise<{ locale: Locale }>;
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { locale } = await params;
  const { title, description, image, updatedAt, alternates } =
    await coconSummary(locale);
  const path = alternates[locale];
  const card = {
    url: `/cocon/og/${locale}.jpg?v=${ogImageVersion(title, image?.url ?? "", updatedAt)}`,
    ...OG_IMAGE_SIZE,
    type: "image/jpeg",
    alt: title,
  };

  return {
    title: `${title} · ${SITE_NAME}`,
    description,
    alternates: {
      canonical: path,
      languages: { ...alternates, "x-default": alternates[defaultLocale] },
      types: { "text/markdown": markdownPath(path) },
    },
    openGraph: {
      type: "website",
      url: path,
      siteName: SITE_NAME,
      locale: OG_LOCALE[locale],
      alternateLocale: locales
        .filter((other) => other !== locale)
        .map((other) => OG_LOCALE[other]),
      title,
      description,
      images: [card],
    },
    twitter: {
      card: "summary_large_image",
      site: "@iaeste_spain",
      title,
      description,
      images: [card],
    },
  };
}

/**
 * The CoCon event page. Layout and section order stay in code; copy and the
 * banner photo come from the `cocon` global in the CMS.
 */
export default async function CoConPage({ params }: PageProps) {
  const { locale } = await params;
  const [t, page] = await Promise.all([
    getTranslations({ locale, namespace: "CoCon" }),
    coconPage(locale),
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
        {page.cta || sections.length > 0 ? (
          <div className="flex flex-col gap-5">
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
            {page.cta ? (
              <Actions>
                <Button asChild size="lg">
                  <SmartLink
                    href={page.cta.href}
                    data-track="cta-click"
                    data-track-place="cocon-hero"
                  >
                    {page.cta.label}
                    <ArrowRightIcon />
                  </SmartLink>
                </Button>
              </Actions>
            ) : null}
          </div>
        ) : null}
      </PageHero>
      {page.notice ? (
        <Container className="pt-section">
          <p className="text-lead text-ink-soft max-w-3xl">{page.notice}</p>
        </Container>
      ) : null}
      <div className={styles.sections}>
        <PageSections
          sections={page.sections}
          programmeCta={
            page.cta
              ? { href: page.cta.href, label: page.cta.label }
              : undefined
          }
        />
      </div>
    </>
  );
}
