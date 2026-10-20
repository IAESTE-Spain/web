/**
 * Campaign attribution. When the visitor has accepted cookies, the first page
 * of a session that carries `utm_*` parameters keeps them in a session cookie,
 * so a lead sent later credits the campaign that brought the visitor. Without
 * that cookie, the lead form sends the `utm_*` of the page it is on, copied
 * into hidden fields.
 */

export const UTM_COOKIE = "iaeste_utm";

export interface Utm {
  utmSource?: string;
  utmMedium?: string;
  utmCampaign?: string;
}

const PARAMS = {
  utm_source: "utmSource",
  utm_medium: "utmMedium",
  utm_campaign: "utmCampaign",
} as const satisfies Record<string, keyof Utm>;

/** Matches the limit in the shared lead schema. */
const MAX_LENGTH = 200;

function clean(value: unknown): string | undefined {
  if (typeof value !== "string") return undefined;
  const trimmed = value.trim().slice(0, MAX_LENGTH);
  return trimmed || undefined;
}

/** The UTM parameters in a query string, or null when there are none. */
export function utmFromSearchParams(params: URLSearchParams): Utm | null {
  const utm: Utm = {};
  for (const [param, key] of Object.entries(PARAMS)) {
    const value = clean(params.get(param));
    if (value) utm[key] = value;
  }
  return Object.keys(utm).length > 0 ? utm : null;
}

export function serializeUtm(utm: Utm): string {
  return JSON.stringify(utm);
}

/** Reads the cookie value back. Anything malformed counts as no attribution. */
export function parseUtmCookie(value: string | undefined): Utm {
  if (!value) return {};
  try {
    const parsed: unknown = JSON.parse(value);
    if (typeof parsed !== "object" || parsed === null) return {};
    const record = parsed as Record<string, unknown>;
    const utm: Utm = {};
    for (const key of Object.values(PARAMS)) {
      const found = clean(record[key]);
      if (found) utm[key] = found;
    }
    return utm;
  } catch {
    return {};
  }
}

/** The UTM values the lead form carries in hidden fields. */
export function utmFromFormData(formData: FormData): Utm {
  const params = new URLSearchParams();
  for (const name of Object.keys(PARAMS)) {
    const value = formData.get(name);
    if (typeof value === "string") params.set(name, value);
  }
  return utmFromSearchParams(params) ?? {};
}
