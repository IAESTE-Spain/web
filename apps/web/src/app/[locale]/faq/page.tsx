import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";

import type { Locale } from "@iaeste/validators/locale";

import { FaqList } from "@/components/content/faq-list";
import { PageHero } from "@/components/sections/page-hero";
import { content } from "@/lib/content";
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
                <a
                  href={`#${category}`}
                  className="inline-flex h-10 items-center rounded-full border border-white/30 px-4 font-semibold text-white transition-colors hover:border-white hover:bg-white/10"
                >
                  {t(category)}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </PageHero>
      <div className="max-w-page px-gutter py-section mx-auto">
        <div className="flex flex-col gap-20">
          {groups.map(({ category, items }) => (
            <section
              key={category}
              id={category}
              aria-labelledby={`${category}-title`}
              className="grid gap-8 md:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] md:gap-12"
            >
              <h2
                id={`${category}-title`}
                className="type-display text-display-sm text-navy md:sticky md:top-[calc(var(--header-height)+2rem)] md:self-start"
              >
                {t(category)}
              </h2>
              <FaqList items={items} />
            </section>
          ))}
        </div>
      </div>
      <JsonLd data={faqJsonLd(faqs)} />
    </>
  );
}
