import type { CollectionConfig } from "payload";

import { hiddenFromCommitteeEditors } from "../access/committee";
import { completenessField } from "../fields/completeness";
import { richTextEditor } from "../lib/lexical";
import { referenceDefaults } from "./shared";

export const faqCategories = [
  { label: "Estudiantes", value: "students" },
  { label: "Empresas", value: "companies" },
  { label: "Universidades", value: "universities" },
  { label: "General", value: "general" },
];

export const Faq: CollectionConfig = {
  slug: "faq",
  labels: { singular: "Pregunta frecuente", plural: "Preguntas frecuentes" },
  ...referenceDefaults,
  // Drag-and-drop ordering in the list view; the site sorts by `_order`.
  orderable: true,
  admin: {
    group: "Contenido",
    hidden: hiddenFromCommitteeEditors,
    useAsTitle: "question",
    defaultColumns: ["question", "category"],
    description:
      "Arrastra las filas para cambiar el orden en que aparecen en la web.",
  },
  fields: [
    {
      name: "question",
      type: "text",
      label: "Pregunta",
      localized: true,
      required: true,
    },
    {
      name: "category",
      type: "select",
      label: "Sección",
      required: true,
      defaultValue: "students",
      index: true,
      options: faqCategories,
      admin: {
        position: "sidebar",
        description: "La página en la que aparece la pregunta.",
      },
    },
    completenessField([
      { path: "question", label: "pregunta" },
      { path: "answer", label: "respuesta" },
    ]),
    {
      name: "answer",
      type: "richText",
      label: "Respuesta",
      localized: true,
      required: true,
      editor: richTextEditor,
    },
  ],
};
