import type { Locale } from "@iaeste/validators/locale";
import type { SiteKey } from "@iaeste/validators/site";

import type { TextValues } from "./texts";
import type { EventItem, Experience, SiteSettings } from "@/lib/content";
import { timeZone } from "@/i18n/routing";
import { siteOrigin } from "@/lib/site";
import { POST_TEXTS } from "./texts";

type Values<T extends keyof typeof POST_TEXTS> = Partial<
  TextValues<(typeof POST_TEXTS)[T]>
>;

/** `value` cut to `max` characters at a word, with an ellipsis when cut. */
export function clip(value: string, max: number): string {
  if (value.length <= max) return value;
  return `${value.slice(0, max - 1).replace(/\s+\S*$/, "")}…`;
}

/**
 * Content has no length limits of its own, and the renderer rejects a text
 * past its limit, so content texts are clipped to fit.
 */
function fit<T extends keyof typeof POST_TEXTS>(
  template: T,
  values: Values<T>,
): Values<T> {
  const spec: Record<string, { max: number }> = POST_TEXTS[template];
  return Object.fromEntries(
    Object.entries<string | undefined>(values).map(([key, value]) => [
      key,
      value === undefined ? value : clip(value, spec[key]?.max ?? value.length),
    ]),
  ) as Values<T>;
}

/** The web address and Instagram handle a site's posts show in their footer. */
export function siteFrameTexts(
  site: SiteKey,
  settings: SiteSettings | null,
): { host: string; handle: string } {
  const instagram = settings?.socials.find((s) => s.network === "instagram");
  return {
    host: new URL(siteOrigin(site)).host,
    handle: instagram?.handle ? `@${instagram.handle.replace(/^@/, "")}` : "",
  };
}

const join = (parts: (string | undefined)[], separator: string) =>
  parts.filter(Boolean).join(separator);

/** The texts an experience gives its post; "" where it has none. */
export function experienceTexts(e: Experience): Values<"experience"> {
  return fit("experience", {
    name: e.person,
    place: join([e.city, e.country], ", "),
    role: e.role ?? "",
    committee: e.committee?.name ?? "",
    organisation: e.hostOrganisation ?? "",
    country: e.country ?? "",
    quote: e.quote,
  });
}

/** The texts an experience gives a testimonial. */
export function testimonialTexts(e: Experience): Values<"testimonial"> {
  return fit("testimonial", {
    quote: e.quote,
    name: e.person,
    detail: join([e.role, e.country, e.hostOrganisation], " · "),
  });
}

/** The texts an event gives its post, its date and time in the site's time zone. */
export function eventTexts(ev: EventItem, locale: Locale): Values<"event"> {
  const when = new Date(ev.startsAt);
  const part = (options: Intl.DateTimeFormatOptions) =>
    new Intl.DateTimeFormat(locale, { ...options, timeZone }).format(when);
  return fit("event", {
    title: ev.title,
    date: part({ weekday: "short", day: "numeric", month: "short" }),
    time: part({ hour: "2-digit", minute: "2-digit" }),
    place: ev.place,
    where: join([ev.city, ev.committee?.name], " · "),
  });
}
