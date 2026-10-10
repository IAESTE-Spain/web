import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";

import type { Locale } from "@iaeste/validators/locale";
import { Button } from "@iaeste/ui/components/button";

import { FaqList } from "@/components/content/faq-list";
import { Container } from "@/components/sections/container";
import { PageHero } from "@/components/sections/page-hero";
import { SectionHeading } from "@/components/sections/section";
import { siteContent } from "@/lib/content";
import { faqJsonLd, JsonLd } from "@/lib/seo/json-ld";
import { generatePageMetadata } from "@/lib/seo/metadata";

interface PageProps {
  params: Promise<{ locale: Locale }>;
}

const CATEGORIES = [
  "students",
  "companies",
  "universities",
  "general",
] as const;

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { locale } = await params;
  return generatePageMetadata(locale, "/faq");
}

export default async function FaqPage({ params }: PageProps) {
  const content = await siteContent();
  const { locale } = await params;
  const [page, faqs, t] = await Promise.all([
    content.getStaticPage("faq", locale),
    content.listFaqs(locale),
    getTranslations({ locale, namespace: "Faq" }),
  ]);
  const groups = CATEGORIES.map((category) => ({
    category,
    items: faqs.filter((faq) => faq.category === category),
  })).filter((group) => group.items.length > 0);

  return (
    <>
      <PageHero title={page.title} lead={page.lead}>
        <nav aria-label={t("jumpTo")}>
          <ul className="flex flex-wrap gap-2">
            {groups.map(({ category }) => (
              <li key={category}>
                <Button asChild variant="outline" size="sm">
                  <a href={`#${category}`}>{t(category)}</a>
                </Button>
              </li>
            ))}
          </ul>
        </nav>
      </PageHero>
      <Container className="py-section flex flex-col gap-16 lg:gap-20">
        {groups.map(({ category, items }) => (
          <section
            key={category}
            id={category}
            aria-labelledby={`${category}-title`}
            className="grid gap-6 md:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] md:gap-12"
          >
            <SectionHeading
              id={`${category}-title`}
              title={t(category)}
              size="sm"
              className="md:sticky md:top-[calc(var(--header-height)+2rem)] md:self-start"
            />
            <FaqList items={items} />
          </section>
        ))}
      </Container>
      <JsonLd data={faqJsonLd(faqs)} />
    </>
  );
}
