import type { ReactNode } from "react";
import { ArrowUpRightIcon, MailIcon } from "lucide-react";

import { cn } from "@iaeste/ui/lib/utils";

import type { Committee } from "@/lib/content";
import { SocialIcon } from "../brand/social-icon";

/** Instagram accepts a handle (`@iaeste_lleida`) or a full profile URL. */
export function instagramUrl(value: string): string {
  if (/^https?:\/\//.test(value)) return value;
  return `https://www.instagram.com/${value.replace(/^@/, "")}/`;
}

function instagramHandle(value: string): string {
  const match = /instagram\.com\/([^/?#]+)/.exec(value);
  return `@${(match?.[1] ?? value).replace(/^@/, "")}`;
}

function ContactLink({
  href,
  icon,
  children,
}: {
  href: string;
  icon: ReactNode;
  children: ReactNode;
}) {
  const external = href.startsWith("http");
  return (
    <a
      href={href}
      {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
      className="text-blue-strong hover:text-blue-deep inline-flex min-h-6 items-center gap-1.5 break-all underline-offset-3 hover:underline"
    >
      {icon}
      {children}
    </a>
  );
}

/**
 * A committee's details: where it is, which universities it covers and how
 * to reach it. Used in the finder list and in the map's pop-over card.
 */
export function CommitteeCard({
  committee,
  headingLevel: Heading = "h3",
  labels,
  action,
  className,
}: {
  committee: Committee;
  headingLevel?: "h2" | "h3";
  labels: { universities: string; instagram: string };
  action?: ReactNode;
  className?: string;
}) {
  const showName =
    committee.name.toLowerCase() !== `iaeste ${committee.city}`.toLowerCase();
  const website = committee.website ? new URL(committee.website) : null;

  return (
    <article className={cn("flex flex-col gap-3", className)}>
      <header>
        <p className="text-ink-soft text-sm">{committee.region}</p>
        <Heading className="type-display text-display-xs text-navy mt-0.5">
          {committee.city}
        </Heading>
        {showName ? (
          <p className="text-ink mt-1 text-sm font-semibold">
            {committee.name}
          </p>
        ) : null}
      </header>
      <div>
        <p className="sr-only">{labels.universities}</p>
        <ul className="text-ink-soft flex flex-col gap-1 text-[0.9375rem] leading-snug">
          {committee.universities.map((university) => (
            <li key={university}>{university}</li>
          ))}
        </ul>
      </div>
      {committee.email || website || committee.instagram || action ? (
        <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm font-semibold">
          {committee.email ? (
            <ContactLink
              href={`mailto:${committee.email}`}
              icon={<MailIcon aria-hidden className="size-4 shrink-0" />}
            >
              {committee.email}
            </ContactLink>
          ) : null}
          {website ? (
            <ContactLink
              href={website.href}
              icon={
                <ArrowUpRightIcon aria-hidden className="size-4 shrink-0" />
              }
            >
              {website.host.replace(/^www\./, "")}
            </ContactLink>
          ) : null}
          {committee.instagram ? (
            <ContactLink
              href={instagramUrl(committee.instagram)}
              icon={
                <SocialIcon network="instagram" className="size-4 shrink-0" />
              }
            >
              <span className="sr-only">{labels.instagram} </span>
              {instagramHandle(committee.instagram).slice(1)}
            </ContactLink>
          ) : null}
          {action}
        </div>
      ) : null}
    </article>
  );
}
