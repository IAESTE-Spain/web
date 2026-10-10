import { ArrowRightIcon } from "lucide-react";
import { getTranslations } from "next-intl/server";

import type { Locale } from "@iaeste/validators/locale";
import { Button } from "@iaeste/ui/components/button";

import type { StaticPathname } from "@/i18n/routing";
import type { EventItem, Post } from "@/lib/content";
import { Link } from "@/i18n/navigation";
import { EventRow } from "../content/event-row";
import { PostRow } from "../content/post-row";
import { Actions } from "../sections/actions";
import { Section, SectionHeading } from "../sections/section";

type Tone = "paper" | "paper-deep";

/**
 * A section heading with a link to the whole list. From `md` the link sits
 * beside the heading; on a phone it follows the list (`AllLink`), where the
 * thumb is after reading.
 */
function Heading({
  id,
  title,
  all,
}: {
  id: string;
  title: string;
  all: { href: StaticPathname; label: string };
}) {
  return (
    <div className="flex items-end justify-between gap-6">
      <SectionHeading id={id} title={title} className="max-w-xl" />
      <Button asChild variant="outline" className="hidden md:inline-flex">
        <Link href={all.href}>
          {all.label}
          <ArrowRightIcon />
        </Link>
      </Button>
    </div>
  );
}

function AllLink({ href, label }: { href: StaticPathname; label: string }) {
  return (
    <Actions className="mt-8 md:hidden">
      <Button asChild variant="outline">
        <Link href={href}>
          {label}
          <ArrowRightIcon />
        </Link>
      </Button>
    </Actions>
  );
}

/** The next few events, soonest first. Nothing when none is coming up. */
export async function UpcomingEvents({
  events,
  locale,
  tone = "paper",
  title,
  headingId = "upcoming-events-title",
}: {
  events: EventItem[];
  locale: Locale;
  tone?: Tone;
  /** Instead of the site's own heading. */
  title?: string;
  headingId?: string;
}) {
  if (events.length === 0) return null;
  const t = await getTranslations({ locale });
  const all = { href: "/events" as const, label: t("Common.allEvents") };

  return (
    <Section tone={tone} aria-labelledby={headingId}>
      <Heading
        id={headingId}
        title={title ?? t("Committee.upcomingEvents")}
        all={all}
      />
      <ul className="divide-ink/12 border-ink/12 mt-8 divide-y border-y lg:mt-10">
        {events.map((event) => (
          <li key={event.id}>
            <EventRow event={event} locale={locale} />
          </li>
        ))}
      </ul>
      <AllLink {...all} />
    </Section>
  );
}

/** The newest posts: the first with a large cover, the rest beside it. */
export async function LatestPosts({
  posts,
  locale,
  tone = "paper",
  title,
  headingId = "latest-posts-title",
}: {
  posts: Post[];
  locale: Locale;
  tone?: Tone;
  /** Instead of the site's own heading. */
  title?: string;
  headingId?: string;
}) {
  const [first, ...rest] = posts;
  if (!first) return null;
  const t = await getTranslations({ locale });
  const all = { href: "/blog" as const, label: t("Common.allPosts") };

  return (
    <Section tone={tone} aria-labelledby={headingId}>
      <Heading
        id={headingId}
        title={title ?? t("Committee.latestPosts")}
        all={all}
      />
      <div className="mt-8 lg:mt-10">
        <PostRow post={first} locale={locale} featured headingLevel="h3" />
      </div>
      {rest.length > 0 ? (
        <ul className="border-ink/12 mt-10 grid gap-10 border-t pt-10 md:grid-cols-2 md:gap-8">
          {rest.map((post) => (
            <li key={post.id}>
              <PostRow post={post} locale={locale} headingLevel="h3" />
            </li>
          ))}
        </ul>
      ) : null}
      <AllLink {...all} />
    </Section>
  );
}
