import { createHash, randomBytes } from "node:crypto";
import { mkdir } from "node:fs/promises";
import path from "node:path";
import type { Browser, Locator, Page } from "playwright-core";
import postgres from "postgres";

import { env } from "@iaeste/env/cms";

export const CMS = env.CMS_PUBLIC_URL;
export const WEB = env.WEB_PUBLIC_URL;
export const API = env.API_INTERNAL_URL;

const CAPTURAS = path.resolve(import.meta.dirname, "../capturas");

export type Cuenta = "admin" | "lleida";

/** The accounts the seed creates. */
export function correoDe(cuenta: Cuenta): string {
  const email = env.CMS_SEED_ADMIN_EMAIL;
  if (!email) throw new Error("Falta CMS_SEED_ADMIN_EMAIL en .env");
  return cuenta === "admin" ? email : "lleida@example.com";
}

/**
 * A sign-in token for `cuenta`, written into the CMS database the way the
 * login page's «Enviarme un enlace» does, because locally the email only
 * reaches the CMS log. Post it to `/api/users/magic-link/verify`, or open
 * `/admin/login?token=…`, within 15 minutes. Only ever run after
 * `comprobarEntorno` has checked the database is a `*_guias` copy.
 */
export async function tokenDeAcceso(cuenta: Cuenta): Promise<string> {
  const email = correoDe(cuenta);
  const token = randomBytes(32).toString("base64url");
  const hash = createHash("sha256").update(token).digest("hex");
  const sql = postgres(env.CMS_DATABASE_URL, { max: 1 });
  try {
    const filas = await sql`
      update users
      set reset_password_token = ${hash},
        reset_password_expiration = now() + interval '15 minutes'
      where email = ${email}
      returning id`;
    if (!filas.length) throw new Error(`El CMS no tiene la cuenta ${email}`);
  } finally {
    await sql.end();
  }
  return token;
}

/** A fresh, logged-in page for one account, sized for 16:9 slides. */
export async function abrirPanel(
  browser: Browser,
  cuenta: Cuenta,
): Promise<Page> {
  const page = await nuevaPagina(browser);
  await entrar(page, cuenta);
  return page;
}

/** A logged-out page with the screenshot settings. */
export async function nuevaPagina(browser: Browser): Promise<Page> {
  const context = await browser.newContext({
    viewport: VIEWPORT,
    deviceScaleFactor: 1.5,
    colorScheme: "light",
    locale: "es-ES",
    timezoneId: "Europe/Madrid",
  });
  // `next dev` draws its own badge in the corner; it is not part of the panel.
  await context.addInitScript(() => {
    document.addEventListener("DOMContentLoaded", () => {
      const estilo = document.createElement("style");
      estilo.textContent = "nextjs-portal { display: none !important; }";
      document.head.append(estilo);
    });
  });
  return context.newPage();
}

export const VIEWPORT = { width: 1280, height: 800 };

export async function entrar(page: Page, cuenta: Cuenta): Promise<void> {
  await page.goto(`${CMS}/admin/login?token=${await tokenDeAcceso(cuenta)}`);
  await page.getByRole("button", { name: "Entrar", exact: true }).click();
  await page.waitForURL((url) => !url.pathname.endsWith("/login"));
  // The URL changes before the panel loads; a script run straight away dies
  // with the page it started on.
  await page.locator(".template-default").waitFor();
}

/** Opens the side menu if it is closed. Payload remembers it per account. */
export async function abrirMenu(page: Page): Promise<void> {
  const abierto = await page.locator(".template-default--nav-open").count();
  if (!abierto) await page.getByRole("button", { name: "Abrir Menú" }).click();
  await page.locator(".template-default--nav-open").waitFor();
}

export function menu(page: Page, nombre: string): Locator {
  return page.locator("nav").getByRole("link", { name: nombre, exact: true });
}

/** Waits for the client-rendered form so a screenshot never shows a skeleton. */
export async function ir(page: Page, ruta: string): Promise<void> {
  await page.goto(`${CMS}${ruta}`);
  await page.waitForLoadState("networkidle").catch(() => undefined);
  await page
    .locator(".shimmer-effect")
    .first()
    .waitFor({ state: "detached" })
    .catch(() => undefined);
}

interface CapturaOpciones {
  /** Elements to outline. With two or more, each gets a numbered badge. */
  marcas?: Locator[];
  /** Crop to these elements (plus a margin) instead of the whole viewport. */
  recorte?: Locator | Locator[];
  margen?: number;
  /** Keep Payload's toasts in the shot. Off by default: they cover the form. */
  avisos?: boolean;
}

const OVERLAY = "data-guia-marca";

/**
 * Saves `capturas/<guia>/<nombre>.png`. Markers are page elements injected
 * just for the shot, so they scale with the page and never drift. Boxes are
 * in page coordinates, so a crop can reach below the visible screen.
 */
export async function captura(
  page: Page,
  guia: string,
  nombre: string,
  { marcas = [], recorte, margen = 24, avisos = false }: CapturaOpciones = {},
): Promise<void> {
  await page.waitForLoadState("networkidle").catch(() => undefined);
  await page
    .getByText("Cargando", { exact: false })
    .first()
    .waitFor({ state: "hidden", timeout: 10_000 })
    .catch(() => undefined);
  // Drawers and menus slide in; measuring mid-animation puts markers off target.
  await page.waitForTimeout(400);
  if (!avisos) {
    await page.addStyleTag({
      content: `.payload-toast-container { visibility: hidden !important; }`,
    });
  }
  const enPagina = async (locator: Locator, que: string) => {
    const caja = await locator.boundingBox();
    if (!caja) throw new Error(`${guia}/${nombre}: ${que} no es visible`);
    const scroll = await page.evaluate(() => ({
      x: window.scrollX,
      y: window.scrollY,
    }));
    return { ...caja, x: caja.x + scroll.x, y: caja.y + scroll.y };
  };
  const cajas = [];
  for (const marca of marcas) cajas.push(await enPagina(marca, "una marca"));
  await page.evaluate(
    ({ cajas, atributo, numerar }) => {
      cajas.forEach((caja, i) => {
        const marco = document.createElement("div");
        marco.setAttribute(atributo, "");
        Object.assign(marco.style, {
          position: "absolute",
          left: `${caja.x - 6}px`,
          top: `${caja.y - 6}px`,
          width: `${caja.width + 12}px`,
          height: `${caja.height + 12}px`,
          border: "3px solid #1A84D7",
          borderRadius: "8px",
          boxShadow: "0 0 0 4px rgba(26, 132, 215, 0.2)",
          zIndex: "2147483647",
          pointerEvents: "none",
        });
        if (numerar) {
          const numero = document.createElement("span");
          numero.textContent = String(i + 1);
          Object.assign(numero.style, {
            position: "absolute",
            top: "-16px",
            left: "-16px",
            width: "28px",
            height: "28px",
            borderRadius: "50%",
            background: "#1A84D7",
            color: "#fff",
            font: "700 15px/28px system-ui, sans-serif",
            textAlign: "center",
          });
          marco.append(numero);
        }
        document.body.append(marco);
      });
    },
    { cajas, atributo: OVERLAY, numerar: cajas.length > 1 },
  );

  let clip;
  if (recorte) {
    const zonas = Array.isArray(recorte) ? recorte : [recorte];
    const cajasRecorte = [];
    for (const zona of zonas)
      cajasRecorte.push(await enPagina(zona, "el recorte"));
    const ancho = await page.evaluate(
      () => document.documentElement.scrollWidth,
    );
    const x = Math.max(0, Math.min(...cajasRecorte.map((c) => c.x)) - margen);
    const y = Math.max(0, Math.min(...cajasRecorte.map((c) => c.y)) - margen);
    const derecha = Math.min(
      ancho,
      Math.max(...cajasRecorte.map((c) => c.x + c.width)) + margen,
    );
    const abajo = Math.max(...cajasRecorte.map((c) => c.y + c.height)) + margen;
    clip = { x, y, width: derecha - x, height: abajo - y };
  }

  const archivo = path.join(CAPTURAS, guia, `${nombre}.png`);
  await mkdir(path.dirname(archivo), { recursive: true });
  await page.screenshot({
    path: archivo,
    clip,
    fullPage: Boolean(clip),
    animations: "disabled",
  });
  await page.evaluate((atributo) => {
    document.querySelectorAll(`[${atributo}]`).forEach((el) => {
      el.remove();
    });
    document.querySelectorAll("style").forEach((el) => {
      if (el.textContent.includes(".payload-toast-container { visibility"))
        el.remove();
    });
  }, OVERLAY);
  console.log(`  ${guia}/${nombre}.png`);
}

/** The «Crear» pill next to a list's title. */
export function botonCrear(page: Page): Locator {
  return page.locator(".list-create-new-doc__create-new-button").first();
}

/** A form field with its label, by field path (`hero.title` → `#field-hero__title`). */
export function campo(page: Page, ruta: string): Locator {
  const id = `field-${ruta.replaceAll(".", "__")}`;
  // The innermost match: rows and groups that contain the field come first in the DOM.
  return page
    .locator(`.field-type#${id}, .field-type:has(#${id}, label[for="${id}"])`)
    .last();
}

export function boton(page: Page, texto: string): Locator {
  return page
    .locator("button:visible, a.btn:visible")
    .filter({ hasText: new RegExp(`^\\s*${texto}\\s*$`) })
    .first();
}

/** Opens a select field and returns its option list, fully in view. */
export async function abrirSelect(page: Page, ruta: string): Promise<Locator> {
  // Room under the last fields, so an open list never runs off the screen.
  await page.evaluate(() => {
    document.body.style.paddingBottom = "480px";
  });
  await campo(page, ruta).evaluate((el) => {
    el.scrollIntoView({ block: "center" });
  });
  await campo(page, ruta).locator(".rs__control").click();
  const lista = page.locator(".rs__menu");
  await lista.waitFor();
  return lista;
}

/** Payload's toast once a save has finished (not the «Enviando…» one). */
export async function esperarAviso(page: Page): Promise<Locator> {
  const aviso = page
    .locator(".payload-toast-container li")
    .filter({ hasNotText: /Enviando/ })
    .first();
  await aviso.waitFor();
  return aviso;
}

/**
 * Deletes what an earlier run created, so every run starts from the seed.
 * `trash=true` also matches documents already in the trash.
 */
export async function borrarSiExiste(
  page: Page,
  coleccion: string,
  campoFiltro: string,
  valor: string,
): Promise<void> {
  const filtro = `where[${campoFiltro}][equals]=${encodeURIComponent(valor)}`;
  // From inside the admin page: Payload only accepts the session cookie from its own origin.
  const estado = await page.evaluate(
    async (url) =>
      (await fetch(url, { method: "DELETE", credentials: "include" })).status,
    `${CMS}/api/${coleccion}?${filtro}&trash=true`,
  );
  if (estado >= 400)
    throw new Error(`No se pudo limpiar ${coleccion}: ${estado}`);
}

/** Crops the open side menu at its full height, even when taller than the screen. */
export async function capturaBarraLateral(
  page: Page,
  guia: string,
  nombre: string,
  marcas: Locator[],
): Promise<void> {
  const nav = page.locator("aside.nav");
  const alto = await nav.evaluate((el) => {
    const interior = el.querySelector<HTMLElement>(".nav__scroll") ?? el;
    return interior.scrollHeight + 32;
  });
  if (alto > VIEWPORT.height) {
    await page.setViewportSize({ width: VIEWPORT.width, height: alto });
  }
  try {
    await captura(page, guia, nombre, {
      marcas,
      recorte: nav,
      margen: 0,
    });
  } finally {
    if (alto > VIEWPORT.height) await page.setViewportSize(VIEWPORT);
  }
}

/** First step of most guides: the side menu, cropped, with one entry marked. */
export async function capturaMenu(
  page: Page,
  guia: string,
  entrada: string,
): Promise<void> {
  await ir(page, "/admin");
  await abrirMenu(page);
  await capturaBarraLateral(page, guia, "01-menu", [menu(page, entrada)]);
}

/** The «Publicar cambios» bar at the top of a document with drafts. */
export function barra(page: Page): Locator {
  return page.locator(".doc-controls");
}

/** Deletes untitled drafts that opening a «Crear» form leaves behind. */
export async function borrarBorradoresVacios(
  page: Page,
  coleccion: string,
): Promise<void> {
  const estado = await page.evaluate(
    async (url) =>
      (await fetch(url, { method: "DELETE", credentials: "include" })).status,
    `${CMS}/api/${coleccion}?where[title][exists]=false&trash=true`,
  );
  if (estado >= 400)
    throw new Error(`No se pudo limpiar ${coleccion}: ${estado}`);
}

/** Types into a text, textarea or rich-text field. */
export async function escribir(
  page: Page,
  ruta: string,
  texto: string,
): Promise<void> {
  const contenedor = campo(page, ruta);
  const editable = contenedor.locator("[contenteditable=true]");
  if (await editable.count()) {
    await editable.first().click();
    await page.keyboard.type(texto);
  } else {
    await contenedor.locator("input, textarea").first().fill(texto);
  }
}

export async function pestana(page: Page, nombre: string): Promise<Locator> {
  const boton = page
    .locator(".tabs-field__tab-button")
    .filter({ hasText: nombre })
    .first();
  await boton.click();
  return boton;
}

/** Opens the preview button's tab and waits for the page to render. */
export async function abrirVistaPrevia(page: Page): Promise<Page> {
  const [vista] = await Promise.all([
    page.waitForEvent("popup"),
    page.locator("#preview-button").click(),
  ]);
  await vista.waitForLoadState("networkidle").catch(() => undefined);
  return vista;
}

/** A committee's site on the local web, e.g. `lleida.site.localhost:3340`. */
export function webComite(slug: string, ruta = "/es"): string {
  const url = new URL(WEB);
  url.hostname = `${slug}.${url.hostname}`;
  url.pathname = ruta;
  return url.toString();
}

/** A field found by its visible label, for fields inside blocks and arrays. */
export function campoPorEtiqueta(
  dentro: Page | Locator,
  etiqueta: string | RegExp,
): Locator {
  // `has` takes a locator relative to each match, so it starts from the page.
  const page =
    "page" in dentro && typeof dentro.page === "function"
      ? dentro.page()
      : (dentro as Page);
  return dentro
    .locator(".field-type")
    .filter({ has: page.locator("label").filter({ hasText: etiqueta }) })
    .last();
}

/** Fills a field whether it is a text input or a select. */
export async function rellenar(
  page: Page,
  ruta: string,
  valor: string,
): Promise<void> {
  const contenedor = campo(page, ruta);
  if (await contenedor.locator(".rs__control").count()) {
    await abrirSelect(page, ruta);
    await page.keyboard.type(valor);
    await page.keyboard.press("Enter");
  } else {
    await escribir(page, ruta, valor);
  }
}

/**
 * Waits for the autosave request that follows the last change (Payload sends
 * it about 2 s later). Call it right after the change.
 */
export async function esperarAutoguardado(page: Page): Promise<void> {
  await page
    .waitForResponse((r) => r.url().includes("autosave=true") && r.ok(), {
      timeout: 10_000,
    })
    .catch(() => undefined);
  await page.waitForLoadState("networkidle").catch(() => undefined);
}

/**
 * The buttons at the right of the document bar, from «Previsualizar» (or
 * «Guardar») to «⋯». A crop to them stays readable on a slide.
 */
export function botonesBarra(page: Page): Locator[] {
  return [
    page.locator("#live-preview-toggler, #action-save").first(),
    page.locator(".doc-controls .popup-button").last(),
  ];
}
