import { cn } from "@iaeste/ui/lib/utils";

import type { Committee } from "@/lib/content";
import type { Point } from "@/lib/geo/projection";
import { Link } from "@/i18n/navigation";
import { labelSides } from "@/lib/geo/network";
import {
  createSpainLayout,
  splitCanaries,
  svgPath,
} from "@/lib/geo/projection";
import { spainOutline } from "@/lib/geo/spain-outline";

const WIDTH = 800;

// The geography never changes between requests: project it once per server.
const layout = createSpainLayout(spainOutline.spain, {
  width: WIDTH,
  padding: 28,
  insetPadding: 16,
});
const frame = { x: 0, y: 0, width: layout.width, height: layout.height };
const { main, canaries } = splitCanaries(spainOutline.spain);
const paths = {
  neighbours: svgPath(layout.mainland, spainOutline.neighbours, frame),
  main: svgPath(layout.mainland, main, frame),
  regions: svgPath(layout.mainland, spainOutline.regions, frame),
  canaries: svgPath(layout.canaries, canaries),
};

const percent = (value: number, of: number) =>
  `${((value / of) * 100).toFixed(2)}%`;

/**
 * Spain with the local committees named on it. The land is an SVG drawn on
 * the server from Natural Earth and IGN geometry in a conic conformal
 * projection; the names are HTML tags placed over it by percentage, so they
 * keep a readable size on a phone and a real hover on a desktop.
 */
export function NetworkMap({
  committees,
  label,
  legend,
  className,
}: {
  committees: Committee[];
  label: string;
  legend: { canaries: string; credit: string };
  className?: string;
}) {
  const points: Point[] = committees.map((c) => layout.project([c.lng, c.lat]));
  const sides = labelSides(points, { width: WIDTH, labelWidth: 150 });
  const { inset } = layout;

  return (
    <figure className={cn("relative", className)}>
      <div className="relative">
        <svg
          viewBox={`0 0 ${layout.width} ${layout.height}`}
          role="img"
          aria-label={label}
          className="h-auto w-full"
        >
          <defs>
            <path id="network-map-main" d={paths.main} />
            <path id="network-map-canaries" d={paths.canaries} />
            <radialGradient
              id="network-map-fade-fill"
              cx="0.5"
              cy="0.45"
              r="0.52"
            >
              <stop offset="0.6" stopColor="#fff" />
              <stop offset="1" stopColor="#000" />
            </radialGradient>
            <mask id="network-map-fade">
              <rect
                width={layout.width}
                height={layout.height}
                fill="url(#network-map-fade-fill)"
              />
            </mask>
            <filter
              id="network-map-lift"
              x="-5%"
              y="-5%"
              width="110%"
              height="115%"
            >
              <feDropShadow
                dx="0"
                dy="6"
                stdDeviation="9"
                floodColor="var(--night)"
                floodOpacity="0.12"
              />
            </filter>
          </defs>

          {/* Neighbouring coasts, fading out towards the edges. */}
          <path
            d={paths.neighbours}
            fill="var(--paper-deep)"
            mask="url(#network-map-fade)"
          />

          {/* Spain, lifted off the page, with the Canary Islands inset. */}
          <g filter="url(#network-map-lift)">
            <use href="#network-map-main" fill="var(--card)" />
            <rect
              x={inset.x}
              y={inset.y}
              width={inset.width}
              height={inset.height}
              rx="12"
              fill="var(--paper)"
            />
          </g>
          <rect
            x={inset.x + 0.5}
            y={inset.y + 0.5}
            width={inset.width - 1}
            height={inset.height - 1}
            rx="12"
            fill="none"
            stroke="var(--line)"
          />
          <use href="#network-map-canaries" fill="var(--card)" />
          <text
            x={inset.x + 14}
            y={inset.y + 14}
            dy="0.8em"
            className="fill-ink-soft text-[22px] md:text-[14px]"
          >
            {legend.canaries}
          </text>

          <path
            d={paths.regions}
            fill="none"
            stroke="var(--line)"
            strokeWidth="1"
            strokeLinejoin="round"
          />
          <g
            fill="none"
            stroke="var(--navy)"
            strokeOpacity="0.3"
            strokeWidth="0.8"
            strokeLinejoin="round"
          >
            <use href="#network-map-main" />
            <use href="#network-map-canaries" />
          </g>
        </svg>

        {/* The names, each pointing at its city. The list next to the map is
            the accessible way to the same pages, so these stay out of the
            tab order. */}
        {committees.map((committee, index) => {
          const [x, y] = points[index] ?? [0, 0];
          const left = sides[index] === "left";
          return (
            <div
              key={committee.id}
              className={cn(
                "absolute",
                left
                  ? "[transform:translate(calc(-100%-6px),-50%)]"
                  : "[transform:translate(6px,-50%)]",
              )}
              style={{
                left: percent(x, layout.width),
                top: percent(y, layout.height),
              }}
            >
              <Link
                href={{ pathname: "/committees", hash: committee.slug }}
                aria-hidden
                tabIndex={-1}
                className={cn(
                  "fade-on-view bg-navy shadow-soft hover:bg-blue-strong relative block rounded-full px-2.5 py-1 text-xs font-bold whitespace-nowrap text-white transition-colors sm:px-3 sm:py-1.5 sm:text-sm",
                  "before:absolute before:top-1/2 before:size-2.5 before:-translate-y-1/2 before:rotate-45 before:rounded-[2px] before:bg-inherit",
                  left
                    ? "origin-right before:-right-[5px]"
                    : "origin-left before:-left-[5px]",
                )}
              >
                {committee.city}
              </Link>
            </div>
          );
        })}
      </div>
      <figcaption className="text-ink-soft mt-4 text-xs leading-snug">
        {legend.credit}
      </figcaption>
    </figure>
  );
}
