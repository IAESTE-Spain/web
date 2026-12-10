import type { ReactNode } from "react";

import type { Ingredient, Mood } from "./rules";

// CoCon's navy, sky, red and yellow, and colours mixed from them.
const NAVY = "#19415a";
const SKY = "#27a9e1";
const RED = "#cc2333";
const YELLOW = "#f7dc3c";
const GOLD = "#e8a33a";
const BROWN = "#a35f2c";
const GREEN = "#5d9c3f";
const LEAF = "#3b7439";
const CREAM = "#f8efd6";

const line = { fill: "none", strokeLinecap: "round" } as const;

/** Each ingredient, drawn in a 24-unit square centred on the origin. */
const GLYPHS: Record<Ingredient, ReactNode> = {
  oil: (
    <>
      <path
        d="M-2-11h4v5c0 2 3 2 3 6v9a2 2 0 0 1-2 2h-6a2 2 0 0 1-2-2v-9c0-4 3-4 3-6z"
        fill={LEAF}
      />
      <path d="M-5 2h10v5h-10z" fill={YELLOW} />
    </>
  ),
  chicken: (
    <>
      <path d="M2 2l6 6" stroke={CREAM} strokeWidth="4" {...line} />
      <circle cx="9.5" cy="7" r="2" fill={CREAM} />
      <circle cx="7" cy="9.5" r="2" fill={CREAM} />
      <path d="M-9-8c4-4 11-1 13 4 1 4-1 8-5 8-6 1-12-7-8-12z" fill={GOLD} />
      <path d="M-6-5c2-2 5-1 6 1" stroke={YELLOW} strokeWidth="2" {...line} />
    </>
  ),
  rabbit: (
    <>
      <path d="M1 1l8 8" stroke={CREAM} strokeWidth="3" {...line} />
      <path
        d="M-11-4c1-7 9-8 13-3 2 3 3 6 5 8 2 3-2 6-5 4-3-1-5-1-8-2-4-2-6-4-5-7z"
        fill={BROWN}
      />
      <path d="M-7-4c2-3 5-3 7 0" stroke={GOLD} strokeWidth="2" {...line} />
    </>
  ),
  bajoqueta: (
    <>
      <path d="M-9 6c4 1 13-3 18-12" stroke={GREEN} strokeWidth="6" {...line} />
      <path
        d="M-7 6c5-1 10-4 14-10"
        stroke={LEAF}
        strokeWidth="1.5"
        {...line}
      />
    </>
  ),
  garrofo: (
    <>
      <path
        d="M-9 1c-1-6 5-9 11-7 5 1 8 5 7 9-1 5-6 5-8 2-2-2-4-1-5 1-2 1-5-1-5-5z"
        fill={CREAM}
        stroke="#cdbb86"
      />
      <path
        d="M-4-2c2-2 5-2 7-1"
        stroke="#cdbb86"
        strokeWidth="1.5"
        {...line}
      />
    </>
  ),
  tomato: (
    <>
      <circle cy="1.5" r="9" fill={RED} />
      <path
        d="M0-4l-2-3-5 0 3-2-1-3 4 1 2-2 1 3 4-1-2 3 4 1-5 1z"
        fill={LEAF}
      />
    </>
  ),
  saffron: (
    <>
      <path
        d="M-8 7c3-4 2-8 6-13M-1 8c1-5-1-9 3-15M4 8c0-4 3-6 4-11"
        stroke={RED}
        strokeWidth="2.2"
        {...line}
      />
      <path
        d="M-8 7l1-2M-1 8l0-2M4 8l0-2"
        stroke={YELLOW}
        strokeWidth="2.4"
        {...line}
      />
    </>
  ),
  water: (
    <path d="M0-11c5 6 8 9 8 13a8 8 0 0 1-16 0c0-4 3-7 8-13z" fill={SKY} />
  ),
  salt: (
    <>
      <path
        d="M-5-4h10l2 13a2 2 0 0 1-2 2h-10a2 2 0 0 1-2-2z"
        fill="#fff"
        stroke={NAVY}
      />
      <path d="M-5-4c0-8 10-8 10 0z" fill={NAVY} />
      <path
        d="M-2-6.5h0M2-6.5h0M0-8.5h0"
        stroke="#fff"
        strokeWidth="1.6"
        {...line}
      />
    </>
  ),
  rice: (
    <path
      d="M-7-5l3-3M1-7l4 1M-9 3l4 1M-2 0l3-2M6-1l2 3M-4 8l3-2M4 7l4-1"
      stroke="#b98a18"
      strokeWidth="3.6"
      {...line}
    />
  ),
  paprika: (
    <>
      <rect x="-7" y="-7" width="14" height="17" rx="1.5" fill={RED} />
      <rect x="-8" y="-10" width="16" height="4" rx="1" fill={NAVY} />
      <circle cy="2" r="4" fill={YELLOW} />
    </>
  ),
  rosemary: (
    <>
      <path
        d="M-7 10c3-6 8-11 13-19"
        stroke={BROWN}
        strokeWidth="1.5"
        {...line}
      />
      <path
        d="M-4 5l-6-2M-4 5l5 3M-1 0l-6-3M-1 0l6 2M3-5l-5-3M3-5l6 1M6-9l-3-2M6-9l4-1"
        stroke={LEAF}
        strokeWidth="2.4"
        {...line}
      />
    </>
  ),
  snails: (
    <>
      <path
        d="M-11 9c5 1 13 1 17-1 4-2 3-8 5-9"
        stroke={CREAM}
        strokeWidth="4"
        {...line}
      />
      <circle cx="-2" cy="0" r="8" fill={BROWN} />
      <path
        d="M-2 0c0-3 4-2 4 1 0 4-7 4-7-1 0-6 9-6 10 0"
        stroke={CREAM}
        strokeWidth="1.5"
        {...line}
      />
    </>
  ),
  artichoke: (
    <>
      <path d="M0 5v6" stroke={LEAF} strokeWidth="4" {...line} />
      <path
        d="M-9-1c2-3 4-4 5-8 2-1 6-1 8 0 1 4 3 5 5 8 0 6-4 9-9 9s-9-3-9-9z"
        fill={LEAF}
      />
      <path
        d="M0-10c4 4 5 9 0 16-5-7-4-12 0-16zM-8 0c3 0 6 2 8 6M8 0c-3 0-6 2-8 6"
        fill={GREEN}
        stroke={LEAF}
      />
    </>
  ),
  onion: (
    <g fill="none" strokeWidth="2.2">
      <circle r="9.5" fill={CREAM} stroke="#b487ab" />
      <circle r="5.8" stroke="#b487ab" />
      <circle r="2.2" stroke="#b487ab" />
    </g>
  ),
  colouring: (
    <>
      <path d="M-8-10h16v20h-16z" fill={YELLOW} />
      <path d="M-8-10h16v4h-16z" fill={RED} />
      <path d="M0-2c3 3 4 4 4 6a4 4 0 0 1-8 0c0-2 1-3 4-6z" fill={GOLD} />
    </>
  ),
  pepper: (
    <>
      <path
        d="M-8-7c-1 9 6 14 15 13"
        stroke={RED}
        strokeWidth="6.5"
        {...line}
      />
      <path
        d="M-6-5c1 5 5 8 10 9"
        stroke="#e8747c"
        strokeWidth="1.5"
        {...line}
      />
    </>
  ),
  chorizo: (
    <>
      <circle r="9.5" fill="#a81f2b" />
      <circle r="7.5" fill={RED} />
      <path
        d="M-4-2h0M1-5h0M4 1h0M-1 3h0M-4 4h0M3 5h0"
        stroke="#f4b9a8"
        strokeWidth="2.6"
        {...line}
      />
    </>
  ),
  peas: (
    <>
      <circle cx="-4.5" cy="3.5" r="5" fill={GREEN} />
      <circle cx="5" cy="4" r="5" fill={GREEN} />
      <circle cx="0" cy="-4.5" r="5" fill={GREEN} />
      <path
        d="M-6 2h0M3.5 2.500h0M-1.5-6h0"
        stroke="#c9e3a4"
        strokeWidth="2.4"
        {...line}
      />
    </>
  ),
  seafood: (
    <>
      <path
        d="M8-6c-9-6-17 0-15 7 1 4 5 6 9 6"
        stroke="#ee7f5c"
        strokeWidth="6.5"
        {...line}
      />
      <path
        d="M1-10l-1 5M-7-5l4 3M-9 3l5-1M-3 9l2-4"
        stroke="#c9492f"
        strokeWidth="1.3"
        {...line}
      />
      <path d="M2 4l8 0-3 4 2 4-8-2z" fill={RED} />
      <circle cx="7.5" cy="-6.5" r="1.2" fill={NAVY} />
    </>
  ),
};

export function Glyph({ ingredient }: { ingredient: Ingredient }) {
  return <g>{GLYPHS[ingredient]}</g>;
}

const BROWS: Record<Mood, string> = {
  outraged: "M18 25l11 6M46 25l-11 6",
  annoyed: "M18 28l11 2M46 28l-11 2",
  calm: "M19 29h9M36 29h9",
  pleased: "M19 28q4.5-4 9 0M36 28q4.5-4 9 0",
  delighted: "M18 27q5-6 10 0M36 27q5-6 10 0",
};

const MOUTHS: Record<Mood, string> = {
  outraged: "M27 52a5 4 0 0 1 10 0z",
  annoyed: "M26 52q6-5 12 0",
  calm: "M28 50h8",
  pleased: "M25 48q7 7 14 0",
  delighted: "M24 48h16a8 7 0 0 1-16 0z",
};

/** The iaia, who judges the pan. */
export function Iaia({ mood, className }: { mood: Mood; className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 64 64" className={className}>
      <circle cx="32" cy="9" r="8" fill="#c3ced5" />
      <circle cx="32" cy="35" r="26" fill="#dbe3e8" />
      <ellipse cx="32" cy="41" rx="20" ry="21" fill="#f2cfb1" />
      <g fill={YELLOW}>
        <circle cx="10" cy="48" r="3" />
        <circle cx="54" cy="48" r="3" />
      </g>
      <g fill="#fff" stroke={NAVY} strokeWidth="2">
        <circle cx="23.5" cy="38" r="7" />
        <circle cx="40.5" cy="38" r="7" />
        <path d="M30.5 38h3" />
      </g>
      <g fill={NAVY}>
        <circle cx="23.5" cy="38" r="2.5" />
        <circle cx="40.5" cy="38" r="2.5" />
      </g>
      <path d={BROWS[mood]} stroke="#7e8d97" strokeWidth="3" {...line} />
      <path
        d={MOUTHS[mood]}
        stroke={RED}
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill={mood === "outraged" || mood === "delighted" ? RED : "none"}
      />
    </svg>
  );
}
