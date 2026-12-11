import type { GroupField } from "payload";

import {
  ctaBandField,
  heroField,
  sectionField,
  statsField,
} from "../fields/page-sections";
import { pageGlobal } from "./page-global";

function audienceCard(name: string, label: string): GroupField {
  return {
    name,
    type: "group",
    label,
    fields: [
      {
        name: "title",
        type: "text",
        label: "Título",
        localized: true,
        required: true,
      },
      {
        name: "body",
        type: "textarea",
        label: "Texto",
        localized: true,
      },
      {
        name: "linkLabel",
        type: "text",
        label: "Texto del enlace",
        localized: true,
        admin: { description: "Enlaza a su página." },
      },
      {
        name: "image",
        type: "upload",
        relationTo: "media",
        label: "Imagen",
      },
    ],
  };
}

export const Home = pageGlobal({
  slug: "home",
  label: "Inicio",
  description: "La portada de la web.",
  tracked: [
    { path: "hero.heading", label: "título de la cabecera" },
    { path: "hero.subheading", label: "subtítulo de la cabecera" },
    { path: "audiences.students.title", label: "tarjeta de estudiantes" },
    { path: "audiences.companies.title", label: "tarjeta de empresas" },
    { path: "audiences.universities.title", label: "tarjeta de universidades" },
    { path: "about.heading", label: "sección qué es IAESTE" },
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
          name: "audiences",
          label: "Para quién",
          description:
            "La última línea de la portada: los textos de los enlaces de empresas y universidades. El título, la introducción y la tarjeta de estudiantes no se ven en la web.",
          fields: [
            audienceCard("students", "Estudiantes"),
            audienceCard("companies", "Empresas"),
            audienceCard("universities", "Universidades"),
          ],
        }),
        sectionField({
          name: "about",
          label: "Qué es IAESTE",
          fields: [
            {
              name: "linkLabel",
              type: "text",
              label: "Texto del enlace a Quiénes somos",
              localized: true,
            },
          ],
        }),
        statsField(),
        sectionField({
          name: "experiences",
          label: "Experiencias",
          description:
            "Carrusel con las experiencias marcadas como destacadas.",
        }),
        sectionField({
          name: "events",
          label: "Próximos eventos",
          description:
            "Solo se muestra si hay eventos publicados con fecha futura.",
        }),
        sectionField({
          name: "network",
          label: "Red de comités",
          description: "Mapa de los comités locales activos.",
        }),
        ctaBandField(),
      ],
    },
  ],
});
