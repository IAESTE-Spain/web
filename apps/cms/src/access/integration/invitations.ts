import assert from "node:assert/strict";
import { it } from "node:test";
import type { SendEmailOptions } from "payload";

import type { TestCms } from "./cms";

/** The email a person gets when someone else creates their account. */
export function invitationCases(cms: TestCms): void {
  it("an account an administrator creates gets an email whose link sets its password", async () => {
    const email = "invitada@example.com";
    const sent = await emailsSentBy(cms, () =>
      cms.payload.create({
        collection: "users",
        data: {
          name: "Invitada",
          email,
          password: "provisional-del-admin",
          role: "editor",
        },
        ...cms.as("admin"),
      }),
    );

    const [invitation] = sent;
    assert.equal(sent.length, 1);
    assert.ok(invitation);
    assert.equal(invitation.to, email);
    const token = /\/admin\/reset\/([0-9a-f]+)"/.exec(
      String(invitation.html),
    )?.[1];
    assert.ok(token, "the email has no password link");

    const password = "elegida-por-ella";
    await cms.payload.resetPassword({
      collection: "users",
      data: { token, password },
      overrideAccess: true,
    });
    const login = await cms.payload.login({
      collection: "users",
      data: { email, password },
    });
    assert.ok(login.token);
  });

  it("an account created with nobody signed in gets no email", async () => {
    const sent = await emailsSentBy(cms, () =>
      cms.payload.create({
        collection: "users",
        data: {
          name: "Sin invitación",
          email: "sin-invitacion@example.com",
          password: "contrasena-de-prueba",
          role: "editor",
        },
        ...cms.system,
      }),
    );
    assert.equal(sent.length, 0);
  });
}

async function emailsSentBy(
  cms: TestCms,
  run: () => Promise<unknown>,
): Promise<SendEmailOptions[]> {
  const sent: SendEmailOptions[] = [];
  const { sendEmail } = cms.payload;
  cms.payload.sendEmail = (message: SendEmailOptions) => {
    sent.push(message);
    return Promise.resolve();
  };
  try {
    await run();
  } finally {
    cms.payload.sendEmail = sendEmail;
  }
  return sent;
}
