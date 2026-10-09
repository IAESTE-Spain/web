import type { CSSProperties } from "react";
import Head from "next/head";
import Link from "next/link";

import { fontVariables } from "@iaeste/ui/lib/fonts";

/**
 * The page Next.js serves when a page fails outside the App Router's error
 * boundaries. With CMS content that is the first request for a page while
 * the CMS is down: the page is rendered as a static page, and a failed static
 * render cannot reach `[locale]/error.tsx`. Without this file the visitor
 * gets a bare "Internal Server Error". It is built once, outside the locale
 * layout, so it speaks every language and uses no stylesheet.
 */

const page: CSSProperties = {
  margin: 0,
  minHeight: "100dvh",
  display: "flex",
  alignItems: "center",
  background: "oklch(0.2 0.05 238)",
  color: "#fff",
  fontFamily: "var(--font-geist), system-ui, sans-serif",
};
const layout: CSSProperties = {
  display: "grid",
  gap: "3rem",
  gridTemplateColumns: "repeat(auto-fit, minmax(16rem, 1fr))",
  boxSizing: "border-box",
  width: "100%",
  maxWidth: "72rem",
  margin: "0 auto",
  padding: "6rem 1rem",
};
const heading: CSSProperties = {
  margin: 0,
  fontSize: "clamp(2rem, 5vw, 3rem)",
  fontWeight: 800,
  letterSpacing: "-0.03em",
  lineHeight: 1.05,
};
const lead: CSSProperties = {
  margin: "1.25rem 0 2rem",
  fontSize: "1.125rem",
  lineHeight: 1.5,
  color: "rgb(255 255 255 / 0.8)",
};
const link: CSSProperties = {
  display: "inline-block",
  padding: "0.75rem 1.5rem",
  borderRadius: "999px",
  background: "#6ab3ed",
  color: "#0b3d59",
  fontWeight: 700,
  textDecoration: "none",
};

export default function ServerErrorPage() {
  return (
    <div className={fontVariables} style={page}>
      <Head>
        <title>IAESTE España</title>
        <meta name="robots" content="noindex" />
        <style>{"body { margin: 0; }"}</style>
      </Head>
      <main style={layout}>
        <section lang="es">
          <h1 style={heading}>No hemos podido cargar esta página</h1>
          <p style={lead}>
            El contenido no está disponible ahora mismo. Vuelve a intentarlo en
            unos minutos.
          </p>
          <Link href="/es" style={link}>
            Ir al inicio
          </Link>
        </section>
        <section lang="en">
          <h2 style={heading}>We could not load this page</h2>
          <p style={lead}>
            The content is not available right now. Please try again in a few
            minutes.
          </p>
          <Link href="/en" style={link}>
            Go to the home page
          </Link>
        </section>
        <section lang="ca">
          <h2 style={heading}>No hem pogut carregar aquesta pàgina</h2>
          <p style={lead}>
            El contingut no està disponible ara mateix. Torna-ho a provar d'aquí
            a uns minuts.
          </p>
          <Link href="/ca" style={link}>
            Vés a l'inici
          </Link>
        </section>
      </main>
    </div>
  );
}
