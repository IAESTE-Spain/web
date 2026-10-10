import type { Field, FieldHook, GroupField } from "payload";

import { committeeIdOf } from "../lib/preview-origin";
import { webOrMailUrl } from "./validators";

/**
 * Pages of the public site that a button can point to. The site maps each
 * key to its localised URL (`students` is `/es/estudiantes` and
 * `/en/students`), so editors never type internal paths.
 */
export const internalPages = [
  { label: "Inicio", value: "home" },
  { label: "Quiénes somos", value: "about" },
  { label: "Estudiantes", value: "students" },
  { label: "Empresas", value: "companies" },
  { label: "Universidades", value: "universities" },
  { label: "Participa", value: "join" },
  { label: "Contacto", value: "contact" },
  { label: "Experiencias", value: "experiences" },
  { label: "Blog", value: "posts" },
  { label: "Eventos", value: "events" },
  { label: "Comités locales", value: "committees" },
  { label: "Preguntas frecuentes", value: "faq" },
  { label: "Formulario de interés", value: "interest-form" },
] as const;

export type InternalPage = (typeof internalPages)[number]["value"];

interface LinkOptions {
  name: string;
  label: string;
  description?: string;
  required?: boolean;
  /**
   * Also offer the committee's own pages (`committee-pages`). Only links in
   * committee site sections use it.
   */
  committeePages?: boolean;
}

const isId = (value: unknown): value is number | string =>
  typeof value === "number" || typeof value === "string";

/**
 * Drops pages of other committees from a draft of a committee site or
 * page, for relationships to `committee-pages`. Drafts skip validation, so
 * `filterOptions` alone would let an editor store another committee's page,
 * whose title and slug the draft endpoint would then put in their preview.
 * A publish is left to validation, which refuses those pages on the field.
 */
export const ownCommitteePagesOnly: FieldHook = async ({
  data,
  originalDoc,
  req,
  value,
}) => {
  const doc = (data ?? {}) as { committee?: unknown; _status?: unknown };
  // Draft saves, which skip validation, always arrive here as `draft`.
  if (doc._status === "published") return value as unknown;
  const ids = (Array.isArray(value) ? value : [value]).filter(isId);
  const committee =
    committeeIdOf(doc) ??
    committeeIdOf((originalDoc ?? {}) as { committee?: unknown });
  if (ids.length === 0 || committee === null) return value as unknown;

  const { docs } = await req.payload.find({
    collection: "committee-pages",
    where: {
      and: [{ id: { in: ids } }, { committee: { equals: committee } }],
    },
    select: { committee: true },
    depth: 0,
    pagination: false,
    trash: true,
    req,
  });
  const own = new Set(docs.map((page) => String(page.id)));
  const keep = (id: unknown) => isId(id) && own.has(String(id));
  return Array.isArray(value)
    ? value.filter(keep)
    : keep(value)
      ? (value as unknown)
      : null;
};

/** One of the pages of the committee that owns the site or page. */
function committeePageField(): Field {
  return {
    name: "committeePage",
    type: "relationship",
    relationTo: "committee-pages",
    label: "Página del comité",
    filterOptions: ({ data }) => {
      const committee = committeeIdOf(data as { committee?: unknown });
      return committee === null ? true : { committee: { equals: committee } };
    },
    hooks: { beforeChange: [ownCommitteePagesOnly] },
    admin: {
      width: "50%",
      condition: (_, sibling) => sibling.type === "committeePage",
    },
  };
}

/**
 * A button or link: visible text plus a destination, either one of the
 * site's pages or an external URL.
 */
export function linkField({
  name,
  label,
  description,
  required = false,
  committeePages = false,
}: LinkOptions): GroupField {
  const fields: Field[] = [
    {
      name: "label",
      type: "text",
      label: "Texto del botón",
      localized: true,
      required,
    },
    {
      type: "row",
      fields: [
        {
          name: "type",
          type: "radio",
          label: "Destino",
          defaultValue: "internal",
          options: [
            { label: "Página del sitio", value: "internal" },
            { label: "Dirección externa", value: "external" },
            ...(committeePages
              ? [{ label: "Página del comité", value: "committeePage" }]
              : []),
          ],
          admin: { layout: "horizontal", width: "50%" },
        },
        {
          name: "page",
          type: "select",
          label: "Página",
          options: [...internalPages],
          admin: {
            width: "50%",
            condition: (_, sibling) =>
              sibling.type !== "external" && sibling.type !== "committeePage",
          },
        },
        {
          name: "url",
          type: "text",
          label: "URL",
          admin: {
            width: "50%",
            placeholder: "https://",
            condition: (_, sibling) => sibling.type === "external",
          },
          validate: webOrMailUrl,
        },
        ...(committeePages ? [committeePageField()] : []),
      ],
    },
  ];

  return {
    name,
    type: "group",
    label,
    admin: description ? { description } : undefined,
    fields,
  };
}
