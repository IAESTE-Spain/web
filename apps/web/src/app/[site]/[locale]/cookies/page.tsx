import type { Metadata } from "next";

import type { Locale } from "@iaeste/validators/locale";

import { StaticPageView } from "@/components/sections/static-page";
import { siteContent } from "@/lib/content";
import { generatePageMetadata } from "@/lib/seo/metadata";

interface PageProps {
  params: Promise<{ locale: Locale }>;
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { locale } = await params;
  return generatePageMetadata(locale, "/cookies");
}

export default async function CookiesPage({ params }: PageProps) {
  const content = await siteContent();
  const { locale } = await params;
  const page = await content.getStaticPage("cookies", locale);
  return <StaticPageView page={page} locale={locale} />;
}
