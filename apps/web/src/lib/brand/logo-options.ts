import { z } from "zod";

export const logoLayouts = ["horizontal", "vertical"] as const;
export const logoColours = ["navy", "white"] as const;
export const logoFrames = ["none", "background", "square"] as const;
export const logoCases = ["capitals", "typed", "title", "lower"] as const;
export const logoWeights = [400, 600, 700] as const;
export const logoPositions = ["below", "beside"] as const;

export type LogoCase = (typeof logoCases)[number];
export type LogoWeight = (typeof logoWeights)[number];

export const NAME_MAX = 40;
export const SIZE_RANGE = { min: 60, max: 140 } as const;
export const TRACKING_RANGE = { min: 0, max: 250 } as const;

const line = (min: number) =>
  z
    .string()
    .trim()
    .min(min)
    .max(NAME_MAX)
    .refine((text) => !/\p{Cc}/u.test(text), "Control characters");

/** Options anyone gets: the official format with their committee's name. */
const standard = z.object({
  name: z
    .string()
    .trim()
    .transform((text) => text.replace(/^IAESTE\s+/i, ""))
    .pipe(line(1)),
  layout: z.enum(logoLayouts).default("horizontal"),
  colour: z.enum(logoColours).default("navy"),
  frame: z.enum(logoFrames).default("none"),
});

/** Options that only count with `custom=1`, each defaulting to the standard. */
const custom = z.object({
  line2: line(0).default(""),
  size: z.coerce
    .number()
    .int()
    .min(SIZE_RANGE.min)
    .max(SIZE_RANGE.max)
    .default(100),
  case: z.enum(logoCases).default("capitals"),
  weight: z.coerce.number().pipe(z.literal(logoWeights)).default(400),
  tracking: z.coerce
    .number()
    .int()
    .min(TRACKING_RANGE.min)
    .max(TRACKING_RANGE.max)
    .default(100),
  position: z.enum(logoPositions).default("below"),
});

export type CustomOptions = z.output<typeof custom>;
export type LogoOptions = z.output<typeof standard> &
  CustomOptions & { custom: boolean };

export const customDefaults: CustomOptions = custom.parse({});

export const defaultLogoOptions: Omit<LogoOptions, "name"> = {
  ...standard.omit({ name: true }).parse({}),
  ...customDefaults,
  custom: false,
};

export type LogoQueryResult =
  { ok: true; options: LogoOptions } | { ok: false; error: string };

/**
 * Reads the options from a query string. The custom ones are read only
 * with `custom=1`; otherwise they are the standard whatever the query says.
 */
export function parseLogoQuery(params: URLSearchParams): LogoQueryResult {
  const raw = Object.fromEntries(params);
  const isCustom = raw.custom === "1";
  const base = standard.safeParse(raw);
  if (!base.success) return invalid(base.error);
  const extra = custom.safeParse(isCustom ? raw : {});
  if (!extra.success) return invalid(extra.error);
  return {
    ok: true,
    options: { ...base.data, ...extra.data, custom: isCustom },
  };
}

function invalid(error: z.ZodError): LogoQueryResult {
  const issue = error.issues[0];
  const field = issue?.path.length ? issue.path.join(".") : "query";
  return {
    ok: false,
    error: `Invalid ${field}: ${issue?.message ?? "bad value"}`,
  };
}

/** The query string for `options`, with the custom ones only when `custom`. */
export function logoQuery(options: LogoOptions): string {
  const params = new URLSearchParams({
    name: options.name,
    layout: options.layout,
    colour: options.colour,
    frame: options.frame,
  });
  if (options.custom) {
    params.set("custom", "1");
    for (const key of Object.keys(customDefaults) as (keyof CustomOptions)[]) {
      params.set(key, String(options[key]));
    }
  }
  return params.toString();
}

/** The custom options that differ from the standard. */
export function changedOptions(options: LogoOptions): (keyof CustomOptions)[] {
  return (Object.keys(customDefaults) as (keyof CustomOptions)[]).filter(
    (key) => options[key] !== customDefaults[key],
  );
}
