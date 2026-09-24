import { heroField, sectionField } from "../fields/page-sections";
import { pageGlobal } from "./page-global";

export const Contact = pageGlobal({
  slug: "contact",
  label: "Contacto",
  description:
    "Formas de contacto. Los correos generales se editan en Ajustes del sitio.",
  tracked: [
    { path: "hero.heading", label: "título de la cabecera" },
    { path: "form.heading", label: "formulario" },
    { path: "hero.subheading", label: "subtítulo de la cabecera" },
    { path: "form.intro", label: "texto del formulario" },
  ],
  tabs: [
    {
      label: "Cabecera",
      fields: [heroField({ image: false, primaryCta: false })],
    },
    {
      label: "Contacto",
      fields: [
        {
          name: "channels",
          type: "array",
          label: "Canales",
          labels: { singular: "Canal", plural: "Canales" },
          admin: {
            description:
              "Un correo por tipo de consulta, por ejemplo estudiantes, empresas o prensa.",
          },
          fields: [
            {
              type: "row",
              fields: [
                {
                  name: "label",
                  type: "text",
                  label: "Para qué",
                  localized: true,
                  required: true,
                  admin: { width: "50%", placeholder: "Empresas" },
                },
                {
                  name: "email",
                  type: "email",
                  label: "Correo",
                  required: true,
                  admin: { width: "50%" },
                },
              ],
            },
            {
              name: "description",
              type: "text",
              label: "Descripción",
              localized: true,
            },
          ],
        },
        sectionField({
          name: "form",
          label: "Formulario",
          description: "Texto sobre el formulario de contacto.",
        }),
        {
          name: "office",
          type: "group",
          label: "Oficina nacional",
          fields: [
            {
              name: "name",
              type: "text",
              label: "Nombre",
              admin: { placeholder: "Secretariado Nacional de IAESTE Spain" },
            },
            {
              name: "address",
              type: "textarea",
              label: "Dirección",
              admin: { description: "Una línea por renglón." },
            },
            {
              type: "row",
              fields: [
                {
                  name: "latitude",
                  type: "number",
                  label: "Latitud",
                  admin: { width: "50%", step: 0.0001 },
                },
                {
                  name: "longitude",
                  type: "number",
                  label: "Longitud",
                  admin: { width: "50%", step: 0.0001 },
                },
              ],
            },
          ],
        },
      ],
    },
  ],
});
