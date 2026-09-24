import { cn } from "@iaeste/ui/lib/utils";

import type { LatLng } from "./spain-geo";
import type { Committee } from "@/lib/content";
import {
  CANARIES,
  FRAME,
  ISLANDS,
  MAINLAND,
  UNIVERSITY_CITIES,
} from "./spain-geo";

const SCALE = 64;
const KX = Math.cos((40 * Math.PI) / 180);
const WIDTH = Math.round((FRAME.east - FRAME.west) * SCALE * KX);
const HEIGHT = Math.round((FRAME.north - FRAME.south) * SCALE);

const INSET_SCALE = 34;
const INSET_KX = Math.cos((28.5 * Math.PI) / 180);
const INSET = {
  x: 12,
  y: HEIGHT - 12 - (CANARIES.north - CANARIES.south) * INSET_SCALE,
  width: (CANARIES.east - CANARIES.west) * INSET_SCALE * INSET_KX,
  height: (CANARIES.north - CANARIES.south) * INSET_SCALE,
};

function inCanaries([lat, lng]: LatLng) {
  return lat < 30 && lng < -12;
}

function project(point: LatLng): [number, number] {
  const [lat, lng] = point;
  if (inCanaries(point)) {
    return [
      INSET.x + (lng - CANARIES.west) * INSET_SCALE * INSET_KX,
      INSET.y + (CANARIES.north - lat) * INSET_SCALE,
    ];
  }
  return [(lng - FRAME.west) * SCALE * KX, (FRAME.north - lat) * SCALE];
}

function polygon(points: LatLng[]): string {
  return points
    .map((point, index) => {
      const [x, y] = project(point);
      return `${index === 0 ? "M" : "L"}${x.toFixed(1)} ${y.toFixed(1)}`;
    })
    .join(" ")
    .concat(" Z");
}

/** Each committee linked to its two nearest neighbours: the family web. */
function edges(points: [number, number][]): [number, number][] {
  const seen = new Set<string>();
  const result: [number, number][] = [];
  points.forEach((from, i) => {
    points
      .map((to, j) => ({ j, d: Math.hypot(to[0] - from[0], to[1] - from[1]) }))
      .filter(({ j }) => j !== i)
      .sort((a, b) => a.d - b.d)
      .slice(0, 2)
      .forEach(({ j }) => {
        const key = [i, j].sort((a, b) => a - b).join("-");
        if (!seen.has(key)) {
          seen.add(key);
          result.push([i, j]);
        }
      });
  });
  return result;
}

function curve(a: [number, number], b: [number, number]): string {
  const mx = (a[0] + b[0]) / 2;
  const my = (a[1] + b[1]) / 2;
  const dx = b[0] - a[0];
  const dy = b[1] - a[1];
  // Bow each link slightly so the web reads as connections, not borders.
  const bow = 0.18;
  return `M${a[0].toFixed(1)} ${a[1].toFixed(1)} Q${(mx - dy * bow).toFixed(1)} ${(my + dx * bow).toFixed(1)} ${b[0].toFixed(1)} ${b[1].toFixed(1)}`;
}

/**
 * Spain as a network: university cities as faint points, local committees
 * lit and linked. The interactive finder will replace this on the committees
 * page; on the home page it stays as the picture of the network.
 */
export function NetworkMap({
  committees,
  label,
  legend,
  className,
}: {
  committees: Committee[];
  label: string;
  legend: { committee: string; city: string };
  className?: string;
}) {
  const committeePoints = committees.map((committee) =>
    project([committee.lat, committee.lng]),
  );
  const committeeCities = new Set(
    committees.map((committee) => committee.city.toLowerCase()),
  );

  return (
    <figure className={cn("relative", className)}>
      <svg
        viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
        role="img"
        aria-label={label}
        className="h-auto w-full overflow-visible"
      >
        <path
          d={polygon(MAINLAND)}
          fill="var(--paper-deep)"
          stroke="var(--line)"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
        {ISLANDS.map((island, index) => (
          <path
            key={index}
            d={polygon(island)}
            fill="var(--paper-deep)"
            stroke="var(--line)"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
        ))}
        <rect
          x={INSET.x - 6}
          y={INSET.y - 6}
          width={INSET.width + 12}
          height={INSET.height + 12}
          rx="10"
          fill="none"
          stroke="var(--line)"
          strokeDasharray="4 4"
        />

        {UNIVERSITY_CITIES.filter(
          (city) => !committeeCities.has(city.name.toLowerCase()),
        ).map((city) => {
          const [x, y] = project(city.at);
          return (
            <circle
              key={city.name}
              cx={x}
              cy={y}
              r="3.5"
              fill="var(--ink)"
              opacity="0.28"
            >
              <title>{city.name}</title>
            </circle>
          );
        })}

        {edges(committeePoints).map(([i, j]) => {
          const a = committeePoints[i];
          const b = committeePoints[j];
          if (!a || !b) return null;
          return (
            <path
              key={`${i}-${j}`}
              d={curve(a, b)}
              pathLength={1}
              fill="none"
              stroke="var(--blue)"
              strokeWidth="2.5"
              strokeLinecap="round"
              className="draw-on-view"
            />
          );
        })}

        {committees.map((committee, index) => {
          const point = committeePoints[index];
          if (!point) return null;
          const [x, y] = point;
          // Put the label left of the dot when a neighbour sits to the right.
          const crowded = committeePoints.some(
            ([ox, oy], other) =>
              other !== index &&
              ox - x > 0 &&
              ox - x < 130 &&
              Math.abs(oy - y) < 30,
          );
          return (
            <g
              key={committee.id}
              className="fade-on-view"
              style={{
                transformOrigin: `${x}px ${y}px`,
                transformBox: "view-box",
              }}
            >
              <circle cx={x} cy={y} r="16" fill="var(--sky)" opacity="0.45" />
              <circle
                cx={x}
                cy={y}
                r="7.5"
                fill="var(--navy)"
                stroke="var(--paper)"
                strokeWidth="2.5"
              />
              <text
                x={crowded ? x - 20 : x + 20}
                y={y + 5}
                textAnchor={crowded ? "end" : "start"}
                className="fill-ink text-[19px] font-bold"
                paintOrder="stroke"
                stroke="var(--paper)"
                strokeWidth="4"
                strokeLinejoin="round"
              >
                {committee.city}
              </text>
            </g>
          );
        })}
      </svg>
      <figcaption className="text-ink-soft mt-4 flex flex-wrap gap-x-6 gap-y-2 text-sm">
        <span className="inline-flex items-center gap-2">
          <span
            aria-hidden
            className="bg-navy ring-sky/50 size-3 rounded-full ring-4"
          />
          {legend.committee}
        </span>
        <span className="inline-flex items-center gap-2">
          <span aria-hidden className="bg-ink/30 size-2 rounded-full" />
          {legend.city}
        </span>
      </figcaption>
    </figure>
  );
}
