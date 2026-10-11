import type { Guia } from "./index";
import {
  abrirPanel,
  barra,
  botonesBarra,
  campo,
  captura,
  esperarAutoguardado,
  ir,
} from "../marcar";

const id = "12-comite-en-iaeste-es";
const NOTICIA = "Empieza el curso en IAESTE Lleida";

export const comiteEnIaesteEs: Guia = {
  id,
  async capturar(browser) {
    const page = await abrirPanel(browser, "admin");
    await ir(page, "/admin/collections/posts");
    const fila = page.getByRole("row").filter({ hasText: NOTICIA });
    await captura(page, id, "01-lista", {
      marcas: [fila],
      recorte: [page.locator(".list-header"), page.locator(".table")],
    });

    await fila.getByRole("link", { name: NOTICIA }).click();
    await page.waitForURL(/posts\/\d+/);
    const casilla = campo(page, "alsoOnNational");
    await casilla.locator("input").check();
    await captura(page, id, "02-casilla", {
      marcas: [casilla],
      recorte: [campo(page, "committee"), casilla],
    });

    await captura(page, id, "03-publicar", {
      marcas: [page.locator("#action-save")],
      recorte: botonesBarra(page),
      margen: 40,
    });

    // Publish the post as seeded again, so no newer draft is left behind.
    await casilla.locator("input").uncheck();
    await esperarAutoguardado(page);
    await page.locator("#action-save").click();
    await barra(page).getByText("Publicado").waitFor();
    await page.context().close();
  },
};
