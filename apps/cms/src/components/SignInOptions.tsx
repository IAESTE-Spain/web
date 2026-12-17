import Link from "next/link";
import { Button } from "@payloadcms/ui";

import { env } from "@iaeste/env/cms";

import { LINK_MINUTES } from "../lib/sign-in";

const notices: Record<string, string> = {
  expired: "El enlace ha caducado o ya se ha usado. Pide otro.",
};

const googleLogo = (
  <svg viewBox="0 0 48 48" width="18" height="18" aria-hidden="true">
    <path
      fill="#EA4335"
      d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"
    />
    <path
      fill="#4285F4"
      d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"
    />
    <path
      fill="#FBBC05"
      d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"
    />
    <path
      fill="#34A853"
      d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"
    />
  </svg>
);

interface Props {
  searchParams?: Record<string, string | string[] | undefined>;
}

/**
 * The login page's two ways in, where Payload's password form would be.
 * After asking for a link, it shows only what to do next. Opened from an
 * emailed link in another browser, it shows only the button that spends the
 * link's token.
 */
export function SignInOptions({ searchParams = {} }: Props) {
  const { token, link } = searchParams;

  if (typeof token === "string") {
    return (
      <form
        method="post"
        action="/api/users/magic-link/verify"
        className="sign-in-options"
      >
        <input type="hidden" name="token" value={token} />
        <Button type="submit" size="large">
          Entrar
        </Button>
      </form>
    );
  }

  if (link === "sent") {
    return (
      <div className="sign-in-options sign-in-options--sent">
        <h2>Revisa tu correo</h2>
        <p>
          Si ese correo tiene cuenta en este panel, te hemos enviado un enlace
          para entrar. Ábrelo en este navegador. Caduca en {LINK_MINUTES}{" "}
          minutos.
        </p>
        <p className="sign-in-options__hint">
          ¿No te llega? Mira en la carpeta de spam o{" "}
          <Link href="/admin/login">prueba con otro correo</Link>.
        </p>
      </div>
    );
  }

  const notice = typeof link === "string" ? notices[link] : undefined;
  return (
    <div className="sign-in-options">
      {notice && <p>{notice}</p>}
      <form method="post" action="/api/users/magic-link">
        <div className="field-type email">
          <label className="field-label" htmlFor="field-email">
            Correo electrónico
          </label>
          <div className="field-type__wrap">
            <input
              id="field-email"
              type="email"
              name="email"
              required
              autoComplete="email"
            />
          </div>
        </div>
        <Button type="submit" size="large">
          Enviarme un enlace
        </Button>
      </form>
      {env.CMS_GOOGLE_CLIENT_ID && env.CMS_GOOGLE_CLIENT_SECRET && (
        <>
          <p className="sign-in-options__or">o</p>
          <Button
            el="anchor"
            url="/api/users/google"
            size="large"
            buttonStyle="secondary"
            icon={googleLogo}
            iconPosition="left"
          >
            Entrar con Google
          </Button>
        </>
      )}
    </div>
  );
}
