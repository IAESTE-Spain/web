import type { CollectionConfig, FieldHook } from "payload";

import type { CommitteeSite } from "../payload-types";
import {
  committeeScopedRead,
  committeeScopedReadVersions,
  committeeScopedUpdate,
  liveCommitteeSitesOrEditors,
} from "../access/committee";
import {
  editorsAndAdministrators,
  editorsOnlyField,
  isCommitteeEditor,
  trashOrAdministrators,
} from "../access/roles";
import { pageFields } from "../fields/page";
import {
  ctaBandField,
  heroField,
  itemsField,
  sectionField,
  statsField,
  textSectionField,
} from "../fields/page-sections";
import {
  revalidateCollectionChange,
  revalidateCollectionDelete,
} from "../hooks/revalidate";
import { collectionPreview } from "../lib/preview";
import { committeeIdOf } from "../lib/preview-origin";

/** Only the national office creates a site, picks its committee or turns it on. */
const nationalOnly = { create: editorsOnlyField, update: editorsOnlyField };

/** Keeps the title in step with the committee's name. */
const nameFromCommittee: FieldHook<
  CommitteeSite,
  CommitteeSite["name"],
  CommitteeSite
> = async ({ siblingData, originalDoc, req, value }) => {
  const committee =
    committeeIdOf(siblingData) ??
    (originalDoc ? committeeIdOf(originalDoc) : null);
  if (committee === null) return value;
  const found = await req.payload.findByID({
    collection: "committees",
    id: committee,
    depth: 0,
    select: { name: true },
    overrideAccess: true,
    disableErrors: true,
    req,
  });
  return found?.name ?? value;
};

/**
 * One document per local committee with a site of its own at
 * `<slug>.iaeste.es`. The slots mirror the national home, about and join
 * pages so the site renders them with the same components; posts, events,
 * experiences and the team come from their collections, filtered by
 * committee.
 */
export const CommitteeSites: CollectionConfig = {
  slug: "committee-sites",
  labels: { singular: "Web del comité", plural: "Webs de comités" },
  trash: true,
  versions: {
    maxPerDoc: 30,
    drafts: { autosave: { interval: 2000 } },
  },
  access: {
    read: committeeScopedRead(liveCommitteeSitesOrEditors),
    create: editorsAndAdministrators,
    update: committeeScopedUpdate,
    delete: trashOrAdministrators,
    readVersions: committeeScopedReadVersions,
  },
  hooks: {
    afterChange: [revalidateCollectionChange],
    afterDelete: [revalidateCollectionDelete],
  },
  admin: {
    group: "Red de comités",
    useAsTitle: "name",
    defaultColumns: ["name", "enabled", "_status", "updatedAt"],
    description:
      "La web propia de cada comité local. La oficina nacional la crea y la activa; el comité escribe sus textos.",
    ...collectionPreview("committee-sites"),
  },
  defaultSort: "name",
  fields: [
    {
      name: "committee",
      type: "relationship",
      relationTo: "committees",
      label: "Comité local",
      required: true,
      unique: true,
      index: true,
      access: nationalOnly,
      admin: {
        position: "sidebar",
        description: "Cada comité tiene una sola web.",
        condition: (_data, _siblingData, { user }) => !isCommitteeEditor(user),
      },
    },
    {
      name: "name",
      type: "text",
      label: "Nombre",
      hooks: { beforeChange: [nameFromCommittee] },
      admin: {
        readOnly: true,
        description: "El nombre del comité. Se rellena solo.",
      },
    },
    {
      name: "enabled",
      type: "checkbox",
      label: "Web activada",
      defaultValue: false,
      access: nationalOnly,
      admin: {
        position: "sidebar",
        description:
          "Con la casilla marcada y la web publicada, la web se ve en la dirección del comité, por ejemplo lleida.iaeste.es.",
      },
    },
    ...pageFields({
      tracked: [
        { path: "home.hero.heading", label: "título de la portada" },
        { path: "home.about.heading", label: "presentación" },
        { path: "about.hero.heading", label: "título de quiénes somos" },
        { path: "about.whoWeAre.body", label: "texto de quiénes somos" },
        { path: "join.hero.heading", label: "título de únete" },
        { path: "join.volunteer.heading", label: "qué harás" },
        { path: "join.form.heading", label: "formulario" },
      ],
      tabs: [
        {
          name: "home",
          label: "Inicio",
          fields: [
            heroField(),
            sectionField({
              name: "about",
              label: "Presentación",
              description: "Quiénes sois, en dos o tres frases.",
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
            ctaBandField(),
          ],
        },
        {
          name: "about",
          label: "Quiénes somos",
          fields: [
            heroField({ primaryCta: false }),
            textSectionField({ name: "whoWeAre", label: "Quiénes somos" }),
            sectionField({
              name: "team",
              label: "Equipo",
              description:
                "Las personas se gestionan en Contenido › Equipo. Aquí salen las de tu comité.",
            }),
          ],
        },
        {
          name: "join",
          label: "Únete",
          fields: [
            heroField({ primaryCta: false }),
            sectionField({
              name: "volunteer",
              label: "Qué harás",
              description: "Qué hace un voluntario en el comité.",
              fields: [
                itemsField({
                  label: "Qué harás",
                  singular: "Tarea",
                  maxRows: 6,
                }),
              ],
            }),
            sectionField({
              name: "form",
              label: "Formulario",
              description:
                "Título y texto sobre el formulario para apuntarse al comité.",
            }),
          ],
        },
      ],
    }),
  ],
};
