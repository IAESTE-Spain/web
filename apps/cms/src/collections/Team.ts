import type { CollectionConfig } from "payload";

import { httpsUrl } from "../fields/validators";
import { referenceDefaults } from "./shared";

export const Team: CollectionConfig = {
  slug: "team",
  labels: { singular: "Miembro del equipo", plural: "Equipo" },
  ...referenceDefaults,
  orderable: true,
  admin: {
    group: "Contenido",
    useAsTitle: "name",
    defaultColumns: ["name", "role"],
    description:
      "Equipo nacional, en la página Quiénes somos. Arrastra las filas para ordenarlo.",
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
          admin: { width: "50%" },
        },
        {
          name: "role",
          type: "text",
          label: "Cargo",
          localized: true,
          required: true,
          admin: { width: "50%", placeholder: "Presidencia" },
        },
      ],
    },
    {
      name: "photo",
      type: "upload",
      relationTo: "media",
      label: "Foto",
    },
    {
      name: "linkedin",
      type: "text",
      label: "LinkedIn",
      validate: httpsUrl,
      admin: { placeholder: "https://www.linkedin.com/in/…" },
    },
  ],
};
