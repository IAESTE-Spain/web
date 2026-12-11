import {
  feeFields,
  journeysField,
  pageImageField,
  placesField,
  sessionsField,
} from "../fields/cocon";
import { heroField, itemsField, sectionField } from "../fields/page-sections";
import { pageGlobal } from "./page-global";

const cardsField = () =>
  itemsField({ label: "Tarjetas", singular: "Tarjeta", maxRows: 6 });

export const CoCon = pageGlobal({
  slug: "cocon",
  label: "CoCon",
  description:
    "Encuentro de la comunidad de IAESTE España: información general, programa, talleres, equipo, cuotas y normas.",
  tracked: [
    { path: "hero.heading", label: "título de la cabecera" },
    { path: "information.heading", label: "información general" },
    { path: "arrival.heading", label: "llegada y transporte" },
    { path: "programme.heading", label: "programa" },
    { path: "workshops.heading", label: "talleres" },
    { path: "team.heading", label: "equipo CoCon" },
    { path: "policies.heading", label: "bienestar y normas" },
    { path: "fees.heading", label: "cuotas" },
  ],
  tabs: [
    {
      label: "Cabecera",
      fields: [
        heroField({ primaryCta: true }),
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
        {
          name: "dateline",
          type: "text",
          label: "Fecha y lugar",
          localized: true,
          admin: {
            description:
              "Se muestra bajo el título, en grande. Por ejemplo: 22–25 de abril de 2027 · València.",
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
            "Fechas, sede, alojamiento y datos prácticos para preparar la asistencia.",
          fields: [placesField(), cardsField()],
        }),
        sectionField({
          name: "arrival",
          label: "Llegada y transporte",
          description:
            "Cómo llegar desde cada aeropuerto y moverse por la ciudad.",
          fields: [journeysField(), cardsField()],
        }),
        sectionField({
          name: "programme",
          label: "Programa",
          description: "Calendario por días y franjas horarias del encuentro.",
          fields: [
            {
              name: "days",
              type: "array",
              label: "Días",
              labels: { singular: "Día", plural: "Días" },
              maxRows: 7,
              admin: { initCollapsed: true },
              fields: [
                {
                  name: "day",
                  type: "text",
                  label: "Día",
                  localized: true,
                  required: true,
                },
                {
                  name: "slots",
                  type: "array",
                  label: "Franjas horarias",
                  labels: { singular: "Franja", plural: "Franjas horarias" },
                  maxRows: 12,
                  admin: { initCollapsed: true },
                  fields: [
                    {
                      type: "row",
                      fields: [
                        {
                          name: "time",
                          type: "text",
                          label: "Horario",
                          required: true,
                          admin: { width: "35%", placeholder: "09:00 - 12:00" },
                        },
                        {
                          name: "title",
                          type: "textarea",
                          label: "Actividad",
                          localized: true,
                          required: true,
                          admin: { width: "65%" },
                        },
                      ],
                    },
                  ],
                },
              ],
            },
          ],
        }),
        sectionField({
          name: "workshops",
          label: "Talleres",
          description:
            "Sesiones prácticas, elección de talleres y aprendizaje.",
          fields: [pageImageField(), sessionsField(), cardsField()],
        }),
        sectionField({
          name: "team",
          label: "Equipo CoCon",
          description: "Personas organizadoras y canales de contacto.",
          fields: [
            {
              name: "members",
              type: "array",
              label: "Personas",
              labels: { singular: "Persona", plural: "Personas" },
              maxRows: 12,
              admin: { initCollapsed: true },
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
                      admin: { width: "50%" },
                    },
                    {
                      name: "phone",
                      type: "text",
                      label: "Teléfono",
                      admin: { width: "50%" },
                    },
                    {
                      name: "email",
                      type: "email",
                      label: "Correo",
                      admin: { width: "50%" },
                    },
                  ],
                },
                {
                  name: "photo",
                  type: "upload",
                  relationTo: "media",
                  label: "Foto",
                  admin: {
                    description:
                      "En vertical. Sin foto, la web muestra las iniciales.",
                  },
                },
              ],
            },
          ],
        }),
        sectionField({
          name: "policies",
          label: "Bienestar y normas",
          description:
            "Persona de confianza, código de conducta y condiciones.",
          fields: [
            pageImageField(),
            {
              name: "contact",
              type: "group",
              label: "Persona de confianza",
              admin: {
                description:
                  "Tarjeta con foto que sale antes de las demás de esta sección.",
              },
              fields: [
                {
                  name: "title",
                  type: "text",
                  label: "Título",
                  localized: true,
                },
                {
                  name: "description",
                  type: "textarea",
                  label: "Descripción",
                  localized: true,
                },
                { name: "name", type: "text", label: "Nombre", required: true },
                {
                  name: "role",
                  type: "text",
                  label: "Cargo",
                  localized: true,
                  required: true,
                },
                { name: "phone", type: "text", label: "Teléfono" },
                { name: "email", type: "email", label: "Correo" },
                {
                  name: "photo",
                  type: "upload",
                  relationTo: "media",
                  label: "Foto",
                },
              ],
            },
            cardsField(),
          ],
        }),
        sectionField({
          name: "fees",
          label: "Cuotas",
          description: "Cuotas de inscripción según el tipo de participante.",
          fields: [
            ...feeFields(),
            itemsField({ label: "Cuotas", singular: "Cuota", maxRows: 12 }),
          ],
        }),
      ],
    },
  ],
});
