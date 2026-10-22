import type { Metadata } from "next";
import { ArrowLeftIcon } from "lucide-react";
import { getFormatter, getMessages, getTranslations } from "next-intl/server";

import type { Locale } from "@iaeste/validators/locale";
import { IMAGE_LIBRARY } from "@iaeste/content-seed/image-library";
import { NATIONAL_SITE } from "@iaeste/validators/site";

import type { PostDefaults } from "@/lib/posts/texts";
import { PostStudio } from "@/components/brand/posts/post-studio";
import { Container } from "@/components/sections/container";
import { PageHero } from "@/components/sections/page-hero";
import { Link } from "@/i18n/navigation";
import { timeZone } from "@/i18n/routing";
import { siteContent } from "@/lib/content";
import {
  eventTexts,
  experienceTexts,
  siteFrameTexts,
  testimonialTexts,
} from "@/lib/posts/content-texts";

interface PageProps {
  params: Promise<{ locale: Locale }>;
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "BrandPosts" });
  return {
    title: t("metaTitle"),
    description: t("metaDescription"),
    robots: { index: false, follow: false },
  };
}

/** Picks a post template, fills it from the site's content and downloads it. */
export default async function PostsPage({ params }: PageProps) {
  const { locale } = await params;
  const [t, format, content] = await Promise.all([
    getTranslations({ locale, namespace: "BrandPosts" }),
    getFormatter({ locale }),
    siteContent(),
  ]);
  const [experiences, events, { postsPage }, settings] = await Promise.all([
    content.listExperiences(locale),
    content.listEvents(locale),
    content.getBrandGuide(locale),
    content.getSiteSettings(locale).catch(() => null),
  ]);
  const defaults: PostDefaults = (await getMessages({ locale })).BrandPosts
    .defaults;

  return (
    <>
      <PageHero
        size="compact"
        title={postsPage.heading}
        lead={postsPage.lead}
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
        <PostStudio
          experiences={experiences.map((e) => ({
            slug: e.slug,
            label: [e.person, e.country].filter(Boolean).join(" · "),
            hasQuote: e.quote.trim() !== "",
            photo: e.photo,
            texts: experienceTexts(e),
            testimonial: testimonialTexts(e),
          }))}
          events={events.map((e) => ({
            slug: e.slug,
            label: `${e.title} · ${format.dateTime(new Date(e.startsAt), {
              dateStyle: "medium",
              timeZone,
            })}`,
            photo: e.cover,
            texts: eventTexts(e, locale),
          }))}
          library={Object.entries(IMAGE_LIBRARY).map(([key, spec]) => ({
            slug: key,
            label: spec.alt[locale],
            photo: {
              url: `/images/${spec.filename}`,
              alt: spec.alt[locale],
              width: spec.width,
              height: spec.height,
            },
          }))}
          defaults={{
            ...defaults,
            frame: {
              ...defaults.frame,
              ...siteFrameTexts(NATIONAL_SITE, settings),
            },
          }}
          captionTip={postsPage.captionTip}
        />
      </Container>
    </>
  );
}
