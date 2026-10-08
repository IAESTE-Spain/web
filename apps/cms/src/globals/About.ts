import {
  heroField,
  itemsField,
  sectionField,
  statsField,
  textSectionField,
} from "../fields/page-sections";
import { pageGlobal } from "./page-global";

export const About = pageGlobal({
  slug: "about",
  label: "Quiénes somos",
  description: "Qué es IAESTE, su historia, misión y valores, y el equipo.",
  tracked: [
    { path: "hero.heading", label: "título de la cabecera" },
    { path: "whoWeAre.body", label: "quiénes somos" },
    { path: "mission.body", label: "misión" },
    { path: "vision.body", label: "visión" },
    { path: "team.heading", label: "sección del equipo" },
  ],
  tabs: [
    {
      label: "Cabecera",
      fields: [heroField({ primaryCta: false })],
    },
    {
      label: "Quiénes somos",
      fields: [
        textSectionField({ name: "whoWeAre", label: "Quiénes somos" }),
        {
          name: "milestones",
          type: "array",
          label: "Historia",
          labels: { singular: "Hito", plural: "Hitos" },
          admin: {
            initCollapsed: true,
            description: "Fechas clave, de la más antigua a la más reciente.",
          },
          fields: [
            {
              type: "row",
              fields: [
                {
                  name: "year",
                  type: "number",
                  label: "Año",
                  required: true,
                  admin: { width: "20%" },
                },
                {
                  name: "title",
                  type: "text",
                  label: "Qué pasó",
                  localized: true,
                  required: true,
                  admin: { width: "80%" },
                },
              ],
            },
            {
              name: "description",
              type: "textarea",
              label: "Detalle",
              localized: true,
            },
          ],
        },
        statsField(),
      ],
    },
    {
      label: "Misión y valores",
      fields: [
        {
          name: "mission",
          type: "group",
          label: "Misión",
          fields: [
            {
              name: "heading",
              type: "text",
              label: "Título",
              localized: true,
            },
            {
              name: "body",
              type: "textarea",
              label: "Texto",
              localized: true,
            },
          ],
        },
        {
          name: "vision",
          type: "group",
          label: "Visión",
          fields: [
            {
              name: "heading",
              type: "text",
              label: "Título",
              localized: true,
            },
            {
              name: "body",
              type: "textarea",
              label: "Texto",
              localized: true,
            },
          ],
        },
        sectionField({
          name: "values",
          label: "Valores",
          fields: [itemsField({ label: "Valores", singular: "Valor" })],
        }),
      ],
    },
    {
      label: "Equipo",
      fields: [
        sectionField({
          name: "team",
          label: "Equipo",
          description: "Las personas se gestionan en Contenido › Equipo.",
        }),
      ],
    },
  ],
});
