import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";

import type { Locale } from "@iaeste/validators/locale";
import { Button } from "@iaeste/ui/components/button";
import { Card, CardDescription, CardTitle } from "@iaeste/ui/components/card";

import type { Media } from "@/lib/content";
import { Container } from "@/components/sections/container";
import { PageHero } from "@/components/sections/page-hero";
import { SectionHeading } from "@/components/sections/section";
import { generatePageMetadata } from "@/lib/seo/metadata";

interface PageProps {
  params: Promise<{ locale: Locale }>;
}

const COCON_HERO_IMAGE: Media = {
  url: "/images/cocon_france.JPG",
  alt: "CoCon IAESTE",
  width: 1600,
  height: 1200,
};

const SECTIONS = [
  "information",
  "programme",
  "workshops",
  "team",
  "policies",
  "sponsors",
] as const;

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { locale } = await params;
  return generatePageMetadata(locale, "/cocon");
}

/**
 * A deliberately provisional event page. Its sections mirror a CoCon
 * programme while the next Spanish edition's details are still unconfirmed.
 */
export default async function CoConPage({ params }: PageProps) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "CoCon" });

  return (
    <>
      <PageHero
        before={
          <p className="text-sky text-sm font-semibold">{t("eyebrow")}</p>
        }
        title={t("title")}
        lead={t("lead")}
        image={COCON_HERO_IMAGE}
      >
        <nav aria-label={t("navLabel")}>
          <ul className="flex flex-wrap gap-2">
            {SECTIONS.map((section) => (
              <li key={section}>
                <Button asChild variant="outline" size="sm">
                  <a href={`#${section}`}>{t(`${section}.title`)}</a>
                </Button>
              </li>
            ))}
          </ul>
        </nav>
      </PageHero>
      <Container className="py-section flex flex-col gap-16 lg:gap-20">
        <p className="text-lead text-ink-soft max-w-3xl">{t("notice")}</p>
        {SECTIONS.map((section) => (
          <section
            key={section}
            id={section}
            aria-labelledby={`${section}-title`}
          >
            <SectionHeading
              id={`${section}-title`}
              title={t(`${section}.title`)}
              lead={t(`${section}.lead`)}
              size="sm"
            />
            <div className="mt-6 grid gap-4 md:grid-cols-3 lg:gap-6">
              {(["first", "second", "third"] as const).map((item) => (
                <Card key={item} as="article">
                  <CardTitle>{t(`${section}.${item}.title`)}</CardTitle>
                  <CardDescription className="mt-2">
                    {t(`${section}.${item}.body`)}
                  </CardDescription>
                </Card>
              ))}
            </div>
          </section>
        ))}
      </Container>
    </>
  );
}
