import type { Metadata } from "next";
import { ArrowRightIcon, MailIcon, MapPinIcon } from "lucide-react";
import { getTranslations } from "next-intl/server";

import type { Locale } from "@iaeste/validators/locale";
import { Button } from "@iaeste/ui/components/button";
import { Card, CardDescription, CardTitle } from "@iaeste/ui/components/card";

import { SocialIcon } from "@/components/brand/social-icon";
import { OrganisationSection } from "@/components/leads/organisation-section";
import { Container } from "@/components/sections/container";
import { PageHero } from "@/components/sections/page-hero";
import { Link } from "@/i18n/navigation";
import { siteContent } from "@/lib/content";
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
  const content = await siteContent();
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
      <PageHero title={page.title} lead={page.lead} size="compact">
        <Button asChild size="lg">
          <a href="#info" data-track="cta-click" data-track-place="page">
            {t("OrganisationForm.jump")}
            <ArrowRightIcon />
          </a>
        </Button>
      </PageHero>
      <Container className="py-section grid gap-4 lg:grid-cols-3 lg:gap-6">
        <Card
          as="section"
          tone="night"
          aria-labelledby="contact-students"
          className="lg:row-span-2"
        >
          <CardTitle id="contact-students" className="text-display-sm">
            {t("Contact.committeeFirst")}
          </CardTitle>
          <CardDescription className="text-lead">
            {t("Contact.committeeFirstBody")}
          </CardDescription>
          <Button asChild size="lg" className="mt-auto self-start">
            <Link href="/committees">
              {t("Contact.findCommittee")}
              <ArrowRightIcon />
            </Link>
          </Button>
        </Card>

        <Card
          as="section"
          aria-labelledby="contact-office"
          className="lg:col-span-2"
        >
          <CardTitle id="contact-office" className="text-navy">
            {t("Contact.office")}
          </CardTitle>
          <dl className="mt-3 grid gap-6 sm:grid-cols-2">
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
        </Card>

        <Card
          as="section"
          aria-labelledby="contact-social"
          className="lg:col-span-2"
        >
          <CardTitle id="contact-social" className="text-navy">
            {t("Footer.follow")}
          </CardTitle>
          <ul className="mt-3 flex flex-wrap gap-2">
            {settings.socials.map((social) => (
              <li key={social.network}>
                <Button asChild variant="outline" size="sm">
                  <a href={social.url} rel="me noopener">
                    <SocialIcon network={social.network} />
                    {social.handle}
                  </a>
                </Button>
              </li>
            ))}
          </ul>
        </Card>
      </Container>
      <OrganisationSection
        interest="contact"
        intro={page.form}
        locale={locale}
      />
    </>
  );
}
