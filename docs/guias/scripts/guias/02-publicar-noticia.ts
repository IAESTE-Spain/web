import path from "node:path";

import type { Guia } from "./index";
import {
  abrirPanel,
  abrirSelect,
  barra,
  borrarBorradoresVacios,
  borrarSiExiste,
  boton,
  botonCrear,
  botonesBarra,
  campo,
  captura,
  capturaMenu,
  ir,
} from "../marcar";

const id = "02-publicar-noticia";
const TITULO = "Sesión informativa sobre las prácticas de verano";
export const FOTO = path.resolve(
  import.meta.dirname,
  "../../../../apps/web/public/images/lleida-assembly-2024.webp",
);

export const publicarNoticia: Guia = {
  id,
  async capturar(browser) {
    const page = await abrirPanel(browser, "admin");
    await borrarSiExiste(page, "posts", "title", TITULO);
    await borrarSiExiste(
      page,
      "media",
      "alt",
      "Estudiantes en la asamblea de IAESTE en la Universitat de Lleida",
    );
    await borrarBorradoresVacios(page, "posts");
    await capturaMenu(page, id, "Blog");

    await ir(page, "/admin/collections/posts");
    await captura(page, id, "02-lista", {
      marcas: [botonCrear(page)],
      recorte: [page.locator(".list-header"), page.locator(".table")],
    });

    await botonCrear(page).click();
    await page.waitForURL(/posts\/\d+/);
    await campo(page, "title").locator("input").fill(TITULO);
    await campo(page, "excerpt")
      .locator("textarea")
      .fill(
        "El 20 de noviembre explicamos en la Escuela Politécnica cómo pedir unas prácticas de verano en el extranjero.",
      );
    await captura(page, id, "03-titulo", {
      marcas: [campo(page, "title"), campo(page, "excerpt")],
      recorte: [campo(page, "title"), campo(page, "excerpt")],
    });

    const portada = campo(page, "cover");
    await captura(page, id, "04-portada", {
      marcas: [portada.getByRole("button", { name: "Crear", exact: true })],
      recorte: portada,
    });

    await portada.getByRole("button", { name: "Crear", exact: true }).click();
    const cajon = page.locator(".drawer--is-open").last();
    await cajon.locator("input[type=file]").setInputFiles(FOTO);
    await cajon
      .locator("#field-alt")
      .fill("Estudiantes en la asamblea de IAESTE en la Universitat de Lleida");
    await cajon.locator("#field-credit").fill("IAESTE LC Lleida");
    await captura(page, id, "05-subir", {
      marcas: [
        cajon.locator(".field-type:has(#field-alt)"),
        cajon.getByRole("button", { name: "Guardar" }),
      ],
    });
    await cajon.getByRole("button", { name: "Guardar" }).click();
    await cajon.waitFor({ state: "detached" });

    const texto = campo(page, "body").locator("[contenteditable=true]");
    await texto.click();
    await page.keyboard.type(
      "La sesión es el jueves 20 de noviembre a las 13:00 en el aula 0.12. Contaremos cómo funciona la convocatoria, qué requisitos hay y cómo preparar la solicitud.",
    );
    await captura(page, id, "06-texto", {
      marcas: [campo(page, "body")],
      recorte: [portada, campo(page, "body")],
    });

    const etiquetas = await abrirSelect(page, "tags");
    await captura(page, id, "07-etiquetas", {
      marcas: [etiquetas],
      recorte: [campo(page, "tags"), etiquetas, campo(page, "author")],
    });
    await page.locator(".rs__option").first().click();
    await page.keyboard.press("Escape");

    await page.mouse.wheel(0, -3000);
    await captura(page, id, "08-comite", {
      marcas: [campo(page, "committee")],
      recorte: [
        campo(page, "publishedAt"),
        page
          .locator(
            ".field-type.ui:has(.locale-completeness), .locale-completeness",
          )
          .first(),
      ],
    });

    await captura(page, id, "09-vista-previa", {
      marcas: [page.locator("#preview-button")],
      recorte: botonesBarra(page),
      margen: 40,
    });

    await page
      .locator(".doc-controls__popup button, .popup-button")
      .filter({ has: page.locator("svg") })
      .first()
      .waitFor();
    await captura(page, id, "10-publicar", {
      marcas: [page.locator("#action-save")],
      recorte: botonesBarra(page),
      margen: 40,
    });

    // The arrow next to «Publicar cambios» holds «Programar publicación».
    await page
      .locator("#action-save")
      .locator("xpath=..")
      .locator("button")
      .last()
      .click();
    await captura(page, id, "11-programar", {
      marcas: [boton(page, "Programar publicación")],
      recorte: [...botonesBarra(page), page.locator(".popup__content").last()],
      margen: 40,
    });
    await page.keyboard.press("Escape");

    await page.locator("#action-save").click();
    await barra(page).getByText("Publicado").waitFor();
    await captura(page, id, "12-publicado", {
      marcas: [barra(page).getByText("Estado:").locator("..")],
      recorte: [page.locator(".doc-header"), barra(page)],
    });
    await page.context().close();
  },
};
