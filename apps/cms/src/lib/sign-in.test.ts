import assert from "node:assert/strict";
import { afterEach, describe, it } from "node:test";
import { setTimeout as sleep } from "node:timers/promises";
import type { Endpoint, PayloadRequest } from "payload";
import { SignJWT } from "jose";

import { session, signInEndpoints } from "./sign-in";

/**
 * Each case is a reason sign-in must refuse someone. Dropping any of these
 * checks would still leave the happy path working, so nothing else would
 * notice. Google, the database and the mail are stood in for: the callback's
 * fetch returns a canned token response, and Payload is a stub holding one
 * user that records the emails it is asked to send.
 */

const CLIENT_ID = "client.apps.googleusercontent.com";
const SERVER_URL = "http://localhost:3001";

type Where = Record<string, { equals?: string; greater_than?: string }>;

const user: Record<string, string | number | null> = {
  id: 1,
  email: "ana@example.com",
  resetPasswordToken: null,
  resetPasswordExpiration: null,
};
let sessions: { id: string }[] = [];
const sent: string[] = [];
let sendCalls = 0;
let sendFails = false;

const matches = (where: Where) =>
  Object.entries(where).every(([field, { equals, greater_than }]) =>
    equals !== undefined
      ? user[field] === equals
      : String(user[field] ?? "") > (greater_than ?? ""),
  );

const payload = {
  secret: "payload-secret",
  config: {
    cookiePrefix: "payload",
    serverURL: SERVER_URL,
    csrf: [SERVER_URL],
  },
  collections: {
    users: {
      config: {
        slug: "users",
        fields: [],
        auth: {
          tokenExpiration: 7200,
          useSessions: true,
          cookies: { sameSite: "Lax", secure: false },
        },
      },
    },
  },
  email: { name: "resend-rest" },
  findByID: ({ id }: { id: number }) =>
    Promise.resolve(id === user.id ? { ...user, sessions } : null),
  db: {
    findOne: ({ where }: { where: Where }) =>
      Promise.resolve(matches(where) ? { ...user, sessions } : null),
    updateOne: ({ data }: { data: typeof user & { sessions?: [] } }) => {
      sessions = data.sessions ?? [];
      user.resetPasswordToken = data.resetPasswordToken ?? null;
      user.resetPasswordExpiration = data.resetPasswordExpiration ?? null;
      return Promise.resolve();
    },
  },
  update: ({ data }: { data: object }) =>
    Promise.resolve(Object.assign(user, data)),
  sendEmail: ({ html }: { html: string }) => {
    sendCalls++;
    if (sendFails) return Promise.reject(new Error("Resend is down"));
    sent.push(html);
    return Promise.resolve();
  },
  logger: { info: () => undefined, error: () => undefined },
};

const endpoints = signInEndpoints({
  clientId: CLIENT_ID,
  clientSecret: "client-secret",
});
const endpoint = (path: string, list = endpoints, method = "") => {
  const found = list.find(
    (e) => e.path === path && (!method || e.method === method),
  );
  assert.ok(found, `no endpoint ${path}`);
  return found;
};

function request(
  path: string,
  init: { cookie?: string; form?: Record<string, string> } = {},
): PayloadRequest {
  const form = new FormData();
  for (const [key, value] of Object.entries(init.form ?? {})) {
    form.set(key, value);
  }
  return {
    url: `${SERVER_URL}${path}`,
    headers: new Headers({ cookie: init.cookie ?? "" }),
    payload,
    formData: () => Promise.resolve(form),
  } as unknown as PayloadRequest;
}

const call = async (e: Endpoint, req: PayloadRequest) => e.handler(req);

const sessionCookie = (response: Response) =>
  response.headers
    .getSetCookie()
    .find((c) => c.startsWith("payload-token="))
    ?.split(";")[0] ?? "";

async function signedInAs(cookie: string, origin = SERVER_URL) {
  const { user: signedIn } = await session.authenticate({
    headers: new Headers({ cookie, Origin: origin }),
    payload,
  } as never);
  return signedIn?.id;
}

describe("signing in with Google", () => {
  const realFetch = globalThis.fetch;
  afterEach(() => {
    globalThis.fetch = realFetch;
  });

  const unsigned = (claims: object) =>
    [{ alg: "RS256" }, claims]
      .map((part) => Buffer.from(JSON.stringify(part)).toString("base64url"))
      .join(".") + ".sig";
  const good = {
    iss: "https://accounts.google.com",
    aud: CLIENT_ID,
    email: user.email,
    email_verified: true,
  };

  function google(
    idToken: object | null,
    { state = "s", cookie = "google-state=s" } = {},
  ) {
    globalThis.fetch = () =>
      Promise.resolve(
        Response.json(idToken ? { id_token: unsigned(idToken) } : {}),
      );
    return call(
      endpoint("/google/callback"),
      request(`/api/users/google/callback?state=${state}&code=c`, { cookie }),
    );
  }

  it("signs in a verified account whose email has a user", async () => {
    const response = await google(good);
    assert.match(await response.text(), /url=\/admin"/);
    assert.equal(await signedInAs(sessionCookie(response)), user.id);
  });

  it("refuses a state that does not match the cookie", async () => {
    assert.equal((await google(good, { state: "other" })).status, 400);
    assert.equal((await google(good, { cookie: "" })).status, 400);
  });

  it("refuses a token issued to another client or by another issuer", async () => {
    const otherClient = { ...good, aud: "other.apps.googleusercontent.com" };
    assert.equal((await google(otherClient)).status, 403);
    assert.equal(
      (await google({ ...good, iss: "https://evil.example" })).status,
      403,
    );
  });

  it("refuses an unverified email and an email with no user", async () => {
    assert.equal(
      (await google({ ...good, email_verified: false })).status,
      403,
    );
    assert.equal(
      (await google({ ...good, email: "otra@example.com" })).status,
      403,
    );
  });

  it("refuses a response without an id token", async () => {
    assert.equal((await google(null)).status, 502);
  });

  it("says so when it has no credentials", async () => {
    const unconfigured = signInEndpoints({});
    const response = await call(
      endpoint("/google", unconfigured),
      request("/api/users/google"),
    );
    assert.equal(response.status, 500);
  });
});

describe("the session cookie", () => {
  const sign = (claims: object, alg = "HS256") =>
    new SignJWT({ id: user.id, collection: "users", ...claims })
      .setProtectedHeader({ alg })
      .setExpirationTime("1h")
      .sign(new TextEncoder().encode(payload.secret));

  it("works for a session saved on the user, and only while it is", async () => {
    sessions = [{ id: "s1" }];
    const cookie = `payload-token=${await sign({ sid: "s1" })}`;
    assert.equal(await signedInAs(cookie), user.id);
    sessions = [];
    assert.equal(await signedInAs(cookie), undefined);
    sessions = [{ id: "s1" }];
    assert.equal(
      await signedInAs(`payload-token=${await sign({})}`),
      undefined,
    );
  });

  it("refuses a tampered token or one signed with another algorithm", async () => {
    sessions = [{ id: "s1" }];
    const signed = await sign({ sid: "s1" });
    assert.equal(
      await signedInAs(`payload-token=${signed.slice(0, -2)}xx`),
      undefined,
    );
    const otherAlg = await sign({ sid: "s1" }, "HS512");
    assert.equal(await signedInAs(`payload-token=${otherAlg}`), undefined);
  });

  it("is not used for a request from another site", async () => {
    sessions = [{ id: "s1" }];
    const cookie = `payload-token=${await sign({ sid: "s1" })}`;
    assert.equal(await signedInAs(cookie, "https://evil.example"), undefined);
  });
});

describe("signing in with an emailed link", () => {
  /** Asks for a link, which is rendered and sent after the answer. */
  const ask = async (email: string, { sends = true } = {}) => {
    const before = sendCalls;
    const response = await call(
      endpoint("/magic-link"),
      request("/api/users/magic-link", { form: { email } }),
    );
    if (!sends) await sleep(50);
    for (let i = 0; sends && sendCalls === before && i < 400; i++) {
      await sleep(5);
    }
    return response;
  };
  const spend = (token: string) =>
    call(
      endpoint("/magic-link/verify", endpoints, "post"),
      request("/api/users/magic-link/verify", { form: { token } }),
    );
  const linkIn = (html = "") =>
    /\/api\/users\/magic-link\/verify\?[^"]+/
      .exec(html)?.[0]
      .replaceAll("&amp;", "&") ?? "";
  const tokenIn = (html = "") => /token=([\w-]+)/.exec(html)?.[1] ?? "";
  const browserCookie = (response: Response) =>
    response.headers
      .getSetCookie()
      .find((c) => c.startsWith("sign-in-browser="))
      ?.split(";")[0] ?? "";
  /** Opens the emailed link, in a browser holding `cookie`. */
  const open = (link: string, cookie = "") =>
    call(
      endpoint("/magic-link/verify", endpoints, "get"),
      request(link, { cookie }),
    );
  const location = (response: Response) => response.headers.get("location");

  it("works once, for the user whose email asked, and stores only a hash", async () => {
    const asked = await ask(" Ana@Example.com ");
    const token = tokenIn(sent[0]);
    assert.equal(location(asked), "/admin/login?link=sent");
    assert.notEqual(token, "");
    assert.ok(
      sent[0]?.includes(`${SERVER_URL}/api/users/magic-link/verify?token=`),
    );
    assert.equal(typeof user.resetPasswordToken, "string");
    assert.notEqual(user.resetPasswordToken, token);

    assert.equal(
      location(await spend("otro-token")),
      "/admin/login?link=expired",
    );
    assert.equal(await signedInAs(sessionCookie(await spend(token))), user.id);
    assert.equal(location(await spend(token)), "/admin/login?link=expired");
  });

  it("is not spent from a page on another site", async () => {
    user.resetPasswordExpiration = null;
    await ask(String(user.email));
    const token = tokenIn(sent.at(-1));
    const req = request("/api/users/magic-link/verify", { form: { token } });
    req.headers.set("Origin", "https://evil.example");
    assert.equal(
      (await call(endpoint("/magic-link/verify", endpoints, "post"), req))
        .status,
      403,
    );
    assert.notEqual(
      await signedInAs(sessionCookie(await spend(token))),
      undefined,
    );
  });

  it("signs in straight away, once, in the browser that asked", async () => {
    user.resetPasswordExpiration = null;
    const cookie = browserCookie(await ask(String(user.email)));
    const link = linkIn(sent.at(-1));
    const opened = await open(link, cookie);
    assert.equal(await signedInAs(sessionCookie(opened)), user.id);
    assert.equal(
      location(await open(link, cookie)),
      "/admin/login?link=expired",
    );
  });

  it("leads anywhere else to the button, without spending the link", async () => {
    user.resetPasswordExpiration = null;
    const cookie = browserCookie(await ask(String(user.email)));
    const link = linkIn(sent.at(-1));
    const token = tokenIn(sent.at(-1));
    const button = `/admin/login?token=${token}`;
    assert.equal(location(await open(link)), button);
    assert.equal(location(await open(link, "sign-in-browser=other")), button);
    const withoutHash = link.replace(/&browser=[\w-]+/, "");
    assert.equal(location(await open(withoutHash, cookie)), button);
    assert.equal(await signedInAs(sessionCookie(await spend(token))), user.id);
  });

  it("answers an email with no user the same, and sends nothing", async () => {
    const before = sent.length;
    const response = await ask("otra@example.com", { sends: false });
    assert.equal(location(response), "/admin/login?link=sent");
    assert.notEqual(browserCookie(response), "");
    assert.equal(sent.length, before);
  });

  it("sends nothing more within five minutes of the last link", async () => {
    user.resetPasswordExpiration = null;
    await ask(String(user.email));
    const before = sent.length;
    await ask(String(user.email), { sends: false });
    assert.equal(sent.length, before);
  });

  it("refuses an expired token", async () => {
    user.resetPasswordExpiration = null;
    await ask(String(user.email));
    const token = tokenIn(sent.at(-1));
    user.resetPasswordExpiration = new Date(Date.now() - 1000).toISOString();
    assert.equal(location(await spend(token)), "/admin/login?link=expired");
  });

  it("answers the same when the email cannot be sent", async () => {
    user.resetPasswordExpiration = null;
    sendFails = true;
    try {
      assert.equal(
        location(await ask(String(user.email))),
        "/admin/login?link=sent",
      );
    } finally {
      sendFails = false;
    }
  });

  it("answers a post that is not a form instead of throwing", async () => {
    const req = {
      ...request("/api/users/magic-link"),
      formData: () => Promise.reject(new TypeError("not a form")),
    } as unknown as PayloadRequest;
    const response = await call(endpoint("/magic-link"), req);
    assert.equal(location(response), "/admin/login?link=sent");
  });
});
