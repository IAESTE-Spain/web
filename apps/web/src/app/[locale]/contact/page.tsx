import type { Metadata } from "next";
import { ArrowRightIcon, MailIcon, MapPinIcon } from "lucide-react";
import { getTranslations } from "next-intl/server";

import type { Locale } from "@iaeste/validators/locale";
import { Button } from "@iaeste/ui/components/button";

import { PageHero } from "@/components/sections/page-hero";
import { Link } from "@/i18n/navigation";
import { content } from "@/lib/content";
import { generatePageMetadata } from "@/lib/seo/metadata";

interface PageProps {
  params: Promise<{ locale: Locale }>;
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { locale } = await params;
  return generatePageMetadata(locale, "/contact");
}

export default async function ContactPage({ params }: PageProps) {
  const { locale } = await params;
  const [page, settings, t] = await Promise.all([
    content.getStaticPage("contact", locale),
    content.getSiteSettings(locale),
    getTranslations({ locale }),
  ]);
  const channels =
    page.channels ??
    (settings.emails.general
      ? [{ label: t("Common.email"), email: settings.emails.general }]
      : []);

  return (
    <>
      <PageHero title={page.title} lead={page.lead} size="compact" />
      <div className="max-w-page px-gutter py-section mx-auto grid gap-6 lg:grid-cols-3">
        <section
          aria-labelledby="contact-students"
          className="bg-navy on-night flex flex-col rounded-xl p-8 text-white lg:row-span-2"
        >
          <h2 id="contact-students" className="type-display text-display-sm">
            {t("Contact.committeeFirst")}
          </h2>
          <p className="text-lead mt-4 text-white/80">
            {t("Contact.committeeFirstBody")}
          </p>
          <Button
            asChild
            variant="sky"
            size="lg"
            className="mt-auto self-start pt-0"
          >
            <Link href="/committees">
              {t("Contact.findCommittee")}
              <ArrowRightIcon />
            </Link>
          </Button>
        </section>

        <section
          aria-labelledby="contact-office"
          className="bg-card shadow-soft rounded-xl p-8 lg:col-span-2"
        >
          <h2
            id="contact-office"
            className="type-display text-display-xs text-navy"
          >
            {t("Contact.office")}
          </h2>
          <dl className="mt-6 grid gap-6 sm:grid-cols-2">
            {channels.map((channel) => (
              <div key={`${channel.label}-${channel.email}`}>
                <dt className="text-ink-soft flex items-center gap-2 text-sm font-bold">
                  <MailIcon aria-hidden className="size-4" />
                  {channel.label}
                </dt>
                <dd className="mt-1">
                  <a
                    href={`mailto:${channel.email}`}
                    className="text-blue-strong decoration-blue-strong/30 hover:decoration-blue-strong text-lg font-bold break-words underline underline-offset-4"
                  >
                    {channel.email}
                  </a>
                  {channel.description ? (
                    <p className="text-ink-soft mt-1 text-sm">
                      {channel.description}
                    </p>
                  ) : null}
                </dd>
              </div>
            ))}
            {settings.office?.lines.length ? (
              <div>
                <dt className="text-ink-soft flex items-center gap-2 text-sm font-bold">
                  <MapPinIcon aria-hidden className="size-4" />
                  {t("Common.address")}
                </dt>
                <dd className="mt-1 not-italic">
                  <address className="not-italic">
                    {settings.office.name ? (
                      <span className="block font-semibold">
                        {settings.office.name}
                      </span>
                    ) : null}
                    {settings.office.lines.map((line) => (
                      <span key={line} className="block">
                        {line}
                      </span>
                    ))}
                  </address>
                </dd>
              </div>
            ) : null}
          </dl>
        </section>

        <section
          aria-labelledby="contact-social"
          className="bg-card shadow-soft rounded-xl p-8 lg:col-span-2"
        >
          <h2
            id="contact-social"
            className="type-display text-display-xs text-navy"
          >
            {t("Footer.follow")}
          </h2>
          <ul className="mt-6 flex flex-wrap gap-2">
            {settings.socials.map((social) => (
              <li key={social.network}>
                <a
                  href={social.url}
                  rel="me noopener"
                  className="border-ink/20 text-ink hover:border-navy hover:bg-navy inline-flex h-11 items-center gap-2 rounded-full border px-5 font-semibold transition-colors hover:text-white"
                >
                  {social.handle}
                </a>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </>
  );
}
