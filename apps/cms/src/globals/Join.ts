import {
  ctaBandField,
  heroField,
  itemsField,
  sectionField,
  stepsField,
} from "../fields/page-sections";
import { pageGlobal } from "./page-global";

export const Join = pageGlobal({
  slug: "join",
  label: "Participa",
  description:
    "Hacerse voluntario en un comité local o fundar uno en una ciudad nueva.",
  tracked: [
    { path: "hero.heading", label: "título de la cabecera" },
    { path: "volunteer.heading", label: "hazte voluntario" },
    { path: "startCommittee.heading", label: "funda un comité" },
    { path: "network.heading", label: "mapa de comités" },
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
          name: "volunteer",
          label: "Hazte voluntario",
          description: "Qué hace un voluntario en su comité local.",
          fields: [
            itemsField({ label: "Qué harás", singular: "Tarea", maxRows: 6 }),
          ],
        }),
        sectionField({
          name: "startCommittee",
          label: "Funda un comité",
          description: "Para ciudades o universidades sin comité local.",
          fields: [stepsField()],
        }),
        sectionField({
          name: "network",
          label: "Mapa de comités",
          description:
            "Mapa y buscador de comités. Los comités se gestionan en Red de comités.",
        }),
        ctaBandField(),
      ],
    },
  ],
});
