import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";

import type { Locale } from "@iaeste/validators/locale";

import type { CoconPageKey } from "../../pages";
import type { ListSection } from "@/lib/content";
import styles from "../../_components/accent.module.css";
import { CoconWellbeing } from "../../_components/wellbeing";
import { CoconWorkshops } from "../../_components/workshops";
import { coconPage } from "../../content";
import { coconMetadata } from "../../metadata";
import {
  COCON_PAGES,
  coconAlternates,
  coconPageOf,
  coconPath,
} from "../../pages";

interface PageProps {
  params: Promise<{ locale: Locale; slug: string }>;
}

/** The home section each page is made from. */
const SECTION: Record<CoconPageKey, string> = {
  workshops: "workshops",
  wellbeing: "policies",
};

async function load(locale: Locale, key: CoconPageKey) {
  const page = await coconPage(locale);
  const section = page.sections.find(
    (candidate): candidate is ListSection =>
      candidate.id === SECTION[key] && candidate.kind === "list",
  );
  return section
    ? { section, image: section.image ?? page.heroImage }
    : undefined;
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { locale, slug: page } = await params;
  const key = coconPageOf(page);
  const found = key ? await load(locale, key) : undefined;
  if (!key || !found) return {};
  const { section } = found;
  return coconMetadata(locale, {
    title: section.heading,
    description: section.intro,
    alternates: coconAlternates(key),
  });
}

/** CoCon's workshops and wellbeing pages, under their segment in each language. */
export default async function CoconSubpage({ params }: PageProps) {
  const { locale, slug: page } = await params;
  const key = coconPageOf(page);
  if (!key) notFound();
  if (page !== COCON_PAGES[key][locale]) redirect(coconPath(locale, key));
  const found = await load(locale, key);
  if (!found) notFound();
  const { section, image } = found;

  return (
    <div className={styles.accent}>
      {key === "wellbeing" ? (
        <CoconWellbeing section={section} image={image} />
      ) : (
        <CoconWorkshops section={section} image={image} locale={locale} />
      )}
    </div>
  );
}
