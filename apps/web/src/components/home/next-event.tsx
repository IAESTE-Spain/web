import { ArrowRightIcon } from "lucide-react";
import { getFormatter, getTranslations } from "next-intl/server";

import type { Locale } from "@iaeste/validators/locale";
import { cn } from "@iaeste/ui/lib/utils";

import type { EventItem } from "@/lib/content";
import { Link } from "@/i18n/navigation";
import { isUpcoming } from "@/lib/content/sort";

/**
 * One line announcing the next event, if there is one. It sits inside the
 * hero, under the buttons, so it is on the first screen.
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

  return (
    <Link
      href={{ pathname: "/events/[slug]", params: { slug: event.slug } }}
      className={cn(
        "group inline-flex max-w-full items-center gap-x-3 rounded-full bg-white/10 py-1.5 pr-4 pl-1.5 text-sm text-white ring-1 ring-white/15 transition-colors hover:bg-white/15",
        className,
      )}
    >
      <span className="bg-sky text-navy rounded-full px-2.5 py-1 text-xs font-bold whitespace-nowrap">
        {t("nextEvent")}
      </span>
      <time
        dateTime={event.startsAt}
        className="tabular font-semibold whitespace-nowrap"
      >
        {format.dateTime(new Date(event.startsAt), {
          day: "numeric",
          month: "short",
        })}
      </time>
      <span className="min-w-0 truncate">{event.title}</span>
      <ArrowRightIcon className="size-4 shrink-0 transition-transform duration-300 group-hover:translate-x-0.5" />
    </Link>
  );
}
