import type { CollectionConfig, DateField } from "payload";

import {
  committeeScopedCreate,
  committeeScopedRead,
  committeeScopedReadVersions,
  committeeScopedTrash,
  committeeScopedUpdate,
} from "../access/committee";
import {
  editorsAndAdministrators,
  publishedOrEditors,
  trashOrAdministrators,
  untrashedOrEditors,
} from "../access/roles";
import {
  revalidateCollectionChange,
  revalidateCollectionDelete,
} from "../hooks/revalidate";

/**
 * Settings shared by every editorial collection with drafts: versions,
 * autosave, scheduled publishing, trash, access and site revalidation.
 */
export const editorialDefaults = {
  trash: true,
  versions: {
    maxPerDoc: 30,
    drafts: {
      autosave: { interval: 2000 },
      schedulePublish: { timeFormat: "HH:mm" },
    },
  },
  access: {
    read: publishedOrEditors,
    create: editorsAndAdministrators,
    update: editorsAndAdministrators,
    delete: trashOrAdministrators,
    readVersions: editorsAndAdministrators,
  },
  hooks: {
    afterChange: [revalidateCollectionChange],
    afterDelete: [revalidateCollectionDelete],
  },
} satisfies Partial<CollectionConfig>;

/** Settings for collections without drafts (FAQ, team, committees, tags). */
export const referenceDefaults = {
  trash: true,
  access: {
    read: untrashedOrEditors,
    create: editorsAndAdministrators,
    update: editorsAndAdministrators,
    delete: trashOrAdministrators,
  },
  hooks: {
    afterChange: [revalidateCollectionChange],
    afterDelete: [revalidateCollectionDelete],
  },
} satisfies Partial<CollectionConfig>;

/**
 * Access for editorial collections local committees write to. The collection
 * must also have `committeeField()`.
 */
export const committeeEditorialAccess = {
  read: committeeScopedRead(publishedOrEditors),
  create: committeeScopedCreate,
  update: committeeScopedUpdate,
  delete: committeeScopedTrash,
  readVersions: committeeScopedReadVersions,
} satisfies CollectionConfig["access"];

/** The same for collections without drafts. */
export const committeeReferenceAccess = {
  read: committeeScopedRead(untrashedOrEditors),
  create: committeeScopedCreate,
  update: committeeScopedUpdate,
  delete: committeeScopedTrash,
} satisfies CollectionConfig["access"];

/**
 * Publication date shown to readers and used for ordering. Filled with the
 * moment of first publication when left empty.
 */
export function publishedAtField(): DateField {
  return {
    name: "publishedAt",
    type: "date",
    label: "Fecha de publicación",
    index: true,
    admin: {
      position: "sidebar",
      date: { pickerAppearance: "dayAndTime", timeFormat: "HH:mm" },
      description: "Se rellena al publicar por primera vez si está vacía.",
    },
    hooks: {
      beforeChange: [
        ({ value, siblingData }) => {
          const current = value as string | null | undefined;
          if (current) return current;
          const data = siblingData as { _status?: string };
          return data._status === "published"
            ? new Date().toISOString()
            : current;
        },
      ],
    },
  };
}
