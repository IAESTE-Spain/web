import type { Metadata } from "next";
import { ArrowLeftIcon } from "lucide-react";
import { getFormatter, getTranslations } from "next-intl/server";

import type { Locale } from "@iaeste/validators/locale";
import { Badge } from "@iaeste/ui/components/badge";

import { RichText } from "@/components/content/rich-text";
import { Photo } from "@/components/media/photo";
import { ClosingCta } from "@/components/sections/closing-cta";
import { Container } from "@/components/sections/container";
import { PageHero } from "@/components/sections/page-hero";
import { Link } from "@/i18n/navigation";
import { contentFor, prerenderAtBuild, siteContent } from "@/lib/content";
import { loadDetail } from "@/lib/detail";
import { localizedPath } from "@/lib/routes";
import { articleJsonLd, JsonLd } from "@/lib/seo/json-ld";
import { generatePageMetadata } from "@/lib/seo/metadata";
import { currentSiteKey } from "@/lib/sites/current";

interface PageProps {
  params: Promise<{ locale: Locale; slug: string }>;
}

export async function generateStaticParams({
  params,
}: {
  params: { site: string; locale: Locale };
}) {
  // With the CMS, documents render on first request (see `prerenderAtBuild`).
  if (!prerenderAtBuild()) return [];
  const docs = await contentFor(params.site).listPosts(params.locale);
  return docs.map((doc) => ({ slug: doc.slug }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const content = await siteContent();
  const { locale, slug } = await params;
  const doc = await loadDetail("blog", locale, slug, content.getPost);
  return generatePageMetadata(locale, "/blog/[slug]", { slug: doc.slug });
}

export default async function PostPage({ params }: PageProps) {
  const content = await siteContent();
  const { locale, slug } = await params;
  const doc = await loadDetail("blog", locale, slug, content.getPost);
  const [section, t, format] = await Promise.all([
    content.getStaticPage("blog", locale),
    getTranslations({ locale, namespace: "Common" }),
    getFormatter({ locale }),
  ]);

  return (
    <article>
      <PageHero
        title={doc.title}
        lead={doc.excerpt}
        image={doc.cover}
        before={
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 text-sm font-bold text-white/90 hover:text-white"
          >
            <ArrowLeftIcon aria-hidden className="size-4" />
            {t("backTo", { section: section.title })}
          </Link>
        }
      >
        <div className="flex flex-wrap items-center gap-3 text-sm text-white/90">
          <time dateTime={doc.publishedAt}>
            {t("published", {
              date: format.dateTime(new Date(doc.publishedAt), {
                dateStyle: "long",
              }),
            })}
          </time>
          {doc.tags.map((tag) => (
            <Badge key={tag}>{tag}</Badge>
          ))}
        </div>
      </PageHero>
      <Container className="py-section">
        <div className="mx-auto max-w-prose">
          {doc.cover ? (
            <Photo
              image={doc.cover}
              sizes="(min-width: 768px) 42rem, 100vw"
              className="mb-12 aspect-[16/9] rounded-lg"
            />
          ) : null}
          <RichText value={doc.body} />
        </div>
      </Container>
      <ClosingCta locale={locale} place="post" tags={doc.tags} />
      <JsonLd
        data={articleJsonLd(
          doc,
          localizedPath(locale, "/blog/[slug]", { slug: doc.slug }),
          locale,
          await currentSiteKey(),
        )}
      />
    </article>
  );
}
