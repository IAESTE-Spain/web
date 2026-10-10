import type { CollectionConfig } from "payload";

import { committeeBaseFilter } from "../access/committee";
import { committeeField } from "../fields/committee";
import { committeePageSlug } from "../fields/committee-page-slug";
import { pageFields } from "../fields/page";
import { heroField } from "../fields/page-sections";
import { sectionsField } from "../fields/sections";
import { localizedSlugField } from "../fields/slug";
import { collectionPreview } from "../lib/preview";
import { committeeEditorialAccess, editorialDefaults } from "./shared";

/**
 * A committee's own pages besides home, about and join, at
 * `<committee slug>.iaeste.es/<locale>/<slug>`. Built from the same sections
 * as the committee site; the site lists them in its menu and footer.
 */
export const CommitteePages: CollectionConfig = {
  slug: "committee-pages",
  labels: { singular: "Página de comité", plural: "Páginas de comités" },
  ...editorialDefaults,
  access: committeeEditorialAccess,
  // Menus and links need the title and slug, not the whole page.
  defaultPopulate: { title: true, slug: true },
  admin: {
    group: "Red de comités",
    useAsTitle: "title",
    defaultColumns: ["title", "committee", "_status", "updatedAt"],
    description:
      "Páginas propias de la web de un comité, además de inicio, quiénes somos y únete.",
    baseFilter: committeeBaseFilter,
    ...collectionPreview("committee-pages"),
  },
  defaultSort: "title",
  fields: [
    {
      name: "title",
      type: "text",
      label: "Título",
      localized: true,
      required: true,
      admin: { description: "También es el texto del enlace en el menú." },
    },
    localizedSlugField("title", {
      disableUnique: true,
      validate: committeePageSlug,
    }),
    {
      ...committeeField({
        label: "Comité local",
        description: "La página sale en la web de este comité.",
      }),
      required: true,
    },
    ...pageFields({
      tracked: [
        { path: "title", label: "título" },
        { path: "hero.heading", label: "título de la cabecera" },
      ],
      tabs: [
        {
          label: "Contenido",
          fields: [heroField(), sectionsField({ defaultValue: ["imageText"] })],
        },
      ],
    }),
  ],
};
