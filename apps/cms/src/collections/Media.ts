import path from "node:path";
import type { CollectionConfig } from "payload";

import { env } from "@iaeste/env/cms";

import { anyone, editorsAndAdministrators } from "../access/roles";

export const Media: CollectionConfig = {
  slug: "media",
  labels: { singular: "Archivo", plural: "Archivos" },
  admin: { group: "Contenido" },
  access: {
    read: anyone,
    create: editorsAndAdministrators,
    update: editorsAndAdministrators,
    delete: editorsAndAdministrators,
  },
  upload: {
    // A persistent volume in production, backed up with the database.
    staticDir: path.resolve(env.CMS_MEDIA_DIR),
    mimeTypes: ["image/jpeg", "image/png", "image/webp", "image/avif"],
    focalPoint: true,
    crop: true,
  },
  fields: [
    {
      name: "alt",
      type: "text",
      label: "Texto alternativo",
      localized: true,
      required: true,
    },
  ],
};
