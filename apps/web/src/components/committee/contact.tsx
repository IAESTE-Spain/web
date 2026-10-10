import type { ReactNode } from "react";
import { getTranslations } from "next-intl/server";

import type { Locale } from "@iaeste/validators/locale";
import { Button } from "@iaeste/ui/components/button";

import type { CommitteeProfile } from "@/lib/content";
import { SOCIAL_NETWORKS, SocialIcon } from "../brand/social-icon";
import { Section, SectionHeading } from "../sections/section";

const linkClass =
  "text-blue-strong hover:text-blue-deep break-words underline decoration-blue-strong/30 underline-offset-4 hover:decoration-current";

function Detail({
  label,
  wide = false,
  children,
}: {
  label: string;
  wide?: boolean;
  children: ReactNode;
}) {
  return (
    <div className={wide ? "sm:col-span-2" : undefined}>
      <dt className="text-ink-soft text-sm font-medium">{label}</dt>
      <dd className="text-ink mt-1.5 font-semibold">{children}</dd>
    </div>
  );
}

/**
 * How to reach a committee, from its profile: the universities it works
 * at, its email and website, and its social profiles. Details the
 * committee has not given are left out.
 */
export async function CommitteeContact({
  committee,
  locale,
  tone = "paper-deep",
  title,
  headingId = "committee-contact-title",
}: {
  committee: CommitteeProfile;
  locale: Locale;
  tone?: "paper" | "paper-deep";
  /** Instead of the site's own heading. */
  title?: string;
  headingId?: string;
}) {
  const t = await getTranslations({ locale });
  const website = committee.website ? new URL(committee.website) : null;

  return (
    <Section tone={tone} aria-labelledby={headingId}>
      <div className="grid gap-8 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] md:gap-12">
        <SectionHeading
          id={headingId}
          title={title ?? t("Committee.contactTitle")}
          size="sm"
        />
        <dl className="grid gap-x-8 gap-y-6 sm:grid-cols-2">
          {committee.universities.length > 0 ? (
            <Detail
              label={t("Committee.universities", {
                count: committee.universities.length,
              })}
              wide
            >
              <ul className="flex flex-col gap-1">
                {committee.universities.map((university) => (
                  <li key={university}>{university}</li>
                ))}
              </ul>
            </Detail>
          ) : null}
          {committee.email ? (
            <Detail label={t("Common.email")}>
              <a href={`mailto:${committee.email}`} className={linkClass}>
                {committee.email}
              </a>
            </Detail>
          ) : null}
          {website ? (
            <Detail label={t("Common.website")}>
              <a href={website.href} rel="noopener" className={linkClass}>
                {website.host.replace(/^www\./, "")}
              </a>
            </Detail>
          ) : null}
          {committee.socials.length > 0 ? (
            <Detail label={t("Committee.socials")} wide>
              <ul className="flex flex-wrap gap-2">
                {committee.socials.map((social) => (
                  <li key={social.network}>
                    <Button asChild variant="outline" size="sm">
                      <a href={social.url} rel="me noopener">
                        <SocialIcon network={social.network} />
                        {SOCIAL_NETWORKS[social.network].name}
                        <span className="sr-only">: {social.handle}</span>
                      </a>
                    </Button>
                  </li>
                ))}
              </ul>
            </Detail>
          ) : null}
        </dl>
      </div>
    </Section>
  );
}
