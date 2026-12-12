import type {
  Block,
  BlocksField,
  BlocksFieldValidation,
  Field,
  RadioField,
} from "payload";
import { blocks as validateBlocks } from "payload/shared";

import { richTextEditor } from "../lib/lexical";
import { linkField } from "./link";
import { ctaBandField, itemsField, statsField } from "./page-sections";
import { httpsUrl } from "./validators";

/**
 * Sections a committee builds its pages from: home, about, join and its own
 * pages. The editor picks which sections a page has and their order; the
 * public site draws each one, so the only styling choices are the image side
 * and a light or navy background. National pages keep their fixed slots.
 *
 * Every function returns new objects, because Payload mutates field and
 * block configs when it builds the configuration.
 */

function heading(description?: string): Field {
  return {
    name: "heading",
    type: "text",
    label: "Título de la sección",
    localized: true,
    admin: description ? { description } : undefined,
  };
}

function intro(): Field {
  return {
    name: "intro",
    type: "textarea",
    label: "Introducción",
    localized: true,
  };
}

function image(name: string, label: string, required = false): Field {
  return { name, type: "upload", relationTo: "media", label, required };
}

/** Light or navy background for a content section. */
function toneField(): RadioField {
  return {
    name: "tone",
    type: "radio",
    label: "Fondo",
    defaultValue: "light",
    options: [
      { label: "Claro", value: "light" },
      { label: "Azul marino", value: "navy" },
    ],
    admin: { layout: "horizontal", width: "50%" },
  };
}

function imageSideField(): RadioField {
  return {
    name: "imageSide",
    type: "radio",
    label: "Lado de la imagen",
    defaultValue: "right",
    options: [
      { label: "Izquierda", value: "left" },
      { label: "Derecha", value: "right" },
    ],
    admin: { layout: "horizontal", width: "50%" },
  };
}

export type SectionSlug =
  | "figures"
  | "upcomingEvents"
  | "latestPosts"
  | "experiences"
  | "team"
  | "contact"
  | "joinForm"
  | "companyForm"
  | "exchange"
  | "ctaBand"
  | "cards"
  | "imageText"
  | "carousel"
  | "logos"
  | "quote"
  | "faq";

/** `imageText` is `ImageTextSection` in `payload-types.ts`. */
function block(slug: SectionSlug, label: string, fields: Field[]): Block {
  return {
    slug,
    interfaceName: `${slug.charAt(0).toUpperCase()}${slug.slice(1)}Section`,
    labels: { singular: label, plural: label },
    fields,
  };
}

function sectionBlocks(): Block[] {
  return [
    block("figures", "Cifras", [
      heading("Sin título, la web pone el suyo."),
      statsField(),
    ]),
    block("upcomingEvents", "Próximos eventos", [
      heading(
        "Los próximos eventos de tu comité, de Contenido › Eventos; si no hay ninguno, la sección no sale. Sin título, la web pone el suyo.",
      ),
    ]),
    block("latestPosts", "Últimas noticias", [
      heading(
        "Las últimas noticias de tu comité, de Contenido › Blog. Sin título, la web pone el suyo.",
      ),
    ]),
    block("experiences", "Experiencias", [
      heading(
        "Las experiencias de tu comité, de Contenido › Experiencias. Sin título, la web pone el suyo.",
      ),
      intro(),
    ]),
    block("team", "Equipo", [
      heading(
        "Las personas de tu comité, de Contenido › Equipo. Sin título, la web pone el suyo.",
      ),
      intro(),
    ]),
    block("contact", "Contacto del comité", [
      heading(
        "El correo, la web y las redes del comité, de Red de comités › Comités locales. Sin título, la web pone el suyo.",
      ),
    ]),
    block("joinForm", "Formulario para estudiantes", [
      heading(
        "El formulario para que un estudiante se apunte al comité, uno por página como máximo. Sin título, la web pone el suyo.",
      ),
      intro(),
    ]),
    block("companyForm", "Formulario para empresas", [
      heading(
        "El formulario para que una empresa os escriba; el mensaje llega al correo del comité. Uno por página como máximo. Sin título, la web pone el suyo.",
      ),
      intro(),
    ]),
    block("exchange", "Cómo funciona el intercambio", [
      heading("Sin título, la sección no se muestra."),
      intro(),
      {
        name: "linkLabel",
        type: "text",
        label: "Texto del enlace a Quiénes somos",
        localized: true,
      },
    ]),
    block(
      "ctaBand",
      "Llamada a la acción",
      ctaBandField({ committeePages: true }).fields,
    ),
    block("cards", "Tarjetas", [
      heading(),
      intro(),
      itemsField({ label: "Tarjetas", singular: "Tarjeta", maxRows: 8 }),
    ]),
    block("imageText", "Texto e imagen", [
      heading(),
      {
        name: "body",
        type: "richText",
        label: "Texto",
        localized: true,
        editor: richTextEditor,
      },
      image("image", "Imagen"),
      linkField({ name: "link", label: "Enlace", committeePages: true }),
      { type: "row", fields: [imageSideField(), toneField()] },
    ]),
    block("carousel", "Carrusel de fotos", [
      heading(),
      intro(),
      {
        name: "images",
        type: "array",
        label: "Fotos",
        labels: { singular: "Foto", plural: "Fotos" },
        minRows: 2,
        maxRows: 12,
        fields: [
          image("image", "Foto", true),
          {
            name: "caption",
            type: "text",
            label: "Pie de foto",
            localized: true,
          },
        ],
      },
      toneField(),
    ]),
    block("logos", "Logos", [
      heading(),
      intro(),
      {
        name: "logos",
        type: "array",
        label: "Logos",
        labels: { singular: "Logo", plural: "Logos" },
        maxRows: 12,
        admin: {
          description:
            "Siempre sobre fondo claro, porque los logos están pensados para el blanco.",
        },
        fields: [
          image("image", "Logo", true),
          { name: "name", type: "text", label: "Nombre", required: true },
          {
            name: "url",
            type: "text",
            label: "Web",
            admin: { placeholder: "https://" },
            validate: httpsUrl,
          },
        ],
      },
    ]),
    block("quote", "Cita", [
      {
        name: "quote",
        type: "textarea",
        label: "Cita",
        localized: true,
        required: true,
        maxLength: 240,
      },
      {
        type: "row",
        fields: [
          {
            name: "name",
            type: "text",
            label: "Nombre",
            required: true,
            admin: { width: "50%" },
          },
          {
            name: "role",
            type: "text",
            label: "Cargo o relación",
            localized: true,
            admin: { width: "50%" },
          },
        ],
      },
      image("photo", "Foto"),
      toneField(),
    ]),
    block("faq", "Preguntas frecuentes", [
      heading("Sin título, la web pone el suyo."),
      {
        name: "questions",
        type: "array",
        label: "Preguntas",
        labels: { singular: "Pregunta", plural: "Preguntas" },
        minRows: 1,
        maxRows: 15,
        fields: [
          {
            name: "question",
            type: "text",
            label: "Pregunta",
            localized: true,
            required: true,
          },
          {
            name: "answer",
            type: "richText",
            label: "Respuesta",
            localized: true,
            required: true,
            editor: richTextEditor,
          },
        ],
      },
    ]),
  ];
}

/** Blocks a page may hold only once, and the message when there are more. */
const onePerPage: Partial<Record<SectionSlug, string>> = {
  // The join hero's button jumps to the form.
  joinForm: "Solo puede haber un formulario para estudiantes por página.",
  companyForm: "Solo puede haber un formulario para empresas por página.",
  figures: "Solo puede haber un bloque de cifras por página.",
};

const validateSections: BlocksFieldValidation = async (value, options) => {
  const base = await validateBlocks(value, options);
  if (base !== true) return base;
  const rows: unknown[] = Array.isArray(value) ? value : [];
  for (const [slug, message] of Object.entries(onePerPage)) {
    const count = rows.filter(
      (row) =>
        typeof row === "object" &&
        row !== null &&
        "blockType" in row &&
        row.blockType === slug,
    ).length;
    if (count > 1) return message;
  }
  return true;
};

interface SectionsOptions {
  /** The sections a new page starts with, in order. */
  defaultValue?: SectionSlug[];
}

/**
 * The page's sections, in order. The list of sections is the same in every
 * language; their texts are translated.
 */
export function sectionsField({
  defaultValue = [],
}: SectionsOptions = {}): BlocksField {
  return {
    name: "sections",
    type: "blocks",
    label: "Secciones",
    labels: { singular: "Sección", plural: "Secciones" },
    blocks: sectionBlocks(),
    maxRows: 20,
    defaultValue: () => defaultValue.map((blockType) => ({ blockType })),
    validate: validateSections,
    admin: {
      initCollapsed: true,
      description:
        "Añade, quita y ordena las secciones de la página arrastrándolas.",
    },
  };
}
