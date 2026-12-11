import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";
import { ArrowLeftIcon } from "lucide-react";
import { getTranslations } from "next-intl/server";

import type { Locale } from "@iaeste/validators/locale";

import type { ListSection } from "@/lib/content";
import { Container } from "@/components/sections/container";
import styles from "../../../_components/accent.module.css";
import { CoconHero } from "../../../_components/hero";
import { Paragraphs } from "../../../_components/paragraphs";
import { RegisterButton } from "../../../_components/register-button";
import { WorkshopPoster } from "../../../_components/workshops";
import { coconPage } from "../../../content";
import { coconMetadata } from "../../../metadata";
import {
  COCON_PAGES,
  coconAlternates,
  coconPageOf,
  coconPath,
} from "../../../pages";

interface PageProps {
  params: Promise<{ locale: Locale; slug: string; workshop: string }>;
}

/** The workshop with this slug and its session, if it has a page. */
async function load(locale: Locale, slug: string) {
  const page = await coconPage(locale);
  const section = page.sections.find(
    (candidate): candidate is ListSection =>
      candidate.id === "workshops" && candidate.kind === "list",
  );
  for (const session of section?.sessions ?? []) {
    const workshop = session.workshops.find(
      (candidate) => candidate.slug === slug && candidate.description,
    );
    if (workshop) {
      const image = section?.image ?? page.heroImage;
      return { page, image, session, workshop };
    }
  }
  return undefined;
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { locale, slug: page, workshop } = await params;
  const found =
    coconPageOf(page) === "workshops"
      ? await load(locale, workshop)
      : undefined;
  if (!found) return {};
  return coconMetadata(locale, {
    title: found.workshop.title,
    description: found.workshop.description?.split("\n")[0],
    alternates: coconAlternates("workshops", workshop),
  });
}

/** A workshop's poster, who leads it, when it runs and what it is about. */
export default async function CoconWorkshopPage({ params }: PageProps) {
  const { locale, slug: page, workshop: slug } = await params;
  if (coconPageOf(page) !== "workshops") notFound();
  if (page !== COCON_PAGES.workshops[locale]) {
    redirect(coconPath(locale, "workshops", slug));
  }
  const [t, found] = await Promise.all([
    getTranslations({ locale, namespace: "CoCon.workshops" }),
    load(locale, slug),
  ]);
  if (!found) notFound();
  const { session, workshop } = found;

  return (
    <div className={styles.accent}>
      <CoconHero
        before={
          <a
            href={coconPath(locale, "workshops")}
            className="inline-flex items-center gap-1.5 font-medium text-white/85 hover:text-white"
          >
            <ArrowLeftIcon aria-hidden className="size-4" />
            {t("all")}
          </a>
        }
        title={workshop.title}
        lead={workshop.leaders}
        image={found.image}
        size="compact"
      />
      <Container className="py-section grid items-start gap-10 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] md:gap-16">
        <WorkshopPoster
          workshop={workshop}
          sizes="(min-width: 768px) 38vw, 90vw"
        />
        <div className="flex flex-col gap-6">
          <dl className="divide-ink/12 border-ink/12 divide-y border-y">
            <div className="flex justify-between gap-6 py-3">
              <dt className="text-ink-soft">{t("session")}</dt>
              <dd className="text-ink text-right font-semibold">
                {session.time
                  ? `${session.label}, ${session.time}`
                  : session.label}
              </dd>
            </div>
            {workshop.level ? (
              <div className="flex justify-between gap-6 py-3">
                <dt className="text-ink-soft">{t("level")}</dt>
                <dd className="text-ink font-semibold">{t(workshop.level)}</dd>
              </div>
            ) : null}
          </dl>
          {workshop.description ? (
            <div className="flex max-w-prose flex-col gap-4">
              <Paragraphs
                text={workshop.description}
                className="text-ink-soft text-lg"
              />
            </div>
          ) : null}
          {found.page.cta ? (
            <div>
              <RegisterButton cta={found.page.cta} place="workshop" />
            </div>
          ) : null}
        </div>
      </Container>
    </div>
  );
}
