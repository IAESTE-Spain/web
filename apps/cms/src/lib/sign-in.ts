import { createHash, randomBytes } from "node:crypto";
import type { AuthStrategy, Endpoint, PayloadRequest } from "payload";
import { decodeJwt, jwtVerify } from "jose";
import { getFieldsToSign, jwtSign } from "payload";
import {
  addSessionToUser,
  generatePayloadCookie,
  parseCookies,
} from "payload/shared";

import { renderSignInLink } from "@iaeste/email";
import { env } from "@iaeste/env/cms";

import type { User } from "../payload-types";

/**
 * Signing in to the admin, with no passwords: a Google account, or a link
 * sent to the user's email. Both end in Payload's usual session cookie, and
 * both only let in an email that already has a user here.
 */

export interface GoogleClient {
  clientId?: string;
  clientSecret?: string;
}

const STATE_COOKIE = "google-state";
const BROWSER_COOKIE = "sign-in-browser";

/** How long an emailed link works, and how soon another can be sent. */
export const LINK_MINUTES = 15;
const LINK_RESEND_SECONDS = 5 * 60;

const callbackUrl = (req: PayloadRequest) =>
  `${req.payload.config.serverURL}/api/users/google/callback`;

const refuse = (message: string, status = 403) =>
  new Response(message, { status });

/** 303 so a redirect after a form post is followed with a GET. */
const toLogin = (link: string) =>
  new Response(null, {
    status: 303,
    headers: { Location: `/admin/login?link=${link}` },
  });

const sha256 = (value: string) =>
  createHash("sha256").update(value).digest("hex");

async function formField(req: PayloadRequest, name: string): Promise<string> {
  const form = await req.formData?.().catch(() => undefined);
  const value = form?.get(name);
  return typeof value === "string" ? value : "";
}

/**
 * Signs `user` in with Payload's session cookie and sends them to the admin.
 * The token names a session saved on the user, which logout removes. Saving
 * it writes back the whole of `user`, so pass the user as it should be stored.
 */
async function startSession(
  req: PayloadRequest,
  user: User,
  headers = new Headers(),
): Promise<Response> {
  const { config } = req.payload.collections.users;
  const { sid } = await addSessionToUser({
    collectionConfig: config,
    payload: req.payload,
    req,
    user,
  });
  const { token } = await jwtSign({
    fieldsToSign: getFieldsToSign({
      collectionConfig: config,
      email: user.email,
      sid,
      user: { ...user, collection: "users" },
    }),
    secret: req.payload.secret,
    tokenExpiration: config.auth.tokenExpiration,
  });
  headers.append(
    "Set-Cookie",
    generatePayloadCookie({
      collectionAuthConfig: config.auth,
      cookiePrefix: req.payload.config.cookiePrefix,
      token,
    }),
  );
  // A page rather than a redirect: after Google, a redirect chain makes the
  // browser mark /admin as cross-site, and the session cookie is not read then.
  headers.set("Content-Type", "text/html; charset=utf-8");
  return new Response('<meta http-equiv="refresh" content="0;url=/admin">', {
    headers,
  });
}

/**
 * Payload's rule for when a request may use the session cookie: its Origin is
 * on the `csrf` list or, when the browser sends none, the browser marks the
 * request as coming from this site.
 */
function fromAllowedSite(headers: Headers, csrf: string[]): boolean {
  if (csrf.length === 0) return true;
  const origin = headers.get("Origin");
  if (origin) return csrf.includes(origin);
  const site = headers.get("Sec-Fetch-Site") ?? "";
  return ["same-origin", "same-site", "none"].includes(site);
}

/**
 * Reads the session cookie that both ways of signing in set, as Payload's own
 * JWT strategy would: that strategy is off along with passwords. The session
 * the token names must still be on the user, so logout ends it.
 */
export const session: AuthStrategy = {
  name: "session",
  authenticate: async ({ headers, payload }) => {
    const token = parseCookies(headers).get(
      `${payload.config.cookiePrefix}-token`,
    );
    if (!token || !fromAllowedSite(headers, payload.config.csrf)) {
      return { user: null };
    }
    try {
      const { payload: claims } = await jwtVerify(
        token,
        new TextEncoder().encode(payload.secret),
        { algorithms: ["HS256"] },
      );
      const { collection, id, sid } = claims;
      if (
        collection !== "users" ||
        typeof id !== "number" ||
        typeof sid !== "string"
      ) {
        return { user: null };
      }
      const user = await payload.findByID({
        collection: "users",
        id,
        depth: 0,
        disableErrors: true,
      });
      if (!user?.sessions?.some((s) => s.id === sid)) return { user: null };
      return {
        user: { ...user, collection: "users", _strategy: "session", _sid: sid },
      };
    } catch {
      return { user: null };
    }
  },
};

/**
 * `/api/users/google` sends the browser to Google, and Google sends it back
 * to `/api/users/google/callback`, which signs in the user whose email the
 * Google account has.
 */
function googleEndpoints({ clientId, clientSecret }: GoogleClient): Endpoint[] {
  return [
    {
      path: "/google",
      method: "get",
      handler: (req) => {
        if (!clientId || !clientSecret) {
          return refuse("El acceso con Google no está configurado.", 500);
        }
        const state = randomBytes(32).toString("base64url");
        const url = new URL("https://accounts.google.com/o/oauth2/v2/auth");
        url.search = new URLSearchParams({
          client_id: clientId,
          redirect_uri: callbackUrl(req),
          response_type: "code",
          scope: "openid email",
          state,
          prompt: "select_account",
        }).toString();
        const secure = callbackUrl(req).startsWith("https:") ? "; Secure" : "";
        return new Response(null, {
          status: 302,
          headers: {
            Location: url.toString(),
            "Set-Cookie": `${STATE_COOKIE}=${state}; Path=/api/users/google; Max-Age=600; HttpOnly; SameSite=Lax${secure}`,
          },
        });
      },
    },
    {
      path: "/google/callback",
      method: "get",
      handler: async (req) => {
        const params = new URL(req.url ?? "", "http://localhost").searchParams;
        const state = parseCookies(req.headers).get(STATE_COOKIE);
        if (!state || params.get("state") !== state) {
          return refuse(
            "El acceso ha caducado. Vuelve a empezar desde /admin.",
            400,
          );
        }
        const code = params.get("code");
        if (!code) return refuse("Google no ha iniciado la sesión.", 400);

        const tokens = await fetch("https://oauth2.googleapis.com/token", {
          method: "POST",
          body: new URLSearchParams({
            code,
            client_id: clientId ?? "",
            client_secret: clientSecret ?? "",
            redirect_uri: callbackUrl(req),
            grant_type: "authorization_code",
          }),
          signal: AbortSignal.timeout(10_000),
        });
        if (!tokens.ok) return refuse("Google ha rechazado el acceso.", 502);
        const { id_token } = (await tokens.json()) as { id_token?: string };
        if (!id_token) return refuse("Google ha rechazado el acceso.", 502);

        // The token came straight from Google over TLS in exchange for the
        // client secret, so its signature needs no checking (OpenID Connect
        // Core 3.1.3.7); who it was issued by and for still do.
        const claims = decodeJwt(id_token);
        const issuedByGoogle =
          claims.iss === "https://accounts.google.com" ||
          claims.iss === "accounts.google.com";
        if (
          !issuedByGoogle ||
          claims.aud !== clientId ||
          claims.email_verified !== true ||
          typeof claims.email !== "string"
        ) {
          return refuse("Google ha rechazado el acceso.");
        }

        const user = await req.payload.db.findOne<User>({
          collection: "users",
          where: { email: { equals: claims.email.toLowerCase() } },
          req,
        });
        if (!user) {
          return refuse(
            `${claims.email} no tiene cuenta en este panel. Pídesela a un administrador.`,
          );
        }
        return startSession(
          req,
          user,
          new Headers({
            "Set-Cookie": `${STATE_COOKIE}=; Path=/api/users/google; Max-Age=0`,
          }),
        );
      },
    },
  ];
}

/**
 * A posted email gets a link to `/api/users/magic-link/verify?token=…` when it
 * belongs to a user, and the same answer either way, so the form does not tell
 * anyone which emails have one. Another link can be asked for five minutes
 * after the last. A token works once, for fifteen minutes, and only its hash
 * is stored, in the columns Payload keeps for password resets.
 *
 * Asking also leaves a random value in a cookie on the asking browser, and
 * the link carries its hash. Opened in that browser, the link signs in
 * straight away. Anywhere else, such as another device or a mail scanner that
 * opens every link, it leads to the login page's «Entrar» button, which posts
 * the token, so following the link never spends it.
 */
async function sendLink(
  req: PayloadRequest,
  user: User,
  browser: string,
): Promise<void> {
  const token = randomBytes(32).toString("base64url");
  await req.payload.update({
    collection: "users",
    id: user.id,
    data: {
      resetPasswordToken: sha256(token),
      resetPasswordExpiration: new Date(
        Date.now() + LINK_MINUTES * 60_000,
      ).toISOString(),
    },
    req,
  });
  const link = `${req.payload.config.serverURL}/api/users/magic-link/verify?token=${token}&browser=${sha256(browser)}`;
  // Payload's console adapter logs only the recipient and subject.
  if (req.payload.email.name === "console") {
    req.payload.logger.info(`Enlace de acceso para ${user.email}: ${link}`);
  }
  const email = await renderSignInLink({
    signInUrl: link,
    expiresInMinutes: LINK_MINUTES,
    siteUrl: env.WEB_PUBLIC_URL,
  });
  await req.payload.sendEmail({ to: user.email, ...email });
}

/** Signs in the user whose unexpired link `token` is, and spends it. */
async function spend(req: PayloadRequest, token: string): Promise<Response> {
  const user = token
    ? await req.payload.db.findOne<User>({
        collection: "users",
        where: {
          resetPasswordToken: { equals: sha256(token) },
          resetPasswordExpiration: {
            greater_than: new Date().toISOString(),
          },
        },
        req,
      })
    : null;
  if (!user) return toLogin("expired");
  return startSession(
    req,
    { ...user, resetPasswordToken: null, resetPasswordExpiration: null },
    new Headers({
      "Set-Cookie": `${BROWSER_COOKIE}=; Path=/api/users/magic-link; Max-Age=0`,
    }),
  );
}

const magicLinkEndpoints: Endpoint[] = [
  {
    path: "/magic-link",
    method: "post",
    handler: async (req) => {
      const email = (await formField(req, "email")).trim().toLowerCase();
      const user = email
        ? await req.payload.db.findOne<User>({
            collection: "users",
            where: { email: { equals: email } },
            req,
          })
        : null;
      const sentRecently = user?.resetPasswordExpiration
        ? Date.parse(user.resetPasswordExpiration) - LINK_MINUTES * 60_000 >
          Date.now() - LINK_RESEND_SECONDS * 1000
        : false;
      // Set for every email, so the answer does not say which have a user.
      const browser = randomBytes(32).toString("base64url");
      // Not awaited, and a failure only logged: the time the answer takes, or
      // a failed request, would tell the sender this email has a user.
      if (user && !sentRecently) {
        sendLink(req, user, browser).catch((error: unknown) => {
          req.payload.logger.error({
            err: error,
            msg: "No se pudo enviar un enlace de acceso",
          });
        });
      }
      const response = toLogin("sent");
      const secure = req.payload.config.serverURL.startsWith("https:")
        ? "; Secure"
        : "";
      response.headers.append(
        "Set-Cookie",
        `${BROWSER_COOKIE}=${browser}; Path=/api/users/magic-link; Max-Age=${LINK_MINUTES * 60}; HttpOnly; SameSite=Lax${secure}`,
      );
      return response;
    },
  },
  {
    path: "/magic-link/verify",
    method: "get",
    handler: (req) => {
      const params = new URL(req.url ?? "", "http://localhost").searchParams;
      const token = params.get("token") ?? "";
      const browser = parseCookies(req.headers).get(BROWSER_COOKIE);
      if (browser && params.get("browser") === sha256(browser)) {
        return spend(req, token);
      }
      return new Response(null, {
        status: 303,
        headers: {
          Location: `/admin/login?token=${encodeURIComponent(token)}`,
        },
      });
    },
  },
  {
    path: "/magic-link/verify",
    method: "post",
    handler: async (req) => {
      // A page elsewhere could post its own account's token and sign the
      // visitor in as that account.
      const origin = req.headers.get("Origin");
      if (origin && origin !== req.payload.config.serverURL) {
        return refuse("El enlace se abre desde el panel.");
      }
      return spend(req, await formField(req, "token"));
    },
  },
];

export const signInEndpoints = (google: GoogleClient): Endpoint[] => [
  ...googleEndpoints(google),
  ...magicLinkEndpoints,
];
