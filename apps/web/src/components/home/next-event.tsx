import { ArrowRightIcon } from "lucide-react";
import { getFormatter, getTranslations } from "next-intl/server";

import type { Locale } from "@iaeste/validators/locale";
import { cn } from "@iaeste/ui/lib/utils";

import type { EventItem } from "@/lib/content";
import { Link } from "@/i18n/navigation";
import { isUpcoming } from "@/lib/content/sort";

/**
 * The next event, if there is one, as a date tile and its title. It sits
 * inside the hero, under the buttons, so it is on the first screen.
 */
export async function NextEvent({
  event,
  locale,
  className,
}: {
  event: EventItem | undefined;
  locale: Locale;
  className?: string;
}) {
  if (!event || !isUpcoming(event)) return null;
  const [t, format] = await Promise.all([
    getTranslations({ locale, namespace: "Common" }),
    getFormatter({ locale }),
  ]);

  const start = new Date(event.startsAt);

  return (
    <Link
      href={{ pathname: "/events/[slug]", params: { slug: event.slug } }}
      className={cn(
        "group inline-flex max-w-full items-center gap-4 text-white",
        className,
      )}
    >
      <time
        dateTime={event.startsAt}
        className="text-blue-strong flex size-14 shrink-0 flex-col items-center justify-center rounded-lg bg-white"
      >
        <span className="type-display tabular text-2xl leading-none">
          {format.dateTime(start, { day: "numeric" })}
        </span>
        <span className="tabular text-xs font-semibold">
          {format.dateTime(start, { month: "short" })}
        </span>
      </time>
      <span className="min-w-0">
        <span className="block text-sm">
          {t("nextEvent")} ·{" "}
          <span className="tabular">
            {format.dateTime(start, {
              weekday: "long",
              hour: "2-digit",
              minute: "2-digit",
            })}
          </span>
        </span>
        <span className="flex items-center gap-2 font-bold">
          <span className="truncate underline-offset-4 group-hover:underline">
            {event.title}
          </span>
          <ArrowRightIcon
            aria-hidden
            className="size-4 shrink-0 transition-transform duration-300 group-hover:translate-x-0.5"
          />
        </span>
      </span>
    </Link>
  );
}
