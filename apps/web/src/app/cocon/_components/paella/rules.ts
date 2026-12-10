/**
 * - `essential`: the ten that nine in ten Valencian home cooks use (UCV
 *   study, 2022). The rice does not cook without them.
 * - `welcome`: common extras nobody argues about.
 * - `debatable`: Valencians disagree, so it never costs the verdict.
 * - `crime`: makes it "arròs amb coses".
 */
export type Kind = "essential" | "welcome" | "debatable" | "crime";

/**
 * The step of the recipe each ingredient goes in at: oil, meat, vegetables,
 * paprika, water, what simmers in it, rice, rosemary. No time is right for a
 * crime, so it has none. The order is mixed up on purpose: it is the order
 * of the pantry's buttons.
 */
const RULES = {
  chicken: ["essential", 2],
  peas: ["crime", 0],
  garrofo: ["essential", 6],
  saffron: ["essential", 6],
  onion: ["debatable", 3],
  oil: ["essential", 1],
  chorizo: ["crime", 0],
  rosemary: ["welcome", 8],
  bajoqueta: ["essential", 3],
  water: ["essential", 5],
  colouring: ["debatable", 6],
  rabbit: ["essential", 2],
  seafood: ["crime", 0],
  tomato: ["essential", 3],
  snails: ["welcome", 6],
  pepper: ["debatable", 3],
  salt: ["essential", 6],
  rice: ["essential", 7],
  artichoke: ["debatable", 3],
  paprika: ["welcome", 4],
} as const satisfies Record<string, readonly [Kind, number]>;

export type Ingredient = keyof typeof RULES;
export type Crime = Ingredient | "stir";
type Pan = readonly Ingredient[];

export const PANTRY = Object.keys(RULES) as Ingredient[];

export function kindOf(ingredient: Ingredient): Kind {
  return RULES[ingredient][0];
}

function stepOf(ingredient: Ingredient): number {
  return RULES[ingredient][1];
}

/**
 * What the recipe needs next before `ingredient` can go in, or before the
 * rice can cook when there is none. Empty when it can.
 */
export function neededFirst(pan: Pan, ingredient?: Ingredient): Ingredient[] {
  const limit = ingredient ? stepOf(ingredient) : Infinity;
  const missing = PANTRY.filter(
    (item) =>
      kindOf(item) === "essential" &&
      stepOf(item) < limit &&
      !pan.includes(item),
  );
  const next = Math.min(...missing.map(stepOf));
  return missing.filter((item) => stepOf(item) === next);
}

/** Whether the recipe has moved past an optional ingredient's step. */
export function isTooLate(pan: Pan, ingredient: Ingredient): boolean {
  const kind = kindOf(ingredient);
  return (
    (kind === "welcome" || kind === "debatable") &&
    pan.some(
      (item) =>
        kindOf(item) === "essential" && stepOf(item) > stepOf(ingredient),
    )
  );
}

export function crimesIn(pan: Pan): Ingredient[] {
  return pan.filter((item) => kindOf(item) === "crime");
}

/** From the angriest to the happiest. */
export const MOODS = [
  "outraged",
  "annoyed",
  "calm",
  "pleased",
  "delighted",
] as const;
export type Mood = (typeof MOODS)[number];

const START = 4;
const POINTS: Record<Kind, number> = {
  essential: 0.5,
  welcome: 0.5,
  debatable: -1,
  crime: -6,
};
const SLIP = -0.5;
/** However well the rest goes, a crime in the pan leaves her annoyed. */
const MAX_WITH_CRIME = 3;

/**
 * How happy the iaia is with the pan so far. `slips` are the things tried at
 * the wrong time and the crimes taken back out.
 */
export function moodOf({
  pan,
  slips,
  stirred,
}: {
  pan: Pan;
  slips: number;
  stirred: boolean;
}): Mood {
  let score = START + slips * SLIP + (stirred ? POINTS.crime : 0);
  for (const item of pan) score += POINTS[kindOf(item)];
  if (stirred || crimesIn(pan).length > 0) {
    score = Math.min(score, MAX_WITH_CRIME);
  }
  const level = Math.floor(score / 2);
  return MOODS[Math.max(0, Math.min(level, MOODS.length - 1))] ?? "calm";
}

export type Heat = "soup" | "socarrat" | "charcoal";

/** How the rice is after each second on the heat. */
export const HEAT: readonly Heat[] = [
  ...Array<Heat>(7).fill("soup"),
  ...Array<Heat>(3).fill("socarrat"),
  ...Array<Heat>(2).fill("charcoal"),
];

export function heatAt(second: number): Heat {
  return HEAT[second] ?? "charcoal";
}

export interface Verdict {
  result: Heat | "crime";
  crimes: Crime[];
  debatable: Ingredient[];
}

/** A crime decides the verdict however well the rice was cooked. */
export function judge({
  pan,
  stirred,
  second,
}: {
  pan: Pan;
  stirred: boolean;
  second: number;
}): Verdict {
  const crimes: Crime[] = crimesIn(pan);
  if (stirred) crimes.push("stir");
  return {
    result: crimes.length > 0 ? "crime" : heatAt(second),
    crimes,
    debatable: pan.filter((item) => kindOf(item) === "debatable"),
  };
}
