import { ArrowRightIcon } from "lucide-react";
import { getFormatter, getTranslations } from "next-intl/server";

import type { Locale } from "@iaeste/validators/locale";

import type { EventItem } from "@/lib/content";
import { Link } from "@/i18n/navigation";
import { Container } from "../sections/container";

/** A slim bar under the hero announcing the next event, if there is one. */
export async function NextEvent({
  event,
  locale,
}: {
  event: EventItem | undefined;
  locale: Locale;
}) {
  if (!event || event.startsAt < new Date().toISOString()) return null;
  const [t, format] = await Promise.all([
    getTranslations({ locale, namespace: "Common" }),
    getFormatter({ locale }),
  ]);

  return (
    <aside aria-label={t("nextEvent")} className="bg-sky text-navy">
      <Container>
        <Link
          href={{ pathname: "/events/[slug]", params: { slug: event.slug } }}
          className="group flex flex-wrap items-center gap-x-5 gap-y-1 py-3.5 text-[0.9375rem]"
        >
          <span className="font-bold">{t("nextEvent")}</span>
          <time dateTime={event.startsAt} className="tabular font-semibold">
            {format.dateTime(new Date(event.startsAt), {
              day: "numeric",
              month: "long",
            })}
          </time>
          <span className="decoration-navy/30 group-hover:decoration-navy min-w-0 basis-full underline underline-offset-4 sm:flex-1 sm:basis-auto sm:truncate">
            {event.title}
          </span>
          <ArrowRightIcon className="hidden size-4 transition-transform duration-300 group-hover:translate-x-1 sm:block" />
        </Link>
      </Container>
    </aside>
  );
}
