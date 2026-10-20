import type { Metadata } from "next";
import { ArrowLeftIcon, ArrowRightIcon } from "lucide-react";
import { getTranslations } from "next-intl/server";

import type { Locale } from "@iaeste/validators/locale";
import { Button } from "@iaeste/ui/components/button";

import type { LogoEntry } from "@/components/brand/logos/logo-library";
import { LogoLibrary } from "@/components/brand/logos/logo-library";
import { Container } from "@/components/sections/container";
import { PageHero } from "@/components/sections/page-hero";
import { Link } from "@/i18n/navigation";
import { iaesteLogos, spainEps, spainLogos } from "@/lib/brand/guide";
import { siteContent } from "@/lib/content";

interface PageProps {
  params: Promise<{ locale: Locale }>;
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "BrandLogos" });
  return {
    title: t("metaTitle"),
    description: t("metaDescription"),
    robots: { index: false, follow: false },
  };
}

/**
 * Download page for the national logo and IAESTE international's logos.
 * Committee logos come from the logo generator, linked from the header.
 */
export default async function LogosPage({ params }: PageProps) {
  const { locale } = await params;
  const content = await siteContent();
  const [t, { logosPage, tools }] = await Promise.all([
    getTranslations({ locale, namespace: "BrandLogos" }),
    content.getBrandGuide(locale),
  ]);

  const national: LogoEntry = {
    slug: "spain",
    name: t("national"),
    src: spainLogos,
    eps: spainEps,
  };
  const international: LogoEntry[] = (
    Object.keys(iaesteLogos) as (keyof typeof iaesteLogos)[]
  ).map((slug) => ({
    slug,
    name: t(`internationalNames.${slug}`),
    src: iaesteLogos[slug],
  }));

  return (
    <>
      <PageHero
        size="compact"
        title={logosPage.heading}
        lead={logosPage.lead}
        before={
          <Link
            href="/brand"
            className="inline-flex items-center gap-2 text-sm font-bold text-white/75 hover:text-white"
          >
            <ArrowLeftIcon aria-hidden className="size-4" />
            {t("back")}
          </Link>
        }
      >
        <Button asChild size="lg">
          <Link href="/brand/logo-generator">
            {tools.generator.cta}
            <ArrowRightIcon />
          </Link>
        </Button>
      </PageHero>
      <Container className="py-12 lg:py-16">
        <LogoLibrary
          national={national}
          international={international}
          note={logosPage.note}
        />
      </Container>
    </>
  );
}
