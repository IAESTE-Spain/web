import type { Metadata } from "next";
import { ArrowLeftIcon } from "lucide-react";
import { getTranslations } from "next-intl/server";

import type { Locale } from "@iaeste/validators/locale";

import { CertificateMaker } from "@/components/brand/certificate/certificate-maker";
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
  const t = await getTranslations({ locale, namespace: "BrandCertificate" });
  return {
    title: t("metaTitle"),
    description: t("metaDescription"),
    robots: { index: false, follow: false },
  };
}

/** Fills in a certificate of recognition and prints it to PDF. */
export default async function CertificatePage({ params }: PageProps) {
  const { locale } = await params;
  const [t, content] = await Promise.all([
    getTranslations({ locale, namespace: "BrandCertificate" }),
    siteContent(),
  ]);
  const [{ certificatePage }, allCommittees] = await Promise.all([
    content.getBrandGuide(locale),
    content.listCommittees(locale),
  ]);
  const committees = allCommittees
    .filter((committee) => committee.active)
    .map(({ slug, name, city }) => ({ slug, name, city }))
    .sort((a, b) => a.name.localeCompare(b.name, locale));

  return (
    <>
      <PageHero
        size="compact"
        title={certificatePage.heading}
        lead={certificatePage.lead}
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
        <CertificateMaker committees={committees} />
      </Container>
    </>
  );
}
