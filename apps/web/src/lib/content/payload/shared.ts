import type {
  Closing,
  CommitteePageLink,
  Fact,
  Locale,
  SectionIntro,
  SeoFields,
} from "../types";
import type { Maybe, WireCta, WireSection, WireSeo, WireStat } from "./wire";
import { mapLink } from "./links";
import { mapMedia } from "./media";
import { str } from "./text";

/** What every mapper needs besides the document. */
export interface MapContext {
  locale: Locale;
  /** Public origin of the CMS, for media URLs sent to the browser. */
  mediaOrigin: string;
  /**
   * The published pages of the committee whose site is read, by id. Menus
   * and links reach only these; a link to any other page is dropped.
   */
  pages?: ReadonlyMap<string, CommitteePageLink>;
}

export { str } from "./text";

export const id = (value: number | string) => String(value);

export function mapSeo(
  seo: Maybe<WireSeo>,
  ctx: MapContext,
): SeoFields | undefined {
  if (!seo) return undefined;
  const result: SeoFields = {};
  const title = str(seo.title);
  const description = str(seo.description);
  const image = mapMedia(seo.image, ctx.mediaOrigin);
  if (title) result.title = title;
  if (description) result.description = description;
  if (image) result.image = image;
  return Object.keys(result).length > 0 ? result : undefined;
}

/** A section heading; undefined when the editor left the heading empty. */
export function mapIntro(
  section: Maybe<WireSection>,
): SectionIntro | undefined {
  const title = str(section?.heading);
  if (!title) return undefined;
  const lead = str(section?.intro);
  return lead ? { title, lead } : { title };
}

/** Figures need both a value and a label to be shown. */
export function mapStats(stats: Maybe<WireStat[]>): Fact[] {
  return (stats ?? []).flatMap((stat) => {
    const value = str(stat.value);
    const label = str(stat.label);
    return value && label ? [{ value, label }] : [];
  });
}

export function mapClosing(
  cta: Maybe<WireCta>,
  ctx: MapContext,
): Closing | undefined {
  const title = str(cta?.heading);
  if (!title) return undefined;
  const lead = str(cta?.body);
  const image = mapMedia(cta?.image, ctx.mediaOrigin);
  const primary = mapLink(cta?.button);
  return {
    title,
    ...(lead ? { lead } : {}),
    ...(image ? { image } : {}),
    ...(primary ? { primary } : {}),
  };
}

/** Removes keys whose value is undefined, so objects compare cleanly. */
export function compact<T extends object>(value: T): T {
  return Object.fromEntries(
    Object.entries(value).filter(([, entry]) => entry !== undefined),
  ) as T;
}
