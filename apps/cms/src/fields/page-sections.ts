import type { ArrayField, Field, GroupField } from "payload";

import { richTextEditor } from "../lib/lexical";
import { linkField } from "./link";

/**
 * Structured building blocks for the fixed pages. Each page global composes
 * these into named slots, so the site's layout stays designed while the text
 * and images stay editable.
 */

interface HeroOptions {
  image?: boolean;
  primaryCta?: boolean;
  secondaryCta?: boolean;
}

export function heroField({
  image = true,
  primaryCta = true,
  secondaryCta = false,
}: HeroOptions = {}): GroupField {
  const fields: Field[] = [
    {
      name: "eyebrow",
      type: "text",
      label: "Antetítulo",
      localized: true,
      admin: { description: "Texto corto sobre el título. Opcional." },
    },
    {
      name: "heading",
      type: "text",
      label: "Título",
      localized: true,
      required: true,
    },
    {
      name: "subheading",
      type: "textarea",
      label: "Subtítulo",
      localized: true,
    },
  ];

  if (image) {
    fields.push({
      name: "image",
      type: "upload",
      relationTo: "media",
      label: "Imagen de fondo",
      admin: {
        description:
          "Foto real del grupo o de prácticas, en horizontal y de al menos 2000 px de ancho.",
      },
    });
  }
  if (primaryCta) {
    fields.push(linkField({ name: "primaryCta", label: "Botón principal" }));
  }
  if (secondaryCta) {
    fields.push(linkField({ name: "secondaryCta", label: "Botón secundario" }));
  }

  return {
    name: "hero",
    type: "group",
    label: "Cabecera",
    fields,
  };
}

interface SectionOptions {
  name: string;
  label: string;
  description?: string;
  /** Extra slots after the heading and intro. */
  fields?: Field[];
}

/** A section heading with an optional intro paragraph. */
export function sectionField({
  name,
  label,
  description,
  fields = [],
}: SectionOptions): GroupField {
  return {
    name,
    type: "group",
    label,
    admin: description ? { description } : undefined,
    fields: [
      {
        name: "heading",
        type: "text",
        label: "Título de la sección",
        localized: true,
      },
      {
        name: "intro",
        type: "textarea",
        label: "Introducción",
        localized: true,
      },
      ...fields,
    ],
  };
}

interface TextSectionOptions {
  name: string;
  label: string;
}

/** A section of running text with a heading and an optional image. */
export function textSectionField({
  name,
  label,
}: TextSectionOptions): GroupField {
  return {
    name,
    type: "group",
    label,
    fields: [
      {
        name: "heading",
        type: "text",
        label: "Título de la sección",
        localized: true,
      },
      {
        name: "body",
        type: "richText",
        label: "Texto",
        localized: true,
        editor: richTextEditor,
      },
      {
        name: "image",
        type: "upload",
        relationTo: "media",
        label: "Imagen",
      },
    ],
  };
}

interface ItemsOptions {
  name?: string;
  label?: string;
  singular?: string;
  maxRows?: number;
}

/** A list of short cards: title plus a sentence or two. */
export function itemsField({
  name = "items",
  label = "Elementos",
  singular = "Elemento",
  maxRows = 8,
}: ItemsOptions = {}): ArrayField {
  return {
    name,
    type: "array",
    label,
    labels: { singular, plural: label },
    maxRows,
    admin: { initCollapsed: true },
    fields: [
      {
        name: "title",
        type: "text",
        label: "Título",
        localized: true,
        required: true,
      },
      {
        name: "description",
        type: "textarea",
        label: "Descripción",
        localized: true,
      },
    ],
  };
}

/** Numbered steps of a process, in order. */
export function stepsField(name = "steps"): ArrayField {
  return itemsField({ name, label: "Pasos", singular: "Paso", maxRows: 8 });
}

/** Figures the site shows as large numbers, each with a short label. */
export function statsField(name = "stats"): ArrayField {
  return {
    name,
    type: "array",
    label: "Cifras",
    labels: { singular: "Cifra", plural: "Cifras" },
    maxRows: 4,
    admin: {
      initCollapsed: true,
      description: "Hasta cuatro cifras que la web muestra en grande.",
    },
    fields: [
      {
        type: "row",
        fields: [
          {
            name: "value",
            type: "text",
            label: "Valor",
            required: true,
            admin: { width: "30%", placeholder: "100+" },
          },
          {
            name: "label",
            type: "text",
            label: "Qué mide",
            localized: true,
            required: true,
            admin: { width: "70%", placeholder: "países con prácticas" },
          },
        ],
      },
    ],
  };
}

interface CtaBandOptions {
  name?: string;
  label?: string;
  image?: boolean;
  /** Let the button point at one of the committee's own pages. */
  committeePages?: boolean;
}

/** A full-width call to action: heading, text, button and optional photo. */
export function ctaBandField({
  name = "cta",
  label = "Llamada a la acción",
  image = true,
  committeePages = false,
}: CtaBandOptions = {}): GroupField {
  const fields: Field[] = [
    {
      name: "heading",
      type: "text",
      label: "Título",
      localized: true,
    },
    {
      name: "body",
      type: "textarea",
      label: "Texto",
      localized: true,
    },
    linkField({ name: "button", label: "Botón", committeePages }),
  ];
  if (image) {
    fields.push({
      name: "image",
      type: "upload",
      relationTo: "media",
      label: "Imagen de fondo",
    });
  }
  return { name, type: "group", label, fields };
}
