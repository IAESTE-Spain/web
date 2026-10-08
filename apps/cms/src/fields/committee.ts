import type { FieldHook, RelationshipField } from "payload";

import { committeeOf, isCommitteeEditor } from "../access/roles";

interface CommitteeFieldOptions {
  label: string;
  description: string;
  width?: string;
}

/**
 * A committee editor's documents always belong to their committee, whatever
 * the request sends. Field access cannot do this: Payload drops a denied
 * value silently, which would leave a new document national.
 */
const stampOwnCommittee: FieldHook = ({ req }) =>
  // Returning undefined leaves the value as sent.
  isCommitteeEditor(req.user) ? committeeOf(req.user) : undefined;

/**
 * The committee that owns a document; empty means the national office. Pair
 * with the access functions in `../access/committee.ts`. Committee editors
 * never see the field.
 */
export function committeeField({
  label,
  description,
  width,
}: CommitteeFieldOptions): RelationshipField {
  return {
    name: "committee",
    type: "relationship",
    relationTo: "committees",
    label,
    index: true,
    hooks: { beforeValidate: [stampOwnCommittee] },
    admin: {
      description,
      ...(width ? { width } : { position: "sidebar" }),
      condition: (_data, _siblingData, { user }) => !isCommitteeEditor(user),
    },
  };
}
