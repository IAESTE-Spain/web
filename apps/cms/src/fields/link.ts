import type { Field, GroupField } from "payload";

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
            condition: (_, sibling) => sibling.type !== "external",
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
