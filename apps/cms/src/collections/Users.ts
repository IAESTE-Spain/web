import type { CollectionConfig } from "payload";

import {
  administratorsOnly,
  administratorsOnlyField,
  administratorsOrSelf,
} from "../access/roles";

export const Users: CollectionConfig = {
  slug: "users",
  labels: { singular: "Usuario", plural: "Usuarios" },
  auth: {
    maxLoginAttempts: 5,
    lockTime: 10 * 60 * 1000,
    tokenExpiration: 8 * 60 * 60,
  },
  admin: {
    useAsTitle: "name",
    defaultColumns: ["name", "email", "role"],
    group: "Ajustes",
    description: "Cuentas con acceso a este panel.",
  },
  access: {
    admin: ({ req }) => Boolean(req.user),
    read: administratorsOrSelf,
    create: administratorsOnly,
    update: administratorsOrSelf,
    delete: administratorsOnly,
  },
  fields: [
    {
      name: "name",
      type: "text",
      label: "Nombre",
      required: true,
    },
    {
      name: "role",
      type: "select",
      label: "Rol",
      required: true,
      defaultValue: "editor",
      saveToJWT: true,
      options: [
        { label: "Administrador", value: "administrator" },
        { label: "Editor", value: "editor" },
      ],
      access: {
        // Editors can see their role but never change it.
        create: administratorsOnlyField,
        update: administratorsOnlyField,
      },
      admin: {
        description:
          "Los administradores gestionan cuentas. Los editores gestionan contenido.",
      },
    },
  ],
};
