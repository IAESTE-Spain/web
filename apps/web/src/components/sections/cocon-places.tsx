import type { LucideIcon } from "lucide-react";
import {
  ArrowUpRightIcon,
  BedDoubleIcon,
  FlagIcon,
  GraduationCapIcon,
  UtensilsIcon,
} from "lucide-react";
import { useTranslations } from "next-intl";

import type { Place } from "@/lib/content";
import { TransitText } from "./transit-text";

const ICONS: Record<Place["kind"], LucideIcon> = {
  stay: BedDoubleIcon,
  workshops: GraduationCapIcon,
  dinners: UtensilsIcon,
  tour: FlagIcon,
};

/**
 * CoCon's hostels and venues as a directory: grouped by what they are for,
 * each with the lines that reach it and a link to its map.
 */
export function CoconPlaces({ places }: { places: Place[] }) {
  const t = useTranslations("CoCon.places");
  const kinds = [...new Set(places.map((place) => place.kind))];

  return (
    <div className="flex flex-col gap-10">
      {kinds.map((kind) => (
        <div key={kind}>
          <h3 className="flex items-center gap-2.5 text-xl font-semibold text-[var(--list-bullet-color,var(--navy))]">
            <KindIcon kind={kind} />
            {t(kind)}
          </h3>
          <ul className="divide-ink/12 border-ink/12 mt-3 divide-y border-y">
            {places
              .filter((place) => place.kind === kind)
              .map((place) => (
                <li
                  key={place.name}
                  className="grid gap-x-6 gap-y-1.5 py-4 sm:grid-cols-[minmax(0,1fr)_auto]"
                >
                  <h4 className="text-ink text-lg leading-snug font-bold">
                    {place.name}
                  </h4>
                  {place.detail ? (
                    <p className="text-ink-soft sm:col-start-1">
                      {place.detail}
                    </p>
                  ) : null}
                  {place.routes.length > 0 ? (
                    <dl className="grid grid-cols-[auto_minmax(0,1fr)] gap-x-4 gap-y-0.5 sm:col-start-1">
                      {place.routes.map((route) => (
                        <div key={route.to} className="contents">
                          <dt className="text-ink-soft">{route.to}</dt>
                          <dd className="text-ink">
                            <TransitText text={route.lines} />
                          </dd>
                        </div>
                      ))}
                    </dl>
                  ) : null}
                  {place.mapUrl ? (
                    <a
                      href={place.mapUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-blue-strong hover:text-navy inline-flex items-center gap-1 justify-self-start font-medium underline underline-offset-4 sm:col-start-2 sm:row-start-1 sm:justify-self-end"
                    >
                      {t("map")}
                      <span className="sr-only">: {place.name}</span>
                      <ArrowUpRightIcon aria-hidden className="size-4" />
                    </a>
                  ) : null}
                </li>
              ))}
          </ul>
        </div>
      ))}
    </div>
  );
}

function KindIcon({ kind }: { kind: Place["kind"] }) {
  const Icon = ICONS[kind];
  return <Icon aria-hidden className="size-5 shrink-0" strokeWidth={1.75} />;
}
