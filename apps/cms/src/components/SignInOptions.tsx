import { Button } from "@payloadcms/ui";

import { LINK_MINUTES } from "../lib/sign-in";

const notices: Record<string, string> = {
  sent: `Si ese correo tiene cuenta en este panel, te llega un enlace para entrar. Caduca en ${LINK_MINUTES} minutos.`,
  expired: "El enlace ha caducado o ya se ha usado. Pide otro.",
};

interface Props {
  searchParams?: Record<string, string | string[] | undefined>;
}

/**
 * The login page's two ways in, where Payload's password form would be.
 * Opened from an emailed link, it shows only the button that spends the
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
      <p className="sign-in-options__or">o</p>
      <Button
        el="anchor"
        url="/api/users/google"
        size="large"
        buttonStyle="secondary"
      >
        Entrar con Google
      </Button>
    </div>
  );
}
