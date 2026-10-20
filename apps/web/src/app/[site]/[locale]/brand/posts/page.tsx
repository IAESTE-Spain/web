import type { Metadata } from "next";
import { ArrowLeftIcon } from "lucide-react";
import { getFormatter, getTranslations } from "next-intl/server";

import type { Locale } from "@iaeste/validators/locale";

import { countryOptions } from "@/components/brand/posts/countries";
import { PostStudio } from "@/components/brand/posts/post-studio";
import { Container } from "@/components/sections/container";
import { PageHero } from "@/components/sections/page-hero";
import { Link } from "@/i18n/navigation";
import { timeZone } from "@/i18n/routing";
import { siteContent } from "@/lib/content";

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
  const [experiences, events, { postsPage }] = await Promise.all([
    content.listExperiences(locale),
    content.listEvents(locale),
    content.getBrandGuide(locale),
  ]);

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
          }))}
          events={events.map((e) => ({
            slug: e.slug,
            label: `${e.title} · ${format.dateTime(new Date(e.startsAt), {
              dateStyle: "medium",
              timeZone,
            })}`,
            photo: e.cover,
          }))}
          countries={countryOptions(locale)}
          captionTip={postsPage.captionTip}
        />
      </Container>
    </>
  );
}
