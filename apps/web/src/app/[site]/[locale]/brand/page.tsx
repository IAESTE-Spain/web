import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";

import type { Locale } from "@iaeste/validators/locale";

import type { GuideSection } from "@/components/brand/guide-parts";
import type { BrandFileSection } from "@/lib/content";
import { ColourSection } from "@/components/brand/colour-section";
import { ComponentsSection } from "@/components/brand/components-section";
import { GuideNav } from "@/components/brand/guide-nav";
import { guideSections } from "@/components/brand/guide-parts";
import { LogoSection } from "@/components/brand/logo-section";
import { SocialSection } from "@/components/brand/social-section";
import { ToolsSection } from "@/components/brand/tools";
import { TypeSection } from "@/components/brand/type-section";
import { PhotosSection, VoiceSection } from "@/components/brand/voice-section";
import { DocumentsSection, WebSection } from "@/components/brand/web-section";
import { Container } from "@/components/sections/container";
import { PageHero } from "@/components/sections/page-hero";
import { siteContent } from "@/lib/content";

interface PageProps {
  params: Promise<{ locale: Locale }>;
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "Brand" });
  return {
    title: t("metaTitle"),
    description: t("metaDescription"),
    robots: { index: false, follow: false },
  };
}

/**
 * The brand guide of the site: its tools, then how the site looks and
 * writes, from the logo to the social media posts made from it. The words
 * and files come from the CMS; the colour values and logos are in code.
 */
export default async function BrandPage({ params }: PageProps) {
  const { locale } = await params;
  const content = await siteContent();
  const [t, copy, allFiles] = await Promise.all([
    getTranslations({ locale, namespace: "Brand" }),
    content.getBrandGuide(locale),
    content.listBrandFiles(locale),
  ]);
  const files = (section: BrandFileSection) =>
    allFiles.filter((file) => file.section === section);
  const titles: Record<GuideSection, string> = {
    tools: t("tools.title"),
    logo: copy.logo.heading,
    colour: copy.colour.heading,
    type: copy.type.heading,
    components: copy.components.heading,
    voice: copy.voice.heading,
    web: copy.web.heading,
    photos: copy.photos.heading,
    social: copy.social.heading,
    documents: copy.documents.heading,
  };
  const shown = guideSections.filter(
    (id) => id !== "documents" || files("documents").length > 0,
  );
  const nav = {
    label: t("navLabel"),
    items: shown.map((id) => ({ id, title: titles[id] })),
  };

  return (
    <>
      <PageHero
        title={copy.hero.heading}
        lead={copy.hero.lead}
        before={
          <p className="text-sky text-sm font-semibold">{copy.hero.eyebrow}</p>
        }
      >
        <GuideNav variant="pills" {...nav} />
      </PageHero>
      <Container className="pb-section grid gap-16 pt-12 lg:grid-cols-[11rem_minmax(0,1fr)] lg:gap-16 lg:pt-20">
        <GuideNav variant="aside" {...nav} />
        <div className="flex flex-col gap-16 lg:gap-20">
          <ToolsSection title={titles.tools} copy={copy.tools} />
          <LogoSection copy={copy.logo} />
          <ColourSection copy={copy.colour} />
          <TypeSection copy={copy.type} />
          <ComponentsSection copy={copy.components} />
          <VoiceSection copy={copy.voice} />
          <WebSection copy={copy.web} />
          <PhotosSection copy={copy.photos} files={files("photos")} />
          <SocialSection
            copy={copy.social}
            files={files("social")}
            coversCta={copy.tools.covers.cta}
          />
          {shown.includes("documents") ? (
            <DocumentsSection
              copy={copy.documents}
              files={files("documents")}
            />
          ) : null}
        </div>
      </Container>
    </>
  );
}
