import path from "node:path";
import type { CollectionConfig } from "payload";

import {
  committeeBaseFilter,
  committeeScopedCreate,
  committeeScopedTrash,
  committeeScopedUpdate,
} from "../access/committee";
import { anyone } from "../access/roles";
import { committeeField } from "../fields/committee";
import {
  revalidateCollectionChange,
  revalidateCollectionDelete,
} from "../hooks/revalidate";

const webp = (quality: number) =>
  ({ format: "webp", options: { quality } }) as const;

/** Images for the whole site, stored under `staticDir`. */
export const createMedia = (staticDir: string): CollectionConfig => ({
  slug: "media",
  labels: { singular: "Imagen", plural: "Imágenes" },
  trash: true,
  admin: {
    group: "Contenido",
    description:
      "Fotos para toda la web. Usa fotos propias o con permiso de uso, y describe cada una.",
    baseFilter: committeeBaseFilter,
  },
  access: {
    read: anyone,
    create: committeeScopedCreate,
    update: committeeScopedUpdate,
    delete: committeeScopedTrash,
  },
  hooks: {
    afterChange: [revalidateCollectionChange],
    afterDelete: [revalidateCollectionDelete],
  },
  upload: {
    // A persistent volume in production, backed up with the database.
    staticDir: path.resolve(staticDir),
    mimeTypes: ["image/jpeg", "image/png", "image/webp", "image/avif"],
    pasteURL: false,
    focalPoint: true,
    crop: true,
    adminThumbnail: "thumbnail",
    imageSizes: [
      {
        name: "thumbnail",
        width: 400,
        height: 300,
        withoutEnlargement: true,
        formatOptions: webp(75),
      },
      {
        name: "card",
        width: 800,
        height: 600,
        withoutEnlargement: true,
        formatOptions: webp(78),
      },
      {
        name: "wide",
        width: 1600,
        withoutEnlargement: true,
        formatOptions: webp(80),
      },
      {
        name: "hero",
        width: 2400,
        withoutEnlargement: true,
        formatOptions: webp(80),
      },
    ],
  },
  fields: [
    {
      name: "alt",
      type: "text",
      label: "Texto alternativo",
      localized: true,
      required: true,
      admin: {
        description:
          "Describe lo que se ve, para quien no puede ver la imagen. Ejemplo: «Cinco estudiantes en un laboratorio de Múnich».",
      },
    },
    {
      name: "caption",
      type: "text",
      label: "Pie de foto",
      localized: true,
    },
    {
      name: "credit",
      type: "text",
      label: "Autoría o licencia",
      admin: { description: "Quién hizo la foto o con qué permiso se usa." },
    },
    committeeField({
      label: "Comité local",
      description: "Déjalo vacío si es de la oficina nacional.",
    }),
  ],
});
