import type { AccessArgs, PayloadRequest } from "payload";

/** Users as Payload puts them on `req.user`: the committee is an id. */
export const administrator = {
  id: 1,
  role: "administrator" as const,
  committee: null,
};
/** The committee is ignored: administrators always see everything. */
export const administratorWithCommittee = {
  id: 2,
  role: "administrator" as const,
  committee: 7,
};
export const nationalEditor = {
  id: 3,
  role: "editor" as const,
  committee: null,
};
export const committeeEditor = { id: 4, role: "editor" as const, committee: 7 };
/** The same editor with the committee populated, as at `depth` > 0. */
export const committeeEditorPopulated = {
  ...committeeEditor,
  committee: { id: 7 },
};

/** The arguments Payload passes to an access function for `user`'s request. */
export function accessArgs(user: object | null, data?: unknown): AccessArgs {
  return { req: { user } as unknown as PayloadRequest, data };
}
