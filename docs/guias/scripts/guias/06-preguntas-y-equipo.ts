import path from "node:path";

import type { Guia } from "./index";
import {
  abrirPanel,
  abrirSelect,
  borrarSiExiste,
  boton,
  botonCrear,
  campo,
  captura,
  capturaMenu,
  escribir,
  esperarAviso,
  ir,
} from "../marcar";

const id = "06-preguntas-y-equipo";
const PREGUNTA = "¿Puedo hacer las prácticas después de acabar la carrera?";
const PERSONA = "Jordi Serra";
const FOTO = path.resolve(
  import.meta.dirname,
  "../../../../apps/web/public/images/stock-students-park.jpg",
);

export const preguntasYEquipo: Guia = {
  id,
  async capturar(browser) {
    const page = await abrirPanel(browser, "admin");
    await borrarSiExiste(page, "faq", "question", PREGUNTA);
    await borrarSiExiste(page, "team", "name", PERSONA);
    await borrarSiExiste(page, "media", "alt", "Retrato de Jordi Serra");
    await capturaMenu(page, id, "Preguntas frecuentes");

    await ir(page, "/admin/collections/faq");
    await captura(page, id, "02-lista", {
      marcas: [botonCrear(page)],
      recorte: [page.locator(".list-header"), page.locator(".table")],
    });

    await botonCrear(page).click();
    await page.waitForURL("**/faq/create");
    await escribir(page, "question", PREGUNTA);
    await escribir(
      page,
      "answer",
      "Sí, mientras sigas matriculado o hayas terminado en el último año.",
    );
    const secciones = await abrirSelect(page, "category");
    await captura(page, id, "03-pregunta", {
      marcas: [campo(page, "question"), secciones],
      recorte: [campo(page, "question"), secciones, campo(page, "answer")],
    });
    await secciones
      .locator(".rs__option")
      .filter({ hasText: "Estudiantes" })
      .first()
      .click();
    await boton(page, "Guardar").click();
    await esperarAviso(page);

    await ir(page, "/admin/collections/faq");
    const asa = page
      .locator("tbody tr")
      .first()
      .locator(".sort-row, [class*=drag], button")
      .first();
    await captura(page, id, "04-ordenar", {
      marcas: [asa],
      recorte: [page.locator(".list-header"), page.locator(".table")],
    });

    await ir(page, "/admin/collections/team");
    await captura(page, id, "05-equipo", {
      marcas: [botonCrear(page)],
      recorte: [page.locator(".list-header"), page.locator(".table")],
    });

    await botonCrear(page).click();
    await page.waitForURL("**/team/create");
    await escribir(page, "name", PERSONA);
    await escribir(page, "role", "Responsable de empresas");
    await escribir(page, "linkedin", "https://www.linkedin.com/in/ejemplo");
    const foto = campo(page, "photo");
    await foto.getByRole("button", { name: "Crear", exact: true }).click();
    const cajon = page.locator(".drawer--is-open").last();
    await cajon.locator("input[type=file]").setInputFiles(FOTO);
    await cajon.locator("#field-alt").fill("Retrato de Jordi Serra");
    await cajon.getByRole("button", { name: "Guardar" }).click();
    await cajon.waitFor({ state: "detached" });
    await captura(page, id, "06-persona", {
      marcas: [
        campo(page, "name"),
        campo(page, "role"),
        foto,
        campo(page, "linkedin"),
      ],
      recorte: [campo(page, "name"), campo(page, "linkedin")],
    });
    await boton(page, "Guardar").click();
    await esperarAviso(page);
    await page.context().close();
  },
};
