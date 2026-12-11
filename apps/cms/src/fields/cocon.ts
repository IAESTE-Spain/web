import type { ArrayField, Field, UploadField } from "payload";

/** The header photo of a section that has a page of its own. */
export const pageImageField = (): UploadField => ({
  name: "pageImage",
  type: "upload",
  relationTo: "media",
  label: "Foto de su página",
  admin: {
    description:
      "Cabecera de la página de esta sección, en horizontal. Sin foto, sale la de la cabecera de CoCon.",
  },
});

/** CoCon's hostels and venues, grouped by type on the page. */
export const placesField = (): ArrayField => ({
  name: "places",
  type: "array",
  label: "Lugares",
  labels: { singular: "Lugar", plural: "Lugares" },
  maxRows: 12,
  admin: {
    initCollapsed: true,
    description:
      "Alojamientos, sedes y puntos de encuentro. La web los agrupa por tipo, con su enlace al mapa y cómo llegar.",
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
          admin: { width: "50%", placeholder: "Urban Youth Hostel" },
        },
        {
          name: "kind",
          type: "select",
          label: "Tipo",
          required: true,
          defaultValue: "stay",
          options: [
            { label: "Alojamiento", value: "stay" },
            { label: "Talleres", value: "workshops" },
            { label: "Cenas", value: "dinners" },
            { label: "Tour", value: "tour" },
          ],
          admin: { width: "50%" },
        },
      ],
    },
    {
      name: "detail",
      type: "text",
      label: "Detalle",
      localized: true,
      admin: { placeholder: "Los talleres empiezan a las 9:30 h." },
    },
    {
      name: "mapUrl",
      type: "text",
      label: "Enlace al mapa",
      admin: { placeholder: "https://maps.app.goo.gl/..." },
    },
    {
      name: "routes",
      type: "array",
      label: "Cómo llegar",
      labels: { singular: "Trayecto", plural: "Trayectos" },
      maxRows: 4,
      fields: [
        {
          type: "row",
          fields: [
            {
              name: "to",
              type: "text",
              label: "Destino",
              localized: true,
              required: true,
              admin: { width: "40%", placeholder: "Aeropuerto" },
            },
            {
              name: "lines",
              type: "text",
              label: "Líneas",
              required: true,
              admin: { width: "60%", placeholder: "Metro L6 · Bus 99" },
            },
          ],
        },
      ],
    },
  ],
});

/** Ways to reach València from an airport, each with its own steps. */
export const journeysField = (): ArrayField => ({
  name: "journeys",
  type: "array",
  label: "Cómo llegar",
  labels: { singular: "Aeropuerto", plural: "Aeropuertos" },
  maxRows: 6,
  admin: {
    initCollapsed: true,
    description:
      "Un aeropuerto por fila, con el tiempo, el precio y los pasos hasta València.",
  },
  fields: [
    {
      type: "row",
      fields: [
        {
          name: "code",
          type: "text",
          label: "Código",
          required: true,
          maxLength: 4,
          admin: { width: "20%", placeholder: "VLC" },
        },
        {
          name: "name",
          type: "text",
          label: "Aeropuerto",
          localized: true,
          required: true,
          admin: { width: "80%", placeholder: "Aeropuerto de Valencia" },
        },
      ],
    },
    {
      name: "note",
      type: "text",
      label: "Cuándo elegirlo",
      localized: true,
      admin: { placeholder: "El aeropuerto más cercano." },
    },
    {
      type: "row",
      fields: [
        {
          name: "duration",
          type: "text",
          label: "Tiempo",
          localized: true,
          admin: { width: "50%", placeholder: "25–35 min" },
        },
        {
          name: "price",
          type: "text",
          label: "Precio",
          localized: true,
          admin: { width: "50%", placeholder: "4,80 €" },
        },
      ],
    },
    {
      name: "steps",
      type: "textarea",
      label: "Pasos",
      localized: true,
      admin: {
        description:
          "Un paso por línea. Los enlaces se escriben así: [Renfe](https://www.renfe.com).",
      },
    },
  ],
});

/** The fee and what it does and does not cover. */
export const feeFields = (): Field[] => [
  {
    name: "amount",
    type: "text",
    label: "Importe",
    admin: { placeholder: "250 €" },
  },
  {
    type: "row",
    fields: [
      {
        name: "included",
        type: "textarea",
        label: "Incluye",
        localized: true,
        admin: { width: "50%", description: "Una cosa por línea." },
      },
      {
        name: "excluded",
        type: "textarea",
        label: "No incluye",
        localized: true,
        admin: { width: "50%", description: "Una cosa por línea." },
      },
    ],
  },
];

/** The workshop sessions, each with the workshops that run in parallel. */
export const sessionsField = (): ArrayField => ({
  name: "sessions",
  type: "array",
  label: "Franjas",
  labels: { singular: "Franja", plural: "Franjas" },
  maxRows: 8,
  admin: {
    initCollapsed: true,
    description:
      "Una fila por franja del programa. La página de talleres muestra cada franja con sus talleres en paralelo.",
  },
  fields: [
    {
      type: "row",
      fields: [
        {
          name: "label",
          type: "text",
          label: "Franja",
          localized: true,
          required: true,
          admin: { width: "60%", placeholder: "Viernes por la mañana" },
        },
        {
          name: "time",
          type: "text",
          label: "Horario",
          admin: { width: "40%", placeholder: "09:30–12:30" },
        },
      ],
    },
    {
      name: "workshops",
      type: "array",
      label: "Talleres",
      labels: { singular: "Taller", plural: "Talleres" },
      maxRows: 8,
      admin: {
        initCollapsed: true,
        description:
          "Sin talleres, la franja dice que se anunciarán pronto. Sin imagen, el taller muestra un hueco para la foto.",
      },
      fields: [
        {
          type: "row",
          fields: [
            {
              name: "title",
              type: "text",
              label: "Título",
              localized: true,
              required: true,
              admin: { width: "60%" },
            },
            {
              name: "level",
              type: "select",
              label: "Nivel",
              options: [
                { label: "Básico", value: "basic" },
                { label: "Avanzado", value: "advanced" },
              ],
              admin: { width: "40%" },
            },
          ],
        },
        {
          name: "leaders",
          type: "text",
          label: "Quién lo imparte",
          admin: { placeholder: "Elien Naert y Lukas Kolibar" },
        },
        {
          name: "slug",
          type: "text",
          label: "Dirección de su página",
          validate: (value: unknown) =>
            !value ||
            (typeof value === "string" &&
              /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(value)) ||
            "Solo minúsculas, números y guiones.",
          admin: {
            placeholder: "art-of-delegation",
            description:
              "El taller tiene página propia cuando tiene dirección y descripción. Debe ser distinta en cada taller.",
          },
        },
        {
          name: "image",
          type: "upload",
          relationTo: "media",
          label: "Imagen",
          admin: {
            description:
              "La misma imagen que en Instagram, en vertical (4:5). Escribe su texto en el texto alternativo de la imagen.",
          },
        },
        {
          name: "description",
          type: "textarea",
          label: "Descripción",
          localized: true,
        },
      ],
    },
  ],
});
