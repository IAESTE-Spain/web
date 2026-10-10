import type { Field, FieldHook, TextFieldSingleValidation } from "payload";
import { slugField } from "payload";

import { isValidSlug, slugify } from "../lib/slugify";

/**
 * Normalises a hand-typed slug ("Mi Página" becomes `mi-pagina`) and, when
 * the slug is empty, fills it from the source field. Payload's own slug hook
 * runs after validation, so documents created through the API would
 * otherwise fail a required slug.
 */
export function normaliseSlug(useAsSlug: string): FieldHook {
  return ({ value: incoming, siblingData }) => {
    const value = incoming as unknown;
    const source = (siblingData as Record<string, unknown>)[useAsSlug];
    const raw =
      typeof value === "string" && value !== ""
        ? value
        : typeof source === "string"
          ? source
          : undefined;
    if (raw === undefined) return value;
    const normalised = slugify(raw);
    return isValidSlug(normalised) ? normalised : value;
  };
}

interface SlugOptions {
  /** Drop the unique index, for slugs unique within a narrower scope. */
  disableUnique?: boolean;
  validate?: TextFieldSingleValidation;
}

/**
 * Localised URL slug, generated from `title` in each language until the
 * editor changes it by hand or the document is published. Unique per locale
 * unless `disableUnique`: two posts can share a slug only if it is in
 * different languages.
 */
export function localizedSlugField(
  useAsSlug = "title",
  { disableUnique = false, validate }: SlugOptions = {},
): Field {
  return slugField({
    useAsSlug,
    localized: true,
    disableUnique,
    // Required on publish only; drafts may still be untitled.
    required: false,
    slugify: ({ valueToSlugify }) =>
      typeof valueToSlugify === "string" ? slugify(valueToSlugify) : undefined,
    overrides: (row) => {
      for (const field of row.fields) {
        if (!("name" in field)) continue;
        if (field.name === "slug" && field.type === "text") {
          field.label = "Slug (URL)";
          if (validate) field.validate = validate;
          field.admin = {
            ...field.admin,
            description:
              "Parte final de la dirección de la página. Se genera a partir del título en cada idioma; cámbiala solo si es necesario, porque romperá los enlaces existentes.",
          };
          field.hooks = {
            ...field.hooks,
            beforeValidate: [
              ...(field.hooks?.beforeValidate ?? []),
              normaliseSlug(useAsSlug),
            ],
          };
        }
        if (field.name === "generateSlug" && field.type === "checkbox") {
          field.label = "Generar automáticamente";
        }
      }
      return row;
    },
  });
}
