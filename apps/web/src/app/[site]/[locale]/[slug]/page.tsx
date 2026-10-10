import type { Metadata } from "next";
import { notFound } from "next/navigation";

import type { Locale } from "@iaeste/validators/locale";

import { CommitteePageView } from "@/components/committee/page";
import { contentFor, prerenderAtBuild, siteContent } from "@/lib/content";
import { loadDetail } from "@/lib/detail";
import { generatePageMetadata } from "@/lib/seo/metadata";

interface PageProps {
  params: Promise<{ locale: Locale; slug: string }>;
}

export async function generateStaticParams({
  params,
}: {
  params: { site: string; locale: Locale };
}) {
  // With the CMS, pages render on first request (see `prerenderAtBuild`).
  if (!prerenderAtBuild()) return [];
  const pages = await contentFor(params.site).listCommitteePages(params.locale);
  return pages.map((page) => ({ slug: page.slug }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const content = await siteContent();
  const { locale, slug } = await params;
  const page = await loadDetail(
    "pages",
    locale,
    slug,
    content.getCommitteePage,
  );
  return generatePageMetadata(locale, "/[slug]", { slug: page.slug });
}

/**
 * A committee's own page. The national site has none, so every path here
 * is a 404 there.
 */
export default async function CommitteePageRoute({ params }: PageProps) {
  const content = await siteContent();
  const { locale, slug } = await params;
  const [page, site] = await Promise.all([
    loadDetail("pages", locale, slug, content.getCommitteePage),
    content.getCommitteeSite(locale),
  ]);
  if (!site) notFound();
  return (
    <CommitteePageView
      page={page}
      site={site}
      content={content}
      locale={locale}
    />
  );
}
