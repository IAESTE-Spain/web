import type { CollectionConfig } from "payload";

import { env } from "@iaeste/env/cms";

import {
  administratorsOnly,
  administratorsOnlyField,
  administratorsOrSelf,
} from "../access/roles";
import { inviteNewUser } from "../hooks/invite";
import { session, signInEndpoints } from "../lib/sign-in";

export const Users: CollectionConfig = {
  slug: "users",
  labels: { singular: "Usuario", plural: "Usuarios" },
  // Signing in is with Google or a link sent by email (`lib/sign-in.ts`), so
  // there is no password to guess or phish. The auth fields stay, which is
  // where the emailed links keep their tokens. API keys are for agents and
  // scripts (`docs/cms-agent.md`).
  auth: {
    disableLocalStrategy: { enableFields: true, optionalPassword: true },
    strategies: [session],
    useAPIKey: true,
    tokenExpiration: 30 * 24 * 60 * 60,
    cookies: { secure: env.CMS_PUBLIC_URL.startsWith("https:") },
  },
  endpoints: signInEndpoints({
    clientId: env.CMS_GOOGLE_CLIENT_ID,
    clientSecret: env.CMS_GOOGLE_CLIENT_SECRET,
  }),
  admin: {
    useAsTitle: "name",
    defaultColumns: ["name", "email", "role", "committee"],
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
  hooks: {
    afterChange: [inviteNewUser],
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
    {
      name: "committee",
      type: "relationship",
      relationTo: "committees",
      label: "Comité local",
      saveToJWT: true,
      access: {
        // Clearing it would turn a committee editor into a national one.
        create: administratorsOnlyField,
        update: administratorsOnlyField,
      },
      admin: {
        description:
          "Vacío: edita toda la web. Con un comité: solo ve y edita el contenido de ese comité.",
        condition: (_data, siblingData: { role?: string }) =>
          siblingData.role === "editor",
      },
    },
    {
      // Payload's own API key field, given stricter access: only an
      // administrator can issue a key, and only on a saved account, so the
      // form for a new person shows none.
      name: "apiKey",
      type: "text",
      label: "Clave API",
      access: {
        create: () => false,
        update: administratorsOnlyField,
      },
    },
  ],
};
