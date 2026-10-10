import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";

import type { Locale } from "@iaeste/validators/locale";

import { PostRow } from "@/components/content/post-row";
import { Container } from "@/components/sections/container";
import { PageHero } from "@/components/sections/page-hero";
import { siteContent } from "@/lib/content";
import { provenanceFor } from "@/lib/provenance";
import { generatePageMetadata } from "@/lib/seo/metadata";

interface PageProps {
  params: Promise<{ locale: Locale }>;
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { locale } = await params;
  return generatePageMetadata(locale, "/blog");
}

export default async function BlogPage({ params }: PageProps) {
  const content = await siteContent();
  const { locale } = await params;
  const [page, posts, t, origin] = await Promise.all([
    content.getStaticPage("blog", locale),
    content.listPosts(locale),
    getTranslations({ locale, namespace: "Common" }),
    provenanceFor(content, "/blog/[slug]", locale),
  ]);
  const [first, ...rest] = posts;

  return (
    <>
      <PageHero title={page.title} lead={page.lead} size="compact" />
      <Container className="py-section">
        {first ? (
          <>
            <PostRow post={first} locale={locale} featured {...origin(first)} />
            {rest.length > 0 ? (
              <ul className="divide-ink/12 border-ink/12 mt-16 divide-y border-t">
                {rest.map((post) => (
                  <li key={post.id} className="py-10">
                    <PostRow post={post} locale={locale} {...origin(post)} />
                  </li>
                ))}
              </ul>
            ) : null}
          </>
        ) : (
          <p className="text-lead text-ink-soft">{t("noPosts")}</p>
        )}
      </Container>
    </>
  );
}
