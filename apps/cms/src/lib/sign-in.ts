import { createHash, randomBytes } from "node:crypto";
import type { AuthStrategy, Endpoint, PayloadRequest } from "payload";
import { decodeJwt, jwtVerify } from "jose";
import { getFieldsToSign, jwtSign } from "payload";
import { generatePayloadCookie, parseCookies } from "payload/shared";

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

/** Signs `user` in with Payload's session cookie and sends them to the admin. */
async function startSession(
  req: PayloadRequest,
  user: User,
  headers = new Headers(),
): Promise<Response> {
  const { config } = req.payload.collections.users;
  const { token } = await jwtSign({
    fieldsToSign: getFieldsToSign({
      collectionConfig: config,
      email: user.email,
      user: { ...user, collection: "users" },
    }),
    secret: req.payload.secret,
    tokenExpiration: config.auth.tokenExpiration,
  });
  headers.set("Location", "/admin");
  headers.append(
    "Set-Cookie",
    generatePayloadCookie({
      collectionAuthConfig: config.auth,
      cookiePrefix: req.payload.config.cookiePrefix,
      token,
    }),
  );
  return new Response(null, { status: 303, headers });
}

/**
 * Reads the session cookie that both ways of signing in set, which Payload's
 * own refresh renews and its logout expires. Payload's JWT strategy is off
 * along with passwords, so nothing else would read it.
 */
export const session: AuthStrategy = {
  name: "session",
  authenticate: async ({ headers, payload }) => {
    const token = parseCookies(headers).get(
      `${payload.config.cookiePrefix}-token`,
    );
    if (!token) return { user: null };
    try {
      const { payload: claims } = await jwtVerify(
        token,
        new TextEncoder().encode(payload.secret),
        { algorithms: ["HS256"] },
      );
      if (claims.collection !== "users" || typeof claims.id !== "number") {
        return { user: null };
      }
      const user = await payload.findByID({
        collection: "users",
        id: claims.id,
        depth: 0,
        disableErrors: true,
      });
      return {
        user: user && { ...user, collection: "users", _strategy: "session" },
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
 * A posted email gets a link to `/admin/login?token=…` when it belongs to a
 * user, and the same answer either way, so the form does not tell anyone
 * which emails have one. Another link can be asked for five minutes after the
 * last. The login page turns the token into a button that posts it to
 * `/api/users/magic-link/verify`, so a mail scanner that opens the link signs
 * nobody in. A token works once, for fifteen minutes, and only its hash is
 * stored, in the columns Payload keeps for password resets.
 */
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
      if (user && !sentRecently) {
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
        const link = `${req.payload.config.serverURL}/admin/login?token=${token}`;
        // Payload's console adapter logs only the recipient and subject.
        if (req.payload.email.name === "console") {
          req.payload.logger.info(
            `Enlace de acceso para ${user.email}: ${link}`,
          );
        }
        // Not awaited, and a failure only logged: waiting on the send, or
        // failing the request, would tell the sender this email has a user.
        req.payload
          .sendEmail({
            to: user.email,
            subject: "Tu enlace para entrar en el panel de IAESTE Spain",
            html: `<p>Abre este enlace para entrar en el panel de contenidos de IAESTE Spain:</p>
<p><a href="${link}">${link}</a></p>
<p>Funciona una vez, durante ${LINK_MINUTES} minutos. Si no lo has pedido tú, ignora este correo.</p>`,
          })
          .catch((error: unknown) => {
            req.payload.logger.error({
              err: error,
              msg: "No se pudo enviar un enlace de acceso",
            });
          });
      }
      return toLogin("sent");
    },
  },
  {
    path: "/magic-link/verify",
    method: "post",
    handler: async (req) => {
      const token = await formField(req, "token");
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
      await req.payload.update({
        collection: "users",
        id: user.id,
        data: { resetPasswordToken: null, resetPasswordExpiration: null },
        req,
      });
      return startSession(req, user);
    },
  },
];

export const signInEndpoints = (google: GoogleClient): Endpoint[] => [
  ...googleEndpoints(google),
  ...magicLinkEndpoints,
];
