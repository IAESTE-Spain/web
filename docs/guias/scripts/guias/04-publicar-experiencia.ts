import path from "node:path";

import type { Guia } from "./index";
import {
  abrirPanel,
  barra,
  borrarBorradoresVacios,
  borrarSiExiste,
  botonCrear,
  campo,
  captura,
  capturaMenu,
  escribir,
  esperarAviso,
  ir,
  pestana,
} from "../marcar";

const id = "04-publicar-experiencia";
const TITULO = "Seis meses en un laboratorio de Múnich";
const FOTO = path.resolve(
  import.meta.dirname,
  "../../../../apps/web/public/images/stock-lab-colleagues.jpg",
);

export const publicarExperiencia: Guia = {
  id,
  async capturar(browser) {
    const page = await abrirPanel(browser, "admin");
    await borrarSiExiste(page, "experiences", "title", TITULO);
    await borrarSiExiste(
      page,
      "media",
      "alt",
      "Marta delante del instituto de investigación en Múnich",
    );
    await borrarBorradoresVacios(page, "experiences");
    await capturaMenu(page, id, "Experiencias");

    await ir(page, "/admin/collections/experiences");
    await captura(page, id, "02-lista", {
      marcas: [botonCrear(page)],
      recorte: [page.locator(".list-header"), page.locator(".table")],
    });

    await botonCrear(page).click();
    await page.waitForURL(/experiences\/\d+/);
    await escribir(page, "title", TITULO);
    await escribir(page, "studentName", "Marta Sánchez");
    await escribir(page, "degree", "Grado en Biotecnología");
    await escribir(page, "homeUniversity", "Universitat de Lleida");
    await captura(page, id, "03-persona", {
      marcas: [
        page
          .locator(".tabs-field__tab-button")
          .filter({ hasText: "Persona y prácticas" }),
        campo(page, "studentName"),
      ],
      recorte: [campo(page, "title"), campo(page, "homeUniversity")],
    });

    await escribir(page, "city", "Múnich");
    await escribir(page, "hostCompany", "Instituto Max Planck de Bioquímica");
    await campo(page, "country").locator(".rs__control, input").first().click();
    await page.keyboard.type("Alemania");
    await page.keyboard.press("Enter");
    await captura(page, id, "04-destino", {
      marcas: [campo(page, "country")],
      recorte: [campo(page, "homeUniversity"), campo(page, "endDate")],
    });

    const historia = await pestana(page, "Historia");
    await escribir(
      page,
      "quote",
      "Aprendí más en seis meses de laboratorio que en dos años de clases.",
    );
    const foto = campo(page, "photo");
    await foto.getByRole("button", { name: "Crear", exact: true }).click();
    const cajon = page.locator(".drawer--is-open").last();
    await cajon.locator("input[type=file]").setInputFiles(FOTO);
    await cajon
      .locator("#field-alt")
      .fill("Marta delante del instituto de investigación en Múnich");
    await cajon.getByRole("button", { name: "Guardar" }).click();
    await cajon.waitFor({ state: "detached" });
    await escribir(
      page,
      "body",
      "Llegué a Múnich en febrero sin hablar alemán. El equipo trabajaba en inglés y desde la primera semana tuve mi propio experimento.",
    );
    await captura(page, id, "05-historia", {
      marcas: [historia, campo(page, "quote"), foto],
      recorte: [historia, campo(page, "quote"), foto],
    });

    await page.mouse.wheel(0, -3000);
    await page.locator("#action-save").click();
    const error = await esperarAviso(page);
    await captura(page, id, "06-sin-permiso", {
      marcas: [error],
      recorte: [campo(page, "featured"), error],
      avisos: true,
    });

    await campo(page, "consent").locator("input").check();
    await captura(page, id, "07-permiso", {
      marcas: [campo(page, "consent"), campo(page, "featured")],
      recorte: [campo(page, "publishedAt"), campo(page, "consent")],
    });

    await page.locator("#action-save").click();
    await barra(page).getByText("Publicado").waitFor();
    await captura(page, id, "08-publicado", {
      marcas: [barra(page).getByText("Estado:").locator("..")],
      recorte: [page.locator(".doc-header"), barra(page)],
    });
    await page.context().close();
  },
};
