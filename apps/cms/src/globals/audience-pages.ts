import type { Field, GlobalConfig } from "payload";

import {
  ctaBandField,
  heroField,
  itemsField,
  sectionField,
  statsField,
  stepsField,
} from "../fields/page-sections";
import { richTextEditor } from "../lib/lexical";
import { pageGlobal } from "./page-global";

interface AudiencePageOptions {
  slug: string;
  label: string;
  description: string;
  /** Section with extra detail, e.g. requirements or membership terms. */
  detailsLabel: string;
  extraSections?: Field[];
}

/**
 * The three audience pages share one structure: why IAESTE, how it works,
 * the details, figures, their FAQ section and a closing call to action.
 */
function audiencePage({
  slug,
  label,
  description,
  detailsLabel,
  extraSections = [],
}: AudiencePageOptions): GlobalConfig {
  return pageGlobal({
    slug,
    label,
    description,
    tracked: [
      { path: "hero.heading", label: "título de la cabecera" },
      { path: "hero.subheading", label: "subtítulo de la cabecera" },
      { path: "benefits.heading", label: "ventajas" },
      { path: "process.heading", label: "cómo funciona" },
      { path: "details.body", label: detailsLabel.toLowerCase() },
      { path: "cta.heading", label: "llamada a la acción" },
    ],
    tabs: [
      {
        label: "Cabecera",
        fields: [heroField({ secondaryCta: true })],
      },
      {
        label: "Secciones",
        fields: [
          sectionField({
            name: "benefits",
            label: "Ventajas",
            fields: [itemsField({ label: "Ventajas", singular: "Ventaja" })],
          }),
          sectionField({
            name: "process",
            label: "Cómo funciona",
            fields: [stepsField()],
          }),
          {
            name: "details",
            type: "group",
            label: detailsLabel,
            fields: [
              {
                name: "heading",
                type: "text",
                label: "Título de la sección",
                localized: true,
              },
              {
                name: "body",
                type: "richText",
                label: "Texto",
                localized: true,
                editor: richTextEditor,
              },
            ],
          },
          ...extraSections,
          statsField(),
          sectionField({
            name: "faq",
            label: "Preguntas frecuentes",
            description:
              "Las preguntas se gestionan en Contenido › Preguntas frecuentes.",
          }),
          ctaBandField(),
        ],
      },
    ],
  });
}

export const Students = audiencePage({
  slug: "students",
  label: "Estudiantes",
  description: "Prácticas remuneradas en el extranjero para estudiantes.",
  detailsLabel: "Requisitos y condiciones",
});

export const Companies = audiencePage({
  slug: "companies",
  label: "Empresas",
  description: "Acoger a estudiantes internacionales en prácticas.",
  detailsLabel: "Condiciones para la empresa",
  extraSections: [
    sectionField({
      name: "sponsorship",
      label: "Entidades patrocinadoras",
      description: "Cómo colaborar con IAESTE Spain como patrocinador.",
      fields: [
        {
          name: "logos",
          type: "upload",
          relationTo: "media",
          hasMany: true,
          label: "Logotipos de entidades colaboradoras",
          admin: {
            description: "Solo entidades que han aceptado aparecer.",
          },
        },
      ],
    }),
  ],
});

export const Universities = audiencePage({
  slug: "universities",
  label: "Universidades",
  description: "Convertirse en centro miembro y abrir prácticas a su alumnado.",
  detailsLabel: "Centros miembros",
});
