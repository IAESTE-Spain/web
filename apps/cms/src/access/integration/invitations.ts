import assert from "node:assert/strict";
import { it } from "node:test";
import { setTimeout as sleep } from "node:timers/promises";
import type { PayloadRequest, SendEmailOptions } from "payload";
import { createLocalReq, logoutOperation } from "payload";

import type { TestCms } from "./cms";
import { session } from "../../lib/sign-in";

/** The email a person gets when someone else creates their account. */
export function invitationCases(cms: TestCms): void {
  const email = "invitada@example.com";

  it("an account an administrator creates gets an email that says how to sign in", async () => {
    const sent = await emailsSentBy(cms, () =>
      cms.payload.create({
        collection: "users",
        data: { name: "Invitada", email, role: "editor" },
        ...cms.as("admin"),
      }),
    );

    const [invitation] = sent;
    assert.equal(sent.length, 1);
    assert.ok(invitation);
    assert.equal(invitation.to, email);
    assert.match(String(invitation.html), /\/admin"/);
  });

  it("the new account signs in once with a link sent to its email", async () => {
    const sent = await emailsSentBy(
      cms,
      () => post(cms, "/magic-link", { email }),
      1,
    );
    const token = /token=([\w-]+)/.exec(String(sent[0]?.html))?.[1];
    assert.ok(token, "the email has no sign-in link");

    const response = await post(cms, "/magic-link/verify", { token });
    const cookie = response.headers
      .getSetCookie()
      .find((c) => c.startsWith("payload-token="))
      ?.split(";")[0];
    assert.ok(cookie, "no session cookie");
    const signedIn = () =>
      session.authenticate({
        headers: new Headers({ cookie, "Sec-Fetch-Site": "same-origin" }),
        payload: cms.payload,
        isGraphQL: false,
        strategyName: "session",
      });
    const { user } = await signedIn();
    assert.equal(user?.email, email);

    const again = await post(cms, "/magic-link/verify", { token });
    assert.equal(again.headers.get("location"), "/admin/login?link=expired");

    const req = await createLocalReq({ user }, cms.payload);
    await logoutOperation({ collection: cms.payload.collections.users, req });
    assert.equal((await signedIn()).user, null, "logout left the session");
  });

  it("an account created with nobody signed in gets no email", async () => {
    const sent = await emailsSentBy(cms, () =>
      cms.payload.create({
        collection: "users",
        data: {
          name: "Sin invitación",
          email: "sin-invitacion@example.com",
          role: "editor",
        },
        ...cms.system,
      }),
    );
    assert.equal(sent.length, 0);
  });
}

/** Posts a form to one of the users collection's endpoints. */
async function post(
  cms: TestCms,
  path: string,
  fields: Record<string, string>,
): Promise<Response> {
  const { endpoints } = cms.payload.collections.users.config;
  const endpoint = (endpoints || []).find(
    (e) => e.path === path && e.method === "post",
  );
  assert.ok(endpoint, `no endpoint ${path}`);
  const form = new FormData();
  for (const [key, value] of Object.entries(fields)) form.set(key, value);
  const req: PayloadRequest = await createLocalReq({}, cms.payload);
  req.formData = () => Promise.resolve(form);
  return endpoint.handler(req);
}

async function emailsSentBy(
  cms: TestCms,
  run: () => Promise<unknown>,
  expected = 0,
): Promise<SendEmailOptions[]> {
  const sent: SendEmailOptions[] = [];
  const { sendEmail } = cms.payload;
  cms.payload.sendEmail = (message: SendEmailOptions) => {
    sent.push(message);
    return Promise.resolve();
  };
  try {
    await run();
    // Some emails go out after the request that sends them has answered.
    for (let i = 0; sent.length < expected && i < 100; i++) await sleep(50);
  } finally {
    cms.payload.sendEmail = sendEmail;
  }
  return sent;
}
