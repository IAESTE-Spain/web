import type { Metadata } from "next";
import { ArrowLeftIcon } from "lucide-react";
import { getTranslations } from "next-intl/server";

import type { Locale } from "@iaeste/validators/locale";
import { committees } from "@iaeste/content-seed/committees";
import { IMAGE_LIBRARY } from "@iaeste/content-seed/image-library";

import { CoverStudio } from "@/components/brand/covers/cover-studio";
import { Container } from "@/components/sections/container";
import { PageHero } from "@/components/sections/page-hero";
import { Link } from "@/i18n/navigation";
import { siteContent } from "@/lib/content";
import { siteOrigin } from "@/lib/site";

interface PageProps {
  params: Promise<{ locale: Locale }>;
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "BrandCovers" });
  return {
    title: t("metaTitle"),
    description: t("metaDescription"),
    robots: { index: false, follow: false },
  };
}

/** Makes a profile cover for a social network and downloads it. */
export default async function CoversPage({ params }: PageProps) {
  const { locale } = await params;
  const [t, content] = await Promise.all([
    getTranslations({ locale, namespace: "BrandCovers" }),
    siteContent(),
  ]);
  const [{ coversPage }, settings] = await Promise.all([
    content.getBrandGuide(locale),
    content.getSiteSettings(locale).catch(() => null),
  ]);
  const instagram = settings?.socials.find((s) => s.network === "instagram");

  return (
    <>
      <PageHero
        size="compact"
        title={coversPage.heading}
        lead={coversPage.lead}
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
        <CoverStudio
          photos={Object.entries(IMAGE_LIBRARY).map(([key, photo]) => ({
            key,
            src: `/images/${photo.filename}`,
            alt: photo.alt[locale],
          }))}
          committees={committees
            .map(({ slug, name }) => ({ slug, name }))
            .sort((a, b) => a.name.localeCompare(b.name, locale))}
          host={new URL(siteOrigin()).host}
          handle={
            instagram?.handle ? `@${instagram.handle.replace(/^@/, "")}` : ""
          }
        />
      </Container>
    </>
  );
}
