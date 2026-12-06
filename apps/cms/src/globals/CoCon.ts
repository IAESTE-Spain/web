import { heroField, itemsField, sectionField } from "../fields/page-sections";
import { pageGlobal } from "./page-global";

const cardsField = () =>
  itemsField({ label: "Tarjetas", singular: "Tarjeta", maxRows: 6 });

export const CoCon = pageGlobal({
  slug: "cocon",
  label: "CoCon",
  description:
    "Encuentro de la comunidad de IAESTE España: información general, programa, talleres, equipo, normas y patrocinadores.",
  tracked: [
    { path: "hero.heading", label: "título de la cabecera" },
    { path: "information.heading", label: "información general" },
    { path: "programme.heading", label: "programa" },
    { path: "workshops.heading", label: "talleres" },
    { path: "team.heading", label: "equipo CoCon" },
    { path: "policies.heading", label: "bienestar y normas" },
    { path: "sponsors.heading", label: "patrocinadores y colaboradores" },
  ],
  tabs: [
    {
      label: "Cabecera",
      fields: [
        heroField({ primaryCta: false }),
        {
          name: "notice",
          type: "textarea",
          label: "Aviso",
          localized: true,
          admin: {
            description:
              "Aviso opcional sobre el estado de la edición. Se muestra sobre las secciones.",
          },
        },
      ],
    },
    {
      label: "Secciones",
      fields: [
        sectionField({
          name: "information",
          label: "Información general",
          description:
            "Fechas, sede, llegada, alojamiento y datos prácticos para preparar la asistencia.",
          fields: [cardsField()],
        }),
        sectionField({
          name: "programme",
          label: "Programa",
          description: "Resumen de las actividades antes, durante y después.",
          fields: [cardsField()],
        }),
        sectionField({
          name: "workshops",
          label: "Talleres",
          description:
            "Sesiones prácticas, elección de talleres y aprendizaje.",
          fields: [cardsField()],
        }),
        sectionField({
          name: "team",
          label: "Equipo CoCon",
          description: "Personas organizadoras y canales de contacto.",
          fields: [cardsField()],
        }),
        sectionField({
          name: "policies",
          label: "Bienestar y normas",
          description:
            "Persona de confianza, código de conducta y condiciones.",
          fields: [cardsField()],
        }),
        sectionField({
          name: "sponsors",
          label: "Patrocinadores y colaboradores",
          description: "Entidades colaboradoras y opciones de patrocinio.",
          fields: [cardsField()],
        }),
      ],
    },
  ],
});
