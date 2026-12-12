import type { Locator, Page } from "playwright-core";

import type { Guia } from "./index";
import {
  abrirPanel,
  boton,
  campoPorEtiqueta,
  captura,
  capturaMenu,
  ir,
} from "../marcar";
import { ASUNTO_ENVIO } from "../preparar";

const id = "14-enviar-correo";

/** One of the editor's cards, found by its heading. */
function tarjeta(page: Page, titulo: string): Locator {
  return page
    .getByRole("heading", { name: titulo, exact: true })
    .locator(
      "xpath=ancestor::*[self::section or contains(@class, 'card') or contains(@class, 'panel')][1]",
    );
}

export const enviarCorreo: Guia = {
  id,
  async capturar(browser) {
    const page = await abrirPanel(browser, "admin");
    await capturaMenu(page, id, "Envíos");

    await ir(page, "/admin/broadcasts");
    const crear = page
      .getByRole("link", { name: /Crear/ })
      .or(boton(page, "Crear nuevo"))
      .first();
    await captura(page, id, "02-lista", {
      marcas: [crear],
      recorte: page.locator("h1").first().locator("xpath=../.."),
      margen: 32,
    });

    await crear.click();
    await page.waitForURL("**/broadcasts/new");
    await page.locator("#field-broadcast-subject").fill(ASUNTO_ENVIO);
    await page
      .locator("#field-broadcast-body")
      .fill(
        "Hola, {{name}}:\n\nYa puedes pedir tus prácticas de verano de 2027. La convocatoria está abierta hasta el **15 de diciembre**.\n\nSi estudias en {{university}}, tu comité local te ayuda a preparar la solicitud.",
      );
    // The email preview is an iframe that redraws a moment after typing stops.
    await tarjeta(page, "Vista previa")
      .locator("iframe")
      .contentFrame()
      .getByText(/Hola/)
      .first()
      .waitFor();
    await captura(page, id, "03-mensaje", {
      marcas: [tarjeta(page, "Mensaje"), tarjeta(page, "Vista previa")],
    });

    const interes = campoPorEtiqueta(page, "Interés");
    await interes.locator(".rs__control").click();
    // The recipient count comes back from a server action after the filter changes.
    const recuento = page.waitForResponse(
      (r) => r.request().headers()["next-action"] !== undefined,
    );
    await page.locator(".rs__option").first().click();
    await recuento;
    const destinatarios = tarjeta(page, "Destinatarios");
    await destinatarios.getByText("actualizando").waitFor({ state: "hidden" });
    await captura(page, id, "04-destinatarios", {
      marcas: [destinatarios.getByText("Llegará a").first(), interes],
      recorte: destinatarios,
    });

    await captura(page, id, "05-guardar", {
      marcas: [boton(page, "Guardar borrador")],
      recorte: [page.locator("h1").first(), boton(page, "Guardar borrador")],
    });
    await boton(page, "Guardar borrador").click();
    await page.waitForURL(/broadcasts\/(?!new)[^/]+$/);

    const vista = tarjeta(page, "Vista previa");
    await vista.getByRole("button", { name: "Catalán" }).click();
    await vista
      .locator("iframe")
      .contentFrame()
      .getByText("Donar-me de baixa")
      .waitFor();
    await captura(page, id, "06-vista-previa", {
      marcas: [
        vista.getByRole("button", { name: "Catalán" }).locator("xpath=.."),
      ],
      recorte: vista,
    });

    await vista.getByRole("button", { name: "Español" }).click();
    const probar = tarjeta(page, "Probar y enviar");
    await boton(page, "Enviarme una prueba").click();
    await page.getByText(/Prueba enviada a/).waitFor();
    await captura(page, id, "07-prueba", {
      marcas: [boton(page, "Enviarme una prueba")],
      recorte: probar,
    });

    await boton(page, "Enviar…").click();
    const confirmar = page.getByRole("button", {
      name: /Enviar a \d+ personas/,
    });
    await confirmar.waitFor();
    await captura(page, id, "08-enviar", {
      marcas: [confirmar],
      recorte: [page.getByText("¿Enviar ahora?"), confirmar],
      margen: 40,
    });
    await confirmar.click();

    // The report replaces the editor once the send has finished.
    await page.getByText("Registro de envío").waitFor({ timeout: 30_000 });
    await page.getByText(/Terminó el \d/).waitFor({ timeout: 30_000 });
    await captura(page, id, "09-resumen", {
      marcas: [page.locator(".iaeste-stats")],
      recorte: [
        page.locator("h1").first(),
        page
          .getByRole("heading", { name: "Registro de envío" })
          .locator("xpath=.."),
      ],
    });
    await page.context().close();
  },
};
