import { ArrowUpRightIcon, MapPinIcon } from "lucide-react";
import { getFormatter } from "next-intl/server";

import type { Locale } from "@iaeste/validators/locale";
import { cn } from "@iaeste/ui/lib/utils";

import type { EventItem } from "@/lib/content";
import { Link } from "@/i18n/navigation";

const TIME_ZONE = "Europe/Madrid";

export async function EventRow({
  event,
  locale,
  past = false,
}: {
  event: EventItem;
  locale: Locale;
  past?: boolean;
}) {
  const format = await getFormatter({ locale });
  const start = new Date(event.startsAt);

  return (
    <article
      className={cn(
        "group relative grid grid-cols-[4.5rem_minmax(0,1fr)] items-start gap-5 py-8 sm:grid-cols-[6rem_minmax(0,1fr)_auto] sm:items-center sm:gap-8",
        past && "opacity-75",
      )}
    >
      <time
        dateTime={event.startsAt}
        className={cn(
          "flex flex-col items-center rounded-lg py-3 text-center",
          past ? "bg-paper-deep text-ink-soft" : "bg-navy text-white",
        )}
      >
        <span className="type-display tabular text-display-sm leading-none">
          {format.dateTime(start, { day: "numeric", timeZone: TIME_ZONE })}
        </span>
        <span className="mt-1 font-mono text-xs font-medium">
          {format.dateTime(start, { month: "short", timeZone: TIME_ZONE })}
        </span>
      </time>
      <div>
        <h3 className="text-ink text-xl leading-snug font-bold">
          <Link
            href={{ pathname: "/events/[slug]", params: { slug: event.slug } }}
            className="group-hover:text-blue-strong after:absolute after:inset-0"
          >
            {event.title}
          </Link>
        </h3>
        <p className="text-ink-soft mt-2 flex flex-wrap items-center gap-x-4 gap-y-1">
          <span className="tabular">
            {format.dateTime(start, {
              weekday: "long",
              hour: "2-digit",
              minute: "2-digit",
              timeZone: TIME_ZONE,
            })}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <MapPinIcon aria-hidden className="size-4" />
            {[event.place, event.city].filter(Boolean).join(", ")}
          </span>
        </p>
      </div>
      <span
        aria-hidden
        className="border-ink/20 group-hover:bg-navy hidden size-11 place-items-center rounded-full border transition-[background-color,color,rotate] duration-300 group-hover:rotate-45 group-hover:text-white sm:grid"
      >
        <ArrowUpRightIcon className="size-4" />
      </span>
    </article>
  );
}
