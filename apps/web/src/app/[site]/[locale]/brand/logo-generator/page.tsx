import type { Metadata } from "next";
import { ArrowLeftIcon } from "lucide-react";
import { getTranslations } from "next-intl/server";

import type { Locale } from "@iaeste/validators/locale";

import { LogoGenerator } from "@/components/brand/logos/logo-generator";
import { Container } from "@/components/sections/container";
import { PageHero } from "@/components/sections/page-hero";
import { Link } from "@/i18n/navigation";
import { siteContent } from "@/lib/content";

interface PageProps {
  params: Promise<{ locale: Locale }>;
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({
    locale,
    namespace: "BrandLogos.generator",
  });
  return {
    title: t("metaTitle"),
    description: t("metaDescription"),
    robots: { index: false, follow: false },
  };
}

/** Draws a committee, project or working group logo for any name. */
export default async function LogoGeneratorPage({ params }: PageProps) {
  const { locale } = await params;
  const [t, content] = await Promise.all([
    getTranslations({ locale, namespace: "BrandLogos" }),
    siteContent(),
  ]);
  const { generatorPage } = await content.getBrandGuide(locale);

  return (
    <>
      <PageHero
        size="compact"
        title={generatorPage.heading}
        lead={generatorPage.lead}
        before={
          <Link
            href="/brand"
            className="inline-flex items-center gap-2 text-sm font-bold text-white/75 hover:text-white"
          >
            <ArrowLeftIcon aria-hidden className="size-4" />
            {t("back")}
          </Link>
        }
      />
      <Container className="py-12 lg:py-16">
        <LogoGenerator />
      </Container>
    </>
  );
}
