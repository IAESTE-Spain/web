import type { CollectionConfig } from "payload";

import { alsoOnNationalField, committeeField } from "../fields/committee";
import { completenessField } from "../fields/completeness";
import { seoField } from "../fields/seo";
import { localizedSlugField } from "../fields/slug";
import { endsAfterStart, httpsUrl } from "../fields/validators";
import { richTextEditor } from "../lib/lexical";
import { collectionPreview } from "../lib/preview";
import { committeeEditorialAccess, editorialDefaults } from "./shared";

const dateTime = {
  date: { pickerAppearance: "dayAndTime", timeFormat: "HH:mm" },
} as const;

export const Events: CollectionConfig = {
  slug: "events",
  labels: { singular: "Evento", plural: "Eventos" },
  ...editorialDefaults,
  access: committeeEditorialAccess,
  admin: {
    group: "Contenido",
    useAsTitle: "title",
    defaultColumns: ["title", "startsAt", "_status"],
    description:
      "Charlas, jornadas y encuentros. Los próximos aparecen en la página de inicio.",
    ...collectionPreview("events"),
  },
  defaultSort: "startsAt",
  fields: [
    {
      name: "title",
      type: "text",
      label: "Título",
      localized: true,
      required: true,
    },
    localizedSlugField(),
    completenessField([
      { path: "title", label: "título" },
      { path: "excerpt", label: "resumen" },
      { path: "body", label: "texto" },
    ]),
    {
      type: "row",
      fields: [
        {
          name: "startsAt",
          type: "date",
          label: "Empieza",
          required: true,
          index: true,
          admin: { width: "50%", ...dateTime },
        },
        {
          name: "endsAt",
          type: "date",
          label: "Termina",
          validate: endsAfterStart,
          admin: { width: "50%", ...dateTime },
        },
      ],
    },
    {
      name: "excerpt",
      type: "textarea",
      label: "Resumen",
      localized: true,
      required: true,
      maxLength: 240,
    },
    {
      name: "location",
      type: "group",
      label: "Lugar",
      fields: [
        {
          name: "online",
          type: "checkbox",
          label: "Es en línea",
          defaultValue: false,
        },
        {
          type: "row",
          fields: [
            {
              name: "name",
              type: "text",
              label: "Sitio",
              localized: true,
              admin: {
                width: "50%",
                placeholder: "Salón de actos, Escuela de Ingeniería",
              },
            },
            {
              name: "city",
              type: "text",
              label: "Ciudad",
              admin: { width: "50%" },
            },
          ],
        },
        {
          name: "address",
          type: "text",
          label: "Dirección",
          admin: { condition: (_, sibling) => sibling.online !== true },
        },
      ],
    },
    {
      type: "row",
      fields: [
        {
          name: "registrationUrl",
          type: "text",
          label: "Enlace de inscripción",
          validate: httpsUrl,
          admin: { width: "50%", placeholder: "https://" },
        },
        committeeField({
          label: "Organiza",
          description: "Déjalo vacío si lo organiza la oficina nacional.",
          width: "50%",
        }),
      ],
    },
    alsoOnNationalField(),
    {
      name: "cover",
      type: "upload",
      relationTo: "media",
      label: "Imagen",
    },
    {
      name: "body",
      type: "richText",
      label: "Texto",
      localized: true,
      editor: richTextEditor,
    },
    seoField(),
  ],
};
