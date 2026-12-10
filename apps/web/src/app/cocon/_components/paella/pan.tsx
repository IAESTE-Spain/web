import type { Heat, Ingredient } from "./rules";
import styles from "./game.module.css";
import { Glyph } from "./glyphs";

/** What lies in the pan as pieces. Liquids, powders and rice tint it. */
const SOLIDS: readonly Ingredient[] = [
  "chicken",
  "bajoqueta",
  "snails",
  "rabbit",
  "garrofo",
  "chorizo",
  "tomato",
  "rosemary",
  "seafood",
  "artichoke",
  "peas",
  "onion",
  "pepper",
];
const PIECES = 3;
const SPREAD = 76;

/** Evenly spread places, sunflower style: neighbours hold different things. */
const places = Array.from({ length: SOLIDS.length * PIECES }, (_, index) => {
  const angle = index * 2.4;
  const radius = SPREAD * Math.sqrt((index + 0.5) / (SOLIDS.length * PIECES));
  // Each round starts further along the list, or the same thing would repeat
  // along one line.
  const round = Math.floor(index / SOLIDS.length);
  return {
    ingredient: SOLIDS[(index + round * 5) % SOLIDS.length],
    transform: `translate(${(radius * Math.cos(angle)).toFixed(1)} ${(radius * Math.sin(angle)).toFixed(1)}) rotate(${String((index * 67) % 360)}) scale(1.2)`,
  };
});

/** All around the pan but under its handles, at 90 and 270 degrees. */
const FLAMES = Array.from({ length: 20 }, (_, index) => index * 18).filter(
  (angle) => Math.abs((angle % 180) - 90) > 20,
);

function riceColour(has: (item: Ingredient) => boolean, heat?: Heat) {
  if (heat === "charcoal") return "#2b2422";
  return has("saffron") || has("colouring") ? "#f7dc3c" : "#f5ecd0";
}

/** The pan from above, with what is in it and how far it has cooked. */
export function Pan({
  pan,
  heat,
  onFire,
}: {
  pan: readonly Ingredient[];
  heat?: Heat;
  onFire: boolean;
}) {
  const has = (item: Ingredient) => pan.includes(item);
  const burnt = heat === "charcoal";
  return (
    <svg aria-hidden viewBox="-155 -128 310 256" className={styles.pan}>
      {onFire ? (
        <g className={styles.flames}>
          {FLAMES.map((angle, index) => (
            <g
              key={angle}
              transform={`rotate(${String(angle)}) scale(1 ${index % 2 ? "1.02" : "1.08"})`}
            >
              <path
                d="M-13-98c-3-9 6-11 4-21 10 4 18 12 15 21z"
                fill="#cc2333"
              />
              <path d="M-7-98c-1-5 4-7 3-12 6 3 9 7 7 12z" fill="#f7dc3c" />
            </g>
          ))}
        </g>
      ) : null}
      <g fill="none" stroke="#cc2333" strokeWidth="11" strokeLinecap="round">
        <path d="M-96-27c-46-12-46 66 0 54M96-27c46-12 46 66 0 54" />
      </g>
      <circle r="103" fill="#e4eaed" />
      <circle r="95" fill="#b6c2ca" />
      <g
        fill="none"
        stroke="#9fadb7"
        strokeWidth="4"
        strokeLinecap="round"
        strokeDasharray="0 12"
      >
        <circle r="18" />
        <circle r="36" />
        <circle r="54" />
        <circle r="72" />
      </g>
      {has("oil") ? <circle r="88" fill="#e6c34a" opacity="0.8" /> : null}
      {has("paprika") ? <circle r="88" fill="#cc2333" opacity="0.28" /> : null}
      {has("water") ? <circle r="91" fill="#27a9e1" opacity="0.4" /> : null}
      {has("saffron") || has("colouring") ? (
        <circle r="91" fill="#f2d052" opacity="0.9" />
      ) : null}
      {has("rice") ? (
        <>
          <circle r="91" fill={riceColour(has, heat)} />
          <g
            fill="none"
            stroke={burnt ? "#4a3f3a" : "#d6ac22"}
            strokeWidth="2.6"
            strokeLinecap="round"
            strokeDasharray="4 8"
          >
            {[10, 22, 34, 46, 58, 70, 82].map((radius) => (
              <circle key={radius} r={radius} />
            ))}
          </g>
        </>
      ) : null}
      {heat === "soup" ? (
        <g fill="#fff">
          <circle r="91" fillOpacity="0.45" />
          <g fillOpacity="0.7">
            <circle cx="-52" cy="-44" r="9" />
            <circle cx="44" cy="-62" r="6" />
            <circle cx="66" cy="18" r="8" />
            <circle cx="-70" cy="24" r="6" />
            <circle cx="-14" cy="76" r="7" />
            <circle cx="8" cy="-28" r="5" />
          </g>
        </g>
      ) : null}
      {heat === "socarrat" ? (
        <g fill="none" stroke="#a35f2c" strokeLinecap="round">
          <circle r="88" strokeWidth="6" />
          <circle
            r="81"
            strokeWidth="9"
            strokeDasharray="26 19 8 24 40 17 14 30"
          />
        </g>
      ) : null}
      <g className={burnt ? styles.burnt : undefined}>
        {places.map(({ ingredient, transform }) =>
          ingredient && has(ingredient) ? (
            <g key={transform} transform={transform}>
              <g className={styles.piece}>
                <Glyph ingredient={ingredient} />
              </g>
            </g>
          ) : null,
        )}
      </g>
    </svg>
  );
}
