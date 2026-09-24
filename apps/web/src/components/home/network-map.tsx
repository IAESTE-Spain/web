import { cn } from "@iaeste/ui/lib/utils";

import type { Committee } from "@/lib/content";
import type { LngLat, Point } from "@/lib/geo/projection";
import { UNIVERSITY_CITIES } from "@/lib/geo/cities";
import {
  arc,
  isInside,
  isNear,
  labelBox,
  labelSides,
  nearestNeighbourEdges,
} from "@/lib/geo/network";
import {
  createSpainLayout,
  splitCanaries,
  svgPath,
} from "@/lib/geo/projection";
import { spainOutline } from "@/lib/geo/spain-outline";

const WIDTH = 800;
const LABEL = { offset: 19, fontSize: 26 };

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

/**
 * Spain as a network: local committees lit and linked, other university
 * cities as faint points. Drawn on the server from Natural Earth and IGN
 * geometry in a conic conformal projection; the page ships no map script.
 */
export function NetworkMap({
  committees,
  label,
  legend,
  className,
}: {
  committees: Committee[];
  label: string;
  legend: {
    committee: string;
    city: string;
    canaries: string;
    credit: string;
  };
  className?: string;
}) {
  const places: LngLat[] = committees.map((c) => [c.lng, c.lat]);
  const points: Point[] = places.map(layout.project);
  const sides = labelSides(points, { width: WIDTH, labelWidth: 150 });
  const labels = committees.map((committee, index) =>
    labelBox(
      points[index] ?? [0, 0],
      sides[index] ?? "right",
      committee.city,
      LABEL,
    ),
  );
  // Leave out cities that already have a committee or sit under a label.
  const cities = UNIVERSITY_CITIES.map((city) => ({
    name: city.name,
    point: layout.project(city.at),
  })).filter(
    ({ point }) =>
      !isNear(point, points, 18) &&
      !labels.some((box) => isInside(point, box, 4)),
  );
  const { inset } = layout;

  return (
    <figure className={cn("relative", className)}>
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

        <g fill="var(--ink)" opacity="0.26">
          {cities.map(({ name, point: [x, y] }) => (
            <circle key={name} cx={x.toFixed(1)} cy={y.toFixed(1)} r="3">
              <title>{name}</title>
            </circle>
          ))}
        </g>

        <g
          fill="none"
          stroke="var(--blue)"
          strokeWidth="2.5"
          strokeLinecap="round"
        >
          {nearestNeighbourEdges(places).map(([i, j]) => {
            const a = points[i];
            const b = points[j];
            if (!a || !b) return null;
            return (
              <path
                key={`${i}-${j}`}
                d={arc(a, b)}
                pathLength={1}
                className="draw-on-view"
              />
            );
          })}
        </g>

        {committees.map((committee, index) => {
          const point = points[index];
          if (!point) return null;
          const [x, y] = point;
          const left = sides[index] === "left";
          return (
            <g
              key={committee.id}
              className="fade-on-view"
              style={{
                transformOrigin: `${x.toFixed(1)}px ${y.toFixed(1)}px`,
                transformBox: "view-box",
              }}
            >
              <circle cx={x} cy={y} r="15" fill="var(--sky)" opacity="0.35" />
              <circle
                cx={x}
                cy={y}
                r="7"
                fill="var(--navy)"
                stroke="var(--card)"
                strokeWidth="2.5"
              />
              <text
                x={left ? x - LABEL.offset : x + LABEL.offset}
                y={y}
                dy="0.35em"
                textAnchor={left ? "end" : "start"}
                className="fill-ink text-[26px] font-bold md:text-[19px]"
                paintOrder="stroke"
                stroke="var(--card)"
                strokeWidth="5"
                strokeLinejoin="round"
              >
                {committee.city}
              </text>
            </g>
          );
        })}
      </svg>
      <figcaption className="text-ink-soft mt-5 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm">
        <span className="inline-flex items-center gap-2">
          <span
            aria-hidden
            className="bg-navy ring-sky/40 size-3 rounded-full ring-4"
          />
          {legend.committee}
        </span>
        <span className="inline-flex items-center gap-2">
          <span aria-hidden className="bg-ink/25 size-2 rounded-full" />
          {legend.city}
        </span>
        <small className="w-full text-xs leading-snug opacity-80">
          {legend.credit}
        </small>
      </figcaption>
    </figure>
  );
}
