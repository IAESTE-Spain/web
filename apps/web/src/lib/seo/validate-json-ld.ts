/**
 * Structural checks for the JSON-LD the site emits, modelled on the required
 * and recommended properties of Google's rich results for each type. Used by
 * the unit tests and by `scripts/check-seo.ts` against a running site.
 *
 * Imported by a plain `tsx` script, so this file uses no path aliases.
 */

type Thing = Record<string, unknown>;

const ORGANIZATION_TYPES = new Set(["Organization", "NGO"]);
const ISO_DATE =
  /^\d{4}-\d{2}-\d{2}(T\d{2}:\d{2}(:\d{2}(\.\d+)?)?(Z|[+-]\d{2}:?\d{2})?)?$/;

function isThing(value: unknown): value is Thing {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function isAbsoluteUrl(value: unknown): boolean {
  if (typeof value !== "string") return false;
  try {
    const url = new URL(value);
    return url.protocol === "https:" || url.protocol === "http:";
  } catch {
    return false;
  }
}

function nonEmpty(value: unknown): boolean {
  return typeof value === "string" && value.trim() !== "";
}

function typeOf(thing: Thing): string {
  const type = thing["@type"];
  return typeof type === "string" ? type : "";
}

/** Every node in the given JSON-LD blocks, including nested `@graph`s. */
export function flattenJsonLd(blocks: unknown[]): Thing[] {
  const nodes: Thing[] = [];
  const visit = (value: unknown) => {
    if (Array.isArray(value)) value.forEach(visit);
    else if (isThing(value)) {
      if (Array.isArray(value["@graph"])) visit(value["@graph"]);
      else nodes.push(value);
    }
  };
  blocks.forEach(visit);
  return nodes;
}

function checkOrganization(node: Thing): string[] {
  const errors: string[] = [];
  if (!nonEmpty(node.name)) errors.push("name is missing");
  if (!isAbsoluteUrl(node.url)) errors.push("url must be an absolute URL");
  if (!isAbsoluteUrl(node.logo)) errors.push("logo must be an absolute URL");
  if (node.sameAs !== undefined) {
    const sameAs = Array.isArray(node.sameAs) ? node.sameAs : [node.sameAs];
    if (!sameAs.every(isAbsoluteUrl)) {
      errors.push("sameAs must list absolute URLs");
    }
  }
  return errors;
}

function checkWebSite(node: Thing): string[] {
  const errors: string[] = [];
  if (!nonEmpty(node.name)) errors.push("name is missing");
  if (!isAbsoluteUrl(node.url)) errors.push("url must be an absolute URL");
  return errors;
}

function checkReference(value: unknown, label: string): string[] {
  if (!isThing(value)) return [`${label} is missing`];
  if (nonEmpty(value["@id"]) || nonEmpty(value.name)) return [];
  return [`${label} needs a name or an @id`];
}

function checkArticle(node: Thing): string[] {
  const errors: string[] = [];
  if (!nonEmpty(node.headline)) errors.push("headline is missing");
  else if ((node.headline as string).length > 110) {
    errors.push("headline is longer than 110 characters");
  }
  if (
    typeof node.datePublished !== "string" ||
    !ISO_DATE.test(node.datePublished)
  ) {
    errors.push("datePublished must be an ISO 8601 date");
  }
  if (
    node.dateModified !== undefined &&
    (typeof node.dateModified !== "string" || !ISO_DATE.test(node.dateModified))
  ) {
    errors.push("dateModified must be an ISO 8601 date");
  }
  if (!isAbsoluteUrl(node.image)) errors.push("image must be an absolute URL");
  if (!isAbsoluteUrl(node.mainEntityOfPage)) {
    errors.push("mainEntityOfPage must be an absolute URL");
  }
  errors.push(...checkReference(node.author, "author"));
  errors.push(...checkReference(node.publisher, "publisher"));
  return errors;
}

function checkEvent(node: Thing): string[] {
  const errors: string[] = [];
  if (!nonEmpty(node.name)) errors.push("name is missing");
  if (typeof node.startDate !== "string" || !ISO_DATE.test(node.startDate)) {
    errors.push("startDate must be an ISO 8601 date");
  }
  if (
    node.endDate !== undefined &&
    (typeof node.endDate !== "string" || !ISO_DATE.test(node.endDate))
  ) {
    errors.push("endDate must be an ISO 8601 date");
  }
  const location = node.location;
  if (!isThing(location)) errors.push("location is missing");
  else if (typeOf(location) === "VirtualLocation") {
    if (!isAbsoluteUrl(location.url)) {
      errors.push("location.url must be an absolute URL");
    }
  } else if (typeOf(location) === "Place") {
    if (!nonEmpty(location.name) && !isThing(location.address)) {
      errors.push("location needs a name or an address");
    }
    if (!isThing(location.address)) errors.push("location.address is missing");
  } else {
    errors.push("location must be a Place or a VirtualLocation");
  }
  for (const key of ["eventStatus", "eventAttendanceMode"] as const) {
    const value = node[key];
    if (
      value !== undefined &&
      !(typeof value === "string" && value.startsWith("https://schema.org/"))
    ) {
      errors.push(`${key} must be a schema.org URL`);
    }
  }
  errors.push(...checkReference(node.organizer, "organizer"));
  return errors;
}

function checkFaqPage(node: Thing): string[] {
  const entities = node.mainEntity;
  if (!Array.isArray(entities) || entities.length === 0) {
    return ["mainEntity must list at least one Question"];
  }
  const errors: string[] = [];
  entities.forEach((entity, index) => {
    if (!isThing(entity) || typeOf(entity) !== "Question") {
      errors.push(`mainEntity[${index}] must be a Question`);
      return;
    }
    if (!nonEmpty(entity.name))
      errors.push(`mainEntity[${index}].name is missing`);
    const answer = entity.acceptedAnswer;
    if (
      !isThing(answer) ||
      typeOf(answer) !== "Answer" ||
      !nonEmpty(answer.text)
    ) {
      errors.push(
        `mainEntity[${index}].acceptedAnswer needs an Answer with text`,
      );
    }
  });
  return errors;
}

/**
 * Problems with a page's JSON-LD, one message each. `@id` references must
 * point at a node on the same page.
 */
export function validateJsonLd(blocks: unknown[]): string[] {
  const errors: string[] = [];
  for (const block of blocks) {
    const roots = Array.isArray(block) ? block : [block];
    for (const root of roots) {
      if (!isThing(root) || root["@context"] !== "https://schema.org") {
        errors.push('every block needs "@context": "https://schema.org"');
      }
    }
  }

  const nodes = flattenJsonLd(blocks);
  const ids = new Set(
    nodes.map((node) => node["@id"]).filter((id): id is string => nonEmpty(id)),
  );

  for (const node of nodes) {
    const type = typeOf(node);
    const prefix = type || "(untyped)";
    let problems: string[] = [];
    if (!type) problems = ["@type is missing"];
    else if (ORGANIZATION_TYPES.has(type)) problems = checkOrganization(node);
    else if (type === "WebSite") problems = checkWebSite(node);
    else if (type === "Article") problems = checkArticle(node);
    else if (type === "Event") problems = checkEvent(node);
    else if (type === "FAQPage") problems = checkFaqPage(node);
    errors.push(...problems.map((problem) => `${prefix}: ${problem}`));

    for (const key of ["author", "publisher", "organizer"]) {
      const ref = node[key];
      if (
        isThing(ref) &&
        Object.keys(ref).length === 1 &&
        nonEmpty(ref["@id"])
      ) {
        if (!ids.has(ref["@id"] as string)) {
          errors.push(
            `${prefix}: ${key} refers to ${String(ref["@id"])}, which is not on the page`,
          );
        }
      }
    }
  }
  return errors;
}

/** The `@type`s present, for coverage checks across a whole site. */
export function jsonLdTypes(blocks: unknown[]): string[] {
  return flattenJsonLd(blocks).map(typeOf).filter(Boolean);
}
