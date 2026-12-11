import type { Metadata } from "next";
import { ArrowLeftIcon, HomeIcon, MapPinIcon, PlaneIcon } from "lucide-react";
import { getTranslations } from "next-intl/server";

import type { Locale } from "@iaeste/validators/locale";
import { isCommitteeSite } from "@iaeste/validators/site";

import { ExperienceCard } from "@/components/content/experience-card";
import { RichText } from "@/components/content/rich-text";
import { initials, Photo } from "@/components/media/photo";
import { ClosingCta } from "@/components/sections/closing-cta";
import { Container } from "@/components/sections/container";
import { NightBand } from "@/components/sections/night-band";
import { Section, SectionHeading } from "@/components/sections/section";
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
  const docs = await contentFor(params.site).listExperiences(params.locale);
  return docs.map((doc) => ({ slug: doc.slug }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const content = await siteContent();
  const { locale, slug } = await params;
  const doc = await loadDetail(
    "experiences",
    locale,
    slug,
    content.getExperience,
  );
  return generatePageMetadata(locale, "/experiences/[slug]", {
    slug: doc.slug,
  });
}

export default async function ExperiencePage({ params }: PageProps) {
  const content = await siteContent();
  const { locale, slug } = await params;
  const doc = await loadDetail(
    "experiences",
    locale,
    slug,
    content.getExperience,
  );
  const [site, section, others, committees, t] = await Promise.all([
    currentSiteKey(),
    content.getStaticPage("experiences", locale),
    content.listExperiences(locale, { kind: doc.kind }),
    content.listCommittees(locale),
    getTranslations({ locale, namespace: "Common" }),
  ]);
  const volunteer = doc.kind === "volunteer";
  const more = others.filter((other) => other.id !== doc.id).slice(0, 3);
  const facts = [
    { label: t("role"), value: doc.role },
    { label: t("university"), value: doc.homeUniversity, icon: HomeIcon },
    { label: t("degree"), value: doc.degree },
    {
      label: t("place"),
      value: [doc.city, doc.country].filter(Boolean).join(", ") || undefined,
      icon: volunteer ? MapPinIcon : PlaneIcon,
    },
    { label: t("hostOrganisation"), value: doc.hostOrganisation },
    {
      label: t("committee"),
      value: committees.find(
        (committee) => committee.slug === doc.committeeSlug,
      )?.name,
    },
  ].filter(
    (fact): fact is { label: string; value: string; icon?: typeof HomeIcon } =>
      Boolean(fact.value),
  );

  return (
    <article>
      <NightBand as="header" scrim="bottom">
        <Container className="grid items-end gap-10 pt-[calc(var(--header-height)+2rem)] pb-12 md:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] md:gap-14 lg:pt-[calc(var(--header-height)+3rem)] lg:pb-16">
          <div>
            <Link
              href={
                volunteer
                  ? {
                      pathname: isCommitteeSite(site)
                        ? "/get-involved"
                        : "/students",
                      hash: "volunteers",
                    }
                  : "/experiences"
              }
              className="rise inline-flex items-center gap-2 text-sm font-bold text-white/90 hover:text-white"
            >
              <ArrowLeftIcon aria-hidden className="size-4" />
              {t("backTo", {
                section: volunteer ? t("volunteers") : section.title,
              })}
            </Link>
            <h1 className="rise type-statement text-display-md lg:text-display-lg mt-5 text-white lg:mt-6">
              {doc.title}
            </h1>
            <p className="rise text-lead mt-6 font-light text-white/90 before:mb-5 before:block before:h-px before:w-16 before:bg-white/70">
              <span className="font-bold text-white">{doc.person}</span>
              {(doc.role ?? doc.degree) ? (
                <span className="block">{doc.role ?? doc.degree}</span>
              ) : null}
            </p>
          </div>
          <div className="relative aspect-[4/5] w-full max-w-sm overflow-hidden rounded-lg md:justify-self-end">
            <Photo
              image={doc.photo}
              priority
              sizes="(min-width: 768px) 24rem, 100vw"
              monogram={initials(doc.person)}
              placeholderLabel={doc.photo ? undefined : t("photoPlaceholder")}
              tone="night"
              className="absolute inset-0 ring-1 ring-white/10"
            />
          </div>
        </Container>
      </NightBand>

      <Container className="py-section grid gap-12 md:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] md:gap-16">
        {facts.length > 0 ? (
          <dl className="border-navy flex flex-col gap-5 border-t-2 pt-6 md:sticky md:top-[calc(var(--header-height)+2rem)] md:self-start">
            {facts.map((fact) => (
              <div key={fact.label}>
                <dt className="text-ink-soft inline-flex items-center gap-1.5 text-sm font-medium">
                  {fact.icon ? (
                    <fact.icon
                      aria-hidden
                      className="text-blue-strong size-3.5 shrink-0"
                    />
                  ) : null}
                  {fact.label}
                </dt>
                <dd className="text-ink mt-1 font-semibold">{fact.value}</dd>
              </div>
            ))}
          </dl>
        ) : (
          <div />
        )}
        <div>
          <blockquote className="type-statement text-display-sm text-navy">
            <p>“{doc.quote}”</p>
          </blockquote>
          <RichText value={doc.body} className="mt-10" />
        </div>
      </Container>

      {more.length > 0 ? (
        <Section tone="paper-deep" aria-labelledby="more-title">
          <SectionHeading
            id="more-title"
            title={t(volunteer ? "moreVolunteers" : "moreExperiences")}
            size="sm"
          />
          <ul className="mt-10 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {more.map((other) => (
              <li key={other.id}>
                <ExperienceCard
                  experience={other}
                  tone="paper"
                  sizes="(min-width: 1024px) 26rem, (min-width: 640px) 50vw, 100vw"
                  placeholderLabel={t("photoPlaceholder")}
                  readMoreLabel={t("readMore")}
                />
              </li>
            ))}
          </ul>
        </Section>
      ) : null}

      <ClosingCta locale={locale} place="experience" />
      <JsonLd
        data={articleJsonLd(
          doc,
          localizedPath(locale, "/experiences/[slug]", { slug: doc.slug }),
          locale,
          site,
        )}
      />
    </article>
  );
}
