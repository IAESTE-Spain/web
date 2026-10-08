import type { CollectionConfig } from "payload";

import { editorsOnlyField, isEditor } from "../access/roles";
import { committeeField } from "../fields/committee";
import { completenessField } from "../fields/completeness";
import { seoField } from "../fields/seo";
import { localizedSlugField } from "../fields/slug";
import { richTextEditor } from "../lib/lexical";
import { collectionPreview } from "../lib/preview";
import {
  committeeEditorialAccess,
  editorialDefaults,
  publishedAtField,
} from "./shared";

export const Posts: CollectionConfig = {
  slug: "posts",
  labels: { singular: "Noticia", plural: "Blog" },
  ...editorialDefaults,
  access: committeeEditorialAccess,
  admin: {
    group: "Contenido",
    useAsTitle: "title",
    defaultColumns: ["title", "_status", "publishedAt", "updatedAt"],
    description: "Noticias y artículos del blog.",
    ...collectionPreview("posts"),
  },
  defaultSort: "-publishedAt",
  fields: [
    {
      name: "title",
      type: "text",
      label: "Título",
      localized: true,
      required: true,
    },
    localizedSlugField(),
    publishedAtField(),
    committeeField({
      label: "Comité local",
      description:
        "Déjalo vacío si es del blog nacional. Si es de un comité, sale en la web de ese comité.",
    }),
    {
      name: "alsoOnNational",
      type: "checkbox",
      label: "Mostrar también en iaeste.es",
      defaultValue: false,
      access: { create: editorsOnlyField, update: editorsOnlyField },
      admin: {
        position: "sidebar",
        description: "La noticia sale también en el blog nacional.",
        condition: (data, _siblingData, { user }) =>
          Boolean(data.committee) && isEditor(user),
      },
    },
    completenessField([
      { path: "title", label: "título" },
      { path: "excerpt", label: "resumen" },
      { path: "body", label: "texto" },
      { path: "seo.description", label: "descripción SEO" },
    ]),
    {
      name: "excerpt",
      type: "textarea",
      label: "Resumen",
      localized: true,
      required: true,
      maxLength: 280,
      admin: {
        description:
          "Una o dos frases. Se muestra en el listado del blog y al compartir.",
      },
    },
    {
      name: "cover",
      type: "upload",
      relationTo: "media",
      label: "Imagen de portada",
      required: true,
    },
    {
      name: "body",
      type: "richText",
      label: "Texto",
      localized: true,
      required: true,
      editor: richTextEditor,
    },
    {
      type: "row",
      fields: [
        {
          name: "tags",
          type: "relationship",
          relationTo: "tags",
          hasMany: true,
          label: "Etiquetas",
          admin: { width: "50%" },
        },
        {
          name: "author",
          type: "text",
          label: "Autoría",
          defaultValue: "IAESTE Spain",
          admin: { width: "50%" },
        },
      ],
    },
    seoField(),
  ],
};
