import type {
  CollectionBeforeDeleteHook,
  CollectionConfig,
  CollectionSlug,
} from "payload";
import { APIError, slugField } from "payload";

import { ownCommitteeDocument } from "../access/committee";
import { editorsOnlyField } from "../access/roles";
import { normaliseSlug } from "../fields/slug";
import { socialsField } from "../fields/socials";
import { oneCommitteePerUniversity } from "../fields/universities";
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

/** Every collection, apart from users, with a `committee` relationship. */
const ownedCollections = [
  "posts",
  "events",
  "experiences",
  "team",
  "media",
  "committee-pages",
  "committee-sites",
] as const satisfies CollectionSlug[];

/**
 * Deleting a committee empties `committee` wherever it is set: its editors
 * would become national editors and its posts, events, experiences and team
 * national ones. Its accounts and content have to be moved or removed first,
 * trashed content included, since restoring it would bring it back national.
 */
const keepCommitteeScoped: CollectionBeforeDeleteHook = async ({ id, req }) => {
  const belongsToCommittee = async (collection: CollectionSlug) => {
    const { totalDocs } = await req.payload.count({
      collection,
      where: { committee: { equals: id } },
      trash: true,
      overrideAccess: true,
      req,
    });
    return totalDocs > 0;
  };
  if (await belongsToCommittee("users")) {
    throw new APIError(
      "Este comité tiene cuentas de editor. Cámbialas de comité o bórralas antes de borrar el comité.",
      400,
      undefined,
      true,
    );
  }
  for (const collection of ownedCollections) {
    if (await belongsToCommittee(collection)) {
      throw new APIError(
        "Este comité tiene contenido propio (entradas, eventos, experiencias, equipo, imágenes, páginas o su web), también en la papelera. Cámbialo de comité o bórralo antes de borrar el comité.",
        400,
        undefined,
        true,
      );
    }
  }
};

/** Where and who a committee is: only the national office changes these. */
const directoryField = { update: editorsOnlyField };

/**
 * Local committees. They feed the committee map and finder, and the
 * university options of the interest form: a lead from one of a committee's
 * universities goes to the committee's email. A committee's own editors may
 * update its description, universities and contact details.
 */
export const Committees: CollectionConfig = {
  slug: "committees",
  labels: { singular: "Comité local", plural: "Comités locales" },
  ...referenceDefaults,
  access: { ...referenceDefaults.access, update: ownCommitteeDocument },
  hooks: {
    ...referenceDefaults.hooks,
    beforeDelete: [keepCommitteeScoped],
  },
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
      access: directoryField,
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
              field.access = directoryField;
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
      access: directoryField,
      admin: {
        position: "sidebar",
        description: "Desmárcalo para ocultarlo del mapa sin borrarlo.",
      },
    },
    {
      name: "foundedYear",
      type: "number",
      label: "Año de fundación",
      access: directoryField,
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
          access: directoryField,
          index: true,
          admin: { width: "50%" },
        },
        {
          name: "region",
          type: "select",
          label: "Comunidad autónoma",
          required: true,
          access: directoryField,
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
      access: directoryField,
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
      name: "logo",
      type: "group",
      label: "Logo",
      access: directoryField,
      admin: {
        description:
          "Lo pone la oficina nacional. Queda mejor en PNG con fondo transparente; no se admite SVG.",
      },
      fields: [
        {
          name: "onDark",
          type: "upload",
          relationTo: "media",
          label: "Para fondos oscuros",
          admin: {
            description:
              "Versión blanca o clara. Sale en la cabecera y el pie de la web del comité.",
          },
        },
        {
          name: "onLight",
          type: "upload",
          relationTo: "media",
          label: "Para fondos claros",
          admin: {
            description: "Versión azul marino u oscura, para fondos blancos.",
          },
        },
        {
          name: "icon",
          type: "upload",
          relationTo: "media",
          label: "Icono",
          admin: {
            description:
              "Símbolo cuadrado. Es el icono de la pestaña del navegador.",
          },
        },
      ],
    },
    {
      name: "universities",
      type: "array",
      label: "Universidades",
      labels: { singular: "Universidad", plural: "Universidades" },
      minRows: 1,
      validate: oneCommitteePerUniversity,
      admin: {
        description:
          "Salen en el formulario de interés. Los contactos de estas universidades llegan al correo del comité. Cada universidad solo puede estar en un comité.",
      },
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
          admin: {
            width: "50%",
            description:
              "Recibe los contactos del formulario de sus universidades. Si está vacío, van a la oficina nacional.",
          },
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
