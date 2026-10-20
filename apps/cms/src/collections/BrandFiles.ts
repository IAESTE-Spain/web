import path from "node:path";
import type { CollectionConfig } from "payload";

import { hiddenFromCommitteeEditors } from "../access/committee";
import { referenceDefaults } from "./shared";

export const brandFileSections = [
  { label: "Fotos", value: "photos" },
  { label: "Redes sociales (portadas)", value: "social" },
  { label: "Más archivos", value: "documents" },
];

/**
 * The files to download from the brand guide: photos, profile covers and
 * documents, each with a description. Stored under `staticDir`.
 */
export const createBrandFiles = (staticDir: string): CollectionConfig => ({
  slug: "brand-files",
  labels: { singular: "Archivo de marca", plural: "Archivos de marca" },
  ...referenceDefaults,
  // Drag-and-drop ordering in the list view; the guide sorts by `_order`.
  orderable: true,
  admin: {
    group: "Marca",
    hidden: hiddenFromCommitteeEditors,
    useAsTitle: "title",
    defaultColumns: ["filename", "title", "section"],
    description:
      "Los archivos que se descargan desde la guía de marca. Arrastra las filas para cambiar el orden.",
  },
  upload: {
    staticDir: path.resolve(staticDir),
    // No SVG: an SVG served from the CMS's own address could run scripts.
    mimeTypes: [
      "image/jpeg",
      "image/png",
      "image/webp",
      "application/pdf",
      "application/zip",
    ],
    pasteURL: false,
    adminThumbnail: "preview",
    imageSizes: [
      {
        name: "preview",
        width: 720,
        withoutEnlargement: true,
        formatOptions: { format: "webp", options: { quality: 72 } },
      },
    ],
  },
  fields: [
    {
      name: "title",
      type: "text",
      label: "Título",
      localized: true,
      required: true,
    },
    {
      name: "description",
      type: "textarea",
      label: "Para qué sirve",
      localized: true,
      required: true,
      maxLength: 240,
    },
    {
      name: "section",
      type: "select",
      label: "Dónde aparece",
      required: true,
      defaultValue: "photos",
      options: brandFileSections,
      admin: { position: "sidebar" },
    },
    {
      name: "english",
      type: "checkbox",
      label: "El archivo tiene texto en inglés",
      admin: {
        position: "sidebar",
        description: "La tarjeta lo avisa a quien lo descarga.",
      },
    },
    {
      name: "preview",
      type: "upload",
      relationTo: "media",
      label: "Vista previa",
      admin: {
        position: "sidebar",
        description:
          "Solo para archivos que no son una imagen, como un PDF: una captura de la primera página.",
      },
    },
  ],
});
