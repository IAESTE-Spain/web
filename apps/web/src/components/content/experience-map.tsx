import { Button } from "@iaeste/ui/components/button";
import { cn } from "@iaeste/ui/lib/utils";

import type { ExperienceCountry } from "@/lib/experience-countries";
import { Link } from "@/i18n/navigation";
import { worldMap } from "@/lib/geo/world";

const filterHref = (country?: string) => ({
  pathname: "/experiences" as const,
  query: country ? { country } : {},
});

/**
 * Where the stories happened: a world map with those countries filled in,
 * then the same countries as links that filter the list under it. The map
 * is for seeing at a glance; the links are what a phone taps and what a
 * screen reader reads, so the countries on the map stay out of both.
 */
export function ExperienceMap({
  countries,
  selected,
  labels,
}: {
  countries: ExperienceCountry[];
  selected?: string;
  labels: { map: string; all: string; filter: string };
}) {
  const map = worldMap(countries.map((country) => country.code));
  const names = new Map(countries.map((c) => [c.code, c.name]));
  const total = countries.reduce((sum, country) => sum + country.count, 0);
  const chips = [
    { code: undefined, name: labels.all, count: total },
    ...countries,
  ];

  return (
    <div>
      <svg
        viewBox={`0 0 ${String(map.width)} ${String(map.height)}`}
        role="img"
        aria-label={labels.map}
        className="h-auto w-full"
      >
        <path
          d={map.land}
          fill="var(--line)"
          stroke="var(--paper)"
          strokeWidth="0.6"
          strokeLinejoin="round"
        />
        {map.highlighted.map(({ code, d, centre, small }) => (
          <Link
            key={code}
            href={filterHref(code)}
            scroll={false}
            aria-hidden
            tabIndex={-1}
            className={cn(
              "hover:fill-blue-strong transition-colors outline-none",
              code === selected ? "fill-blue" : "fill-navy",
            )}
          >
            <title>{names.get(code)}</title>
            <path d={d} stroke="var(--paper)" strokeWidth="0.6" />
            {small ? (
              <circle
                cx={centre[0]}
                cy={centre[1]}
                r="6"
                stroke="var(--paper)"
                strokeWidth="1.5"
              />
            ) : null}
          </Link>
        ))}
      </svg>
      <ul aria-label={labels.filter} className="mt-6 flex flex-wrap gap-2">
        {chips.map(({ code, name, count }) => (
          <li key={code ?? ""}>
            <Button
              asChild
              variant={code === selected ? "default" : "outline"}
              size="sm"
            >
              <Link
                href={filterHref(code)}
                scroll={false}
                aria-current={code === selected ? "page" : undefined}
              >
                {name}
                <span className="tabular-nums opacity-60">{count}</span>
              </Link>
            </Button>
          </li>
        ))}
      </ul>
    </div>
  );
}
