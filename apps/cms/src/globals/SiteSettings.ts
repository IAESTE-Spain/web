import type { GlobalConfig } from "payload";

import { hiddenFromCommitteeEditors } from "../access/committee";
import { anyone, editorsAndAdministrators } from "../access/roles";
import { socialsField } from "../fields/socials";
import { httpsUrl } from "../fields/validators";
import { revalidateGlobalChange } from "../hooks/revalidate";

/**
 * Settings used on every page: contact addresses, social profiles, footer
 * text and search defaults. Saved changes go live at once; there is no
 * draft step.
 */
export const SiteSettings: GlobalConfig = {
  slug: "site-settings",
  label: "Ajustes del sitio",
  admin: {
    group: "Ajustes",
    hidden: hiddenFromCommitteeEditors,
    description:
      "Correos, redes sociales, pie de página, aviso de cookies y textos por defecto para buscadores. Los cambios se publican al guardar.",
  },
  access: {
    read: anyone,
    update: editorsAndAdministrators,
  },
  versions: { max: 20 },
  hooks: { afterChange: [revalidateGlobalChange] },
  fields: [
    {
      type: "tabs",
      tabs: [
        {
          label: "Contacto y redes",
          fields: [
            {
              name: "emails",
              type: "group",
              label: "Correos",
              fields: [
                {
                  type: "row",
                  fields: [
                    {
                      name: "general",
                      type: "email",
                      label: "General",
                      required: true,
                      admin: { width: "50%" },
                    },
                    {
                      name: "companies",
                      type: "email",
                      label: "Empresas y patrocinio",
                      admin: { width: "50%" },
                    },
                  ],
                },
                {
                  type: "row",
                  fields: [
                    {
                      name: "students",
                      type: "email",
                      label: "Estudiantes",
                      admin: { width: "50%" },
                    },
                    {
                      name: "universities",
                      type: "email",
                      label: "Universidades",
                      admin: { width: "50%" },
                    },
                  ],
                },
              ],
            },
            socialsField(),
            {
              name: "applicationUrl",
              type: "text",
              label: "Portal de solicitudes",
              validate: httpsUrl,
              admin: {
                description:
                  "Plataforma externa donde los estudiantes presentan su solicitud de prácticas.",
                placeholder: "https://",
              },
            },
          ],
        },
        {
          label: "Pie de página",
          fields: [
            {
              name: "footer",
              type: "group",
              label: "Pie de página",
              fields: [
                {
                  name: "about",
                  type: "textarea",
                  label: "Texto breve",
                  localized: true,
                  maxLength: 300,
                  admin: {
                    description: "Una o dos frases sobre IAESTE Spain.",
                  },
                },
                {
                  name: "legalName",
                  type: "text",
                  label: "Nombre legal",
                  admin: {
                    description:
                      "Aparece junto al año en el aviso de copyright.",
                  },
                },
              ],
            },
          ],
        },
        {
          label: "Aviso de cookies",
          fields: [
            {
              name: "cookieBanner",
              type: "group",
              label: "Aviso de cookies",
              admin: {
                description:
                  "El aviso que pide permiso para las cookies. Los botones y el enlace a la política de privacidad no cambian. Si dejas un campo vacío, se usa el texto por defecto.",
              },
              fields: [
                {
                  name: "title",
                  type: "text",
                  label: "Título",
                  localized: true,
                  maxLength: 60,
                },
                {
                  name: "text",
                  type: "textarea",
                  label: "Texto",
                  localized: true,
                  maxLength: 300,
                  admin: {
                    description:
                      "Di para qué se usan las cookies. Si añades cookies nuevas, actualiza también la política de privacidad.",
                  },
                },
              ],
            },
          ],
        },
        {
          label: "SEO por defecto",
          fields: [
            {
              name: "seo",
              type: "group",
              label: "SEO por defecto",
              admin: {
                description:
                  "Se usa en las páginas que no tienen sus propios textos para buscadores.",
              },
              fields: [
                {
                  name: "description",
                  type: "textarea",
                  label: "Descripción",
                  localized: true,
                  maxLength: 200,
                },
                {
                  name: "image",
                  type: "upload",
                  relationTo: "media",
                  label: "Imagen al compartir",
                },
              ],
            },
          ],
        },
      ],
    },
  ],
};
