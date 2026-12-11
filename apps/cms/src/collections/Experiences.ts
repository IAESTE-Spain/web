import type { CollectionBeforeChangeHook, CollectionConfig } from "payload";
import { APIError } from "payload";

import { alsoOnNationalField, committeeField } from "../fields/committee";
import { completenessField } from "../fields/completeness";
import { countryField } from "../fields/country";
import { seoField } from "../fields/seo";
import { localizedSlugField } from "../fields/slug";
import { richTextEditor } from "../lib/lexical";
import { collectionPreview } from "../lib/preview";
import {
  committeeEditorialAccess,
  editorialDefaults,
  publishedAtField,
} from "./shared";

/** A testimonial is only published with the person's permission on file. */
const requireConsentToPublish: CollectionBeforeChangeHook = ({
  data,
  originalDoc,
}) => {
  const doc = { ...originalDoc, ...data } as {
    _status?: string;
    consent?: boolean;
  };
  if (doc._status === "published" && !doc.consent) {
    throw new APIError(
      "No se puede publicar sin confirmar que la persona ha dado su permiso.",
      400,
      undefined,
      true,
    );
  }
  return data;
};

const monthPicker = {
  date: { pickerAppearance: "monthOnly", displayFormat: "MM/yyyy" },
} as const;

export const Experiences: CollectionConfig = {
  slug: "experiences",
  labels: { singular: "Experiencia", plural: "Experiencias" },
  ...editorialDefaults,
  access: committeeEditorialAccess,
  hooks: {
    ...editorialDefaults.hooks,
    beforeChange: [requireConsentToPublish],
  },
  admin: {
    group: "Contenido",
    useAsTitle: "title",
    defaultColumns: [
      "title",
      "studentName",
      "kind",
      "country",
      "_status",
      "featured",
    ],
    description:
      "Prácticas y voluntariado contados en primera persona por quien los ha vivido. Solo historias reales y con permiso.",
    ...collectionPreview("experiences"),
  },
  defaultSort: "-publishedAt",
  fields: [
    {
      name: "title",
      type: "text",
      label: "Título",
      localized: true,
      required: true,
      admin: { placeholder: "Seis meses diseñando turbinas en Múnich" },
    },
    localizedSlugField(),
    publishedAtField(),
    {
      name: "kind",
      type: "select",
      label: "Tipo",
      required: true,
      defaultValue: "internship",
      options: [
        { label: "Prácticas", value: "internship" },
        { label: "Voluntariado", value: "volunteer" },
      ],
      admin: {
        position: "sidebar",
        description:
          "Las prácticas salen en Experiencias; el voluntariado, en la página de Estudiantes y en la de unirse del comité.",
      },
    },
    {
      name: "featured",
      type: "checkbox",
      label: "Destacar en la página de inicio",
      defaultValue: false,
      admin: {
        position: "sidebar",
        condition: (data) => data.kind !== "volunteer",
      },
    },
    {
      name: "consent",
      type: "checkbox",
      label: "Tenemos su permiso por escrito",
      defaultValue: false,
      admin: {
        position: "sidebar",
        description:
          "Obligatorio para publicar: la persona ha aceptado que se publiquen su nombre, su foto y su texto.",
      },
    },
    alsoOnNationalField(),
    completenessField([
      { path: "title", label: "título" },
      { path: "quote", label: "cita" },
      { path: "role", label: "papel en IAESTE" },
      { path: "body", label: "texto" },
    ]),
    {
      type: "tabs",
      tabs: [
        {
          label: "Persona y prácticas",
          fields: [
            {
              type: "row",
              fields: [
                {
                  name: "studentName",
                  type: "text",
                  label: "Nombre",
                  required: true,
                  admin: {
                    width: "50%",
                    description: "Nombre y, si quiere, inicial del apellido.",
                  },
                },
                {
                  name: "degree",
                  type: "text",
                  label: "Estudios",
                  localized: true,
                  admin: { width: "50%", placeholder: "Ingeniería Química" },
                },
              ],
            },
            {
              name: "role",
              type: "text",
              label: "Papel en IAESTE",
              localized: true,
              admin: {
                placeholder: "Prácticas de seis meses en Múnich",
                description:
                  "Lo que hizo, en pocas palabras. Se muestra bajo el nombre; si está vacío se muestran los estudios.",
              },
            },
            {
              type: "row",
              fields: [
                {
                  name: "homeUniversity",
                  type: "text",
                  label: "Universidad de origen",
                  admin: { width: "50%" },
                },
                committeeField({
                  label: "Comité local",
                  description:
                    "El comité de la persona. Si lo eliges, la experiencia sale en la web de ese comité.",
                  width: "50%",
                }),
              ],
            },
            {
              type: "row",
              fields: [
                countryField({ required: true }),
                {
                  name: "city",
                  type: "text",
                  label: "Ciudad de destino",
                  localized: true,
                },
                {
                  name: "hostCompany",
                  type: "text",
                  label: "Empresa o institución",
                },
              ],
            },
            {
              type: "row",
              fields: [
                {
                  name: "startDate",
                  type: "date",
                  label: "Inicio",
                  admin: { width: "50%", ...monthPicker },
                },
                {
                  name: "endDate",
                  type: "date",
                  label: "Fin",
                  admin: { width: "50%", ...monthPicker },
                },
              ],
            },
          ],
        },
        {
          label: "Historia",
          fields: [
            {
              name: "quote",
              type: "textarea",
              label: "Cita destacada",
              localized: true,
              required: true,
              maxLength: 240,
              admin: {
                description:
                  "Una frase suya, textual. Se muestra en el carrusel y en las tarjetas.",
              },
            },
            {
              name: "photo",
              type: "upload",
              relationTo: "media",
              label: "Foto principal",
              required: true,
            },
            {
              name: "gallery",
              type: "upload",
              relationTo: "media",
              hasMany: true,
              label: "Más fotos",
              maxRows: 12,
            },
            {
              name: "body",
              type: "richText",
              label: "Texto",
              localized: true,
              editor: richTextEditor,
            },
          ],
        },
        { label: "SEO", fields: [seoField()] },
      ],
    },
  ],
};
