import type { CollectionConfig } from "payload";

import { localizedSlugField } from "../fields/slug";
import { referenceDefaults } from "./shared";

export const Tags: CollectionConfig = {
  slug: "tags",
  labels: { singular: "Etiqueta", plural: "Etiquetas" },
  ...referenceDefaults,
  admin: {
    group: "Contenido",
    useAsTitle: "name",
    defaultColumns: ["name", "slug"],
    description: "Temas para agrupar las noticias del blog.",
  },
  fields: [
    {
      name: "name",
      type: "text",
      label: "Nombre",
      localized: true,
      required: true,
    },
    localizedSlugField("name"),
  ],
};
