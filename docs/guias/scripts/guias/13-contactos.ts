import type { Guia } from "./index";
import { abrirPanel, boton, captura, capturaMenu, ir } from "../marcar";

const id = "13-contactos";

export const contactos: Guia = {
  id,
  async capturar(browser) {
    const page = await abrirPanel(browser, "admin");
    await capturaMenu(page, id, "Contactos");

    await ir(page, "/admin/leads");
    const tabla = page.locator("table").first();
    await captura(page, id, "02-lista", {
      recorte: [page.locator("h1").first(), tabla],
    });

    // On a wide screen the filters are always open; the toggle only shows on phones.
    const aplicar = boton(page, "Aplicar filtros");
    const filtros = page.locator("form").filter({ has: aplicar }).first();
    await captura(page, id, "03-filtros", {
      marcas: [filtros],
      recorte: filtros,
    });

    await captura(page, id, "04-exportar", {
      marcas: [
        page
          .getByRole("link", { name: "Exportar CSV" })
          .or(boton(page, "Exportar CSV"))
          .first(),
      ],
      recorte: page.locator("h1").first().locator("xpath=.."),
      margen: 48,
    });

    const sinComite = page
      .getByRole("heading", { name: "Universidades sin comité" })
      .locator("xpath=..");
    await sinComite.scrollIntoViewIfNeeded();
    await captura(page, id, "05-sin-comite", { recorte: sinComite });

    await tabla.locator("tbody tr").first().getByRole("link").first().click();
    await page.waitForURL(/admin\/leads\/[^/?]+$/);
    const borrar = boton(page, "Borrar contacto");
    await captura(page, id, "06-ficha", {
      marcas: [borrar],
      recorte: borrar.locator(
        "xpath=ancestor::*[self::section or contains(@class, 'panel')][1]",
      ),
    });
    await page.context().close();
  },
};
