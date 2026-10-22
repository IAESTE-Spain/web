import type { Field, GlobalConfig, Tab } from "payload";

import type { ComponentDemoKey } from "@iaeste/content-seed/brand-components";
import type { BrandSwatchToken } from "@iaeste/content-seed/brand-es";

import { hiddenFromCommitteeEditors } from "../access/committee";
import {
  editorsAndAdministrators,
  publishedGlobalOrEditors,
} from "../access/roles";
import { completenessField } from "../fields/completeness";
import { revalidateGlobalChange } from "../hooks/revalidate";
import { globalPreview } from "../lib/preview";

const text = (name: string, label: string, description?: string): Field => ({
  name,
  type: "text",
  label,
  localized: true,
  required: true,
  ...(description ? { admin: { description } } : {}),
});

const paragraph = (
  name: string,
  label: string,
  description?: string,
): Field => ({
  name,
  type: "textarea",
  label,
  localized: true,
  required: true,
  ...(description ? { admin: { description } } : {}),
});

/** A short title with a sentence or two under it. */
const note = (name: string, label: string, extra: Field[] = []): Field => ({
  name,
  type: "group",
  label,
  fields: [text("title", "Título"), paragraph("body", "Texto"), ...extra],
});

const heading = (description?: string) =>
  text("heading", "Título de la sección", description);
const lead = () => paragraph("lead", "Introducción");

const rules = (
  name: string,
  label: string,
  fields: Field[],
  maxRows: number,
): Field => ({
  name,
  type: "array",
  label,
  labels: { singular: "Pauta", plural: "Pautas" },
  maxRows,
  fields,
});

const swatchLabels: Record<BrandSwatchToken, string> = {
  navy: "Azul marino (#0B3D59)",
  blue: "Azul (#1A84D7)",
  blueStrong: "Azul intenso (#1776C0)",
  blueSecondary: "Azul secundario (#1B75BB)",
  sky: "Celeste (#6AB3ED)",
  paper: "Papel (#F9F9F9)",
  line: "Gris claro (#E1E1E1)",
  grey: "Gris (#7A7A7A)",
  ink: "Tinta (#1A1A1A)",
};

const componentLabels: Record<ComponentDemoKey, string> = {
  surfaces: "Fondos",
  headings: "Encabezado de sección",
  buttons: "Botones",
  links: "Enlaces en el texto",
  badges: "Etiquetas",
  cards: "Tarjetas",
  fields: "Campos de formulario",
  icons: "Iconos",
  corners: "Esquinas y sombras",
};

const group = (name: string, fields: Field[]): Field => ({
  name,
  type: "group",
  label: false,
  fields,
});

const tabs: Tab[] = [
  {
    label: "Portada",
    fields: [
      {
        name: "hero",
        type: "group",
        label: "Cabecera",
        fields: [
          text("eyebrow", "Antetítulo"),
          text("heading", "Título"),
          paragraph("lead", "Introducción"),
        ],
      },
      {
        name: "tools",
        type: "group",
        label: "Herramientas",
        admin: {
          description:
            "Las tarjetas del principio. Cada una lleva a su herramienta.",
        },
        fields: (
          [
            ["posts", "Publicaciones para redes"],
            ["generator", "Generador de logos"],
            ["certificate", "Certificados"],
            ["covers", "Portadas de perfil"],
          ] as const
        ).map(([name, label]) =>
          note(name, label, [text("cta", "Texto del botón")]),
        ),
      },
    ],
  },
  {
    label: "Logo",
    fields: [
      group("logo", [
        heading(),
        lead(),
        text("cta", "Botón a la página de logos"),
        note("horizontal", "Versión horizontal"),
        note("vertical", "Versión vertical"),
        rules(
          "rules",
          "Reglas",
          [text("title", "Título"), paragraph("body", "Texto")],
          4,
        ),
        text("dontsHeading", "Título de «lo que no hacemos»"),
        rules("donts", "Lo que no hacemos", [paragraph("text", "Texto")], 8),
      ]),
    ],
  },
  {
    label: "Color y letra",
    fields: [
      group("colour", [
        heading(),
        lead(),
        {
          name: "swatches",
          type: "array",
          label: "Colores",
          labels: { singular: "Color", plural: "Colores" },
          admin: {
            description:
              "El valor de cada color es el de la web y no se cambia aquí; aquí se nombra y se explica para qué sirve.",
          },
          fields: [
            {
              name: "token",
              type: "select",
              label: "Color",
              required: true,
              options: Object.entries(swatchLabels).map(([value, label]) => ({
                value,
                label,
              })),
            },
            text("name", "Nombre"),
            text("use", "Para qué se usa"),
          ],
        },
        text("gradientsHeading", "Título de los degradados"),
        paragraph("gradientsBody", "Texto de los degradados"),
      ]),
      group("type", [
        heading(),
        lead(),
        note("typeface", "Letra de la web"),
        note("futura", "Futura"),
        note("sentenceCase", "Mayúsculas"),
        text("sample", "Frase de muestra"),
      ]),
    ],
  },
  {
    label: "Componentes",
    fields: [
      group("components", [
        heading(),
        lead(),
        {
          name: "items",
          type: "array",
          label: "Componentes",
          labels: { singular: "Componente", plural: "Componentes" },
          admin: {
            description:
              "Cada componente se muestra en vivo junto a su texto. El ejemplo es el de la web y no se cambia aquí.",
          },
          fields: [
            {
              name: "key",
              type: "select",
              label: "Ejemplo",
              required: true,
              options: Object.entries(componentLabels).map(
                ([value, label]) => ({ value, label }),
              ),
            },
            text("title", "Título"),
            paragraph("body", "Texto"),
          ],
        },
      ]),
    ],
  },
  {
    label: "Tono y web",
    fields: [
      group("voice", [
        heading(),
        lead(),
        rules("rules", "Pautas", [paragraph("text", "Texto")], 8),
        text("before", "Ejemplo de cómo no escribir"),
        text("after", "El mismo ejemplo bien escrito"),
      ]),
      group("web", [
        heading(),
        lead(),
        rules(
          "rules",
          "Pautas",
          [text("title", "Título"), paragraph("body", "Texto")],
          8,
        ),
      ]),
    ],
  },
  {
    label: "Fotos y redes",
    fields: [
      group("photos", [
        heading(),
        lead(),
        rules("rules", "Pautas", [paragraph("text", "Texto")], 8),
        text("filesHeading", "Título de las fotos para descargar"),
        paragraph("filesBody", "Texto de las fotos para descargar"),
      ]),
      group("social", [
        heading(),
        lead(),
        note("feed", "Formato post"),
        note("story", "Formato historia"),
        note("tagging", "A quién etiquetar"),
        note("alt", "Texto alternativo"),
        text("coversHeading", "Título de las portadas"),
        paragraph("coversBody", "Texto de las portadas"),
      ]),
      group("documents", [
        heading(
          "Sección final con los archivos de «Más archivos». Solo se ve si hay alguno.",
        ),
        lead(),
      ]),
    ],
  },
  {
    label: "Herramientas",
    description:
      "La cabecera de cada herramienta. Las etiquetas de los formularios y los botones son fijas.",
    fields: [
      {
        name: "logosPage",
        type: "group",
        label: "Logos",
        fields: [
          heading(),
          lead(),
          paragraph("note", "Nota al final de la página"),
        ],
      },
      {
        name: "generatorPage",
        type: "group",
        label: "Generador de logos",
        fields: [heading(), lead()],
      },
      {
        name: "postsPage",
        type: "group",
        label: "Publicaciones para redes",
        fields: [
          heading(),
          lead(),
          paragraph(
            "captionTip",
            "Consejo para el texto de la publicación",
            "Aparece debajo de la vista previa.",
          ),
        ],
      },
      {
        name: "certificatePage",
        type: "group",
        label: "Certificados",
        fields: [heading(), lead()],
      },
      {
        name: "coversPage",
        type: "group",
        label: "Portadas de perfil",
        fields: [heading(), lead()],
      },
    ],
  },
];

/**
 * The brand guide at /marca and the headers of its tools. The layout,
 * the colour values and the logo files are in code; this holds the words.
 * Downloadable files are in the `brand-files` collection.
 */
export const Brand: GlobalConfig = {
  slug: "brand",
  label: "Guía de marca",
  admin: {
    group: "Marca",
    description:
      "Los textos de la guía de marca de la web (iaeste.es/es/marca) y de sus herramientas.",
    hidden: hiddenFromCommitteeEditors,
    ...globalPreview("brand"),
  },
  access: {
    read: publishedGlobalOrEditors,
    update: editorsAndAdministrators,
    readVersions: editorsAndAdministrators,
  },
  versions: {
    max: 30,
    drafts: { autosave: { interval: 2000 } },
  },
  hooks: { afterChange: [revalidateGlobalChange] },
  fields: [
    completenessField([
      { path: "hero.heading", label: "título" },
      { path: "hero.lead", label: "introducción" },
      { path: "web.lead", label: "introducción de «En la web»" },
    ]),
    { type: "tabs", tabs },
  ],
};
