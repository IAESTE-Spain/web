import type { CollectionConfig } from "payload";

import { committeeField } from "../fields/committee";
import { httpsUrl } from "../fields/validators";
import { committeeReferenceAccess, referenceDefaults } from "./shared";

export const Team: CollectionConfig = {
  slug: "team",
  labels: { singular: "Miembro del equipo", plural: "Equipo" },
  ...referenceDefaults,
  access: committeeReferenceAccess,
  orderable: true,
  admin: {
    group: "Contenido",
    useAsTitle: "name",
    defaultColumns: ["name", "role"],
    description:
      "El equipo nacional sale en Quiénes somos y el de cada comité en su web. Arrastra las filas para ordenarlo.",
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
    committeeField({
      label: "Comité local",
      description: "Déjalo vacío si es del equipo nacional.",
    }),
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
