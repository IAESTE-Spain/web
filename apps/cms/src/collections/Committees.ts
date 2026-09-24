import type { CollectionConfig } from "payload";
import { slugField } from "payload";

import { normaliseSlug } from "../fields/slug";
import { socialsField } from "../fields/socials";
import { httpsUrl } from "../fields/validators";
import { slugify } from "../lib/slugify";
import { referenceDefaults } from "./shared";

export const regions = [
  { label: "Andalucía", value: "andalucia" },
  { label: "Aragón", value: "aragon" },
  { label: "Asturias", value: "asturias" },
  { label: "Illes Balears", value: "baleares" },
  { label: "Canarias", value: "canarias" },
  { label: "Cantabria", value: "cantabria" },
  { label: "Castilla-La Mancha", value: "castilla-la-mancha" },
  { label: "Castilla y León", value: "castilla-y-leon" },
  { label: "Cataluña", value: "cataluna" },
  { label: "Comunidad Valenciana", value: "comunidad-valenciana" },
  { label: "Extremadura", value: "extremadura" },
  { label: "Galicia", value: "galicia" },
  { label: "Comunidad de Madrid", value: "madrid" },
  { label: "Región de Murcia", value: "murcia" },
  { label: "Navarra", value: "navarra" },
  { label: "País Vasco", value: "pais-vasco" },
  { label: "La Rioja", value: "la-rioja" },
  { label: "Ceuta", value: "ceuta" },
  { label: "Melilla", value: "melilla" },
];

/**
 * Local committees. They feed the committee map and finder, and the city and
 * university options of the interest form.
 */
export const Committees: CollectionConfig = {
  slug: "committees",
  labels: { singular: "Comité local", plural: "Comités locales" },
  ...referenceDefaults,
  admin: {
    group: "Red de comités",
    useAsTitle: "name",
    defaultColumns: ["name", "city", "region", "active"],
    listSearchableFields: ["name", "city"],
    description:
      "Cada comité aparece en el mapa y en las opciones del formulario de interés mientras esté activo.",
  },
  defaultSort: "city",
  fields: [
    {
      name: "name",
      type: "text",
      label: "Nombre",
      required: true,
      admin: { placeholder: "IAESTE LC Valencia" },
    },
    slugField({
      useAsSlug: "city",
      slugify: ({ valueToSlugify }) =>
        typeof valueToSlugify === "string"
          ? slugify(valueToSlugify)
          : undefined,
      overrides: (row) => {
        for (const field of row.fields) {
          if ("name" in field && field.name === "slug") {
            field.label = "Identificador";
            field.admin = {
              ...field.admin,
              description: "Se genera a partir de la ciudad.",
            };
            if (field.type === "text") {
              field.hooks = {
                ...field.hooks,
                beforeValidate: [normaliseSlug("city")],
              };
            }
          }
        }
        return row;
      },
    }),
    {
      name: "active",
      type: "checkbox",
      label: "Activo",
      defaultValue: true,
      admin: {
        position: "sidebar",
        description: "Desmárcalo para ocultarlo del mapa sin borrarlo.",
      },
    },
    {
      name: "foundedYear",
      type: "number",
      label: "Año de fundación",
      min: 1948,
      max: 2100,
      admin: { position: "sidebar" },
    },
    {
      type: "row",
      fields: [
        {
          name: "city",
          type: "text",
          label: "Ciudad",
          required: true,
          index: true,
          admin: { width: "50%" },
        },
        {
          name: "region",
          type: "select",
          label: "Comunidad autónoma",
          required: true,
          options: regions,
          admin: { width: "50%" },
        },
      ],
    },
    // Two numbers rather than a `point` field: Payload's point needs PostGIS,
    // and a map pin needs nothing more than this.
    {
      name: "location",
      type: "group",
      label: "Ubicación en el mapa",
      admin: {
        description:
          "Coordenadas del campus principal. En Google Maps, haz clic derecho sobre el punto y pulsa las coordenadas para copiarlas: la primera es la latitud.",
      },
      fields: [
        {
          type: "row",
          fields: [
            {
              name: "latitude",
              type: "number",
              label: "Latitud",
              required: true,
              min: 27,
              max: 44,
              admin: { width: "50%", step: 0.0001, placeholder: "39.4817" },
            },
            {
              name: "longitude",
              type: "number",
              label: "Longitud",
              required: true,
              min: -19,
              max: 5,
              admin: { width: "50%", step: 0.0001, placeholder: "-0.3447" },
            },
          ],
        },
      ],
    },
    {
      name: "universities",
      type: "array",
      label: "Universidades",
      labels: { singular: "Universidad", plural: "Universidades" },
      minRows: 1,
      fields: [
        {
          type: "row",
          fields: [
            {
              name: "name",
              type: "text",
              label: "Nombre",
              required: true,
              admin: { width: "60%" },
            },
            {
              name: "shortName",
              type: "text",
              label: "Siglas",
              admin: { width: "20%", placeholder: "UPV" },
            },
            {
              name: "website",
              type: "text",
              label: "Web",
              validate: httpsUrl,
              admin: { width: "20%" },
            },
          ],
        },
      ],
    },
    {
      name: "description",
      type: "textarea",
      label: "Presentación",
      localized: true,
      maxLength: 400,
      admin: { description: "Opcional. Dos o tres frases sobre el comité." },
    },
    {
      type: "row",
      fields: [
        {
          name: "email",
          type: "email",
          label: "Correo de contacto",
          admin: { width: "50%" },
        },
        {
          name: "website",
          type: "text",
          label: "Web",
          validate: httpsUrl,
          admin: { width: "50%", placeholder: "https://" },
        },
      ],
    },
    socialsField(),
  ],
};
