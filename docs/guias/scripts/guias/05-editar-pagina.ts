import type { Guia } from "./index";
import {
  abrirPanel,
  abrirVistaPrevia,
  barra,
  botonesBarra,
  campo,
  captura,
  capturaMenu,
  CMS,
  esperarAutoguardado,
  ir,
  pestana,
} from "../marcar";

const id = "05-editar-pagina";
const NUEVO = "Prácticas remuneradas en más de 80 países";

export const editarPagina: Guia = {
  id,
  async capturar(browser) {
    const page = await abrirPanel(browser, "admin");
    await capturaMenu(page, id, "Inicio");

    await ir(page, "/admin/globals/home");
    await captura(page, id, "02-pestanas", {
      marcas: [page.locator(".tabs-field__tabs").first()],
      recorte: [
        page.locator(".doc-header"),
        barra(page),
        page.locator(".tabs-field__tabs").first(),
      ],
    });

    await pestana(page, "Cabecera");
    const titulo = campo(page, "hero.heading")
      .locator("input, textarea")
      .first();
    // The published heading, not the draft an interrupted run may have left.
    const original = await page.evaluate(async (cms) => {
      const respuesta = await fetch(
        `${cms}/api/globals/home?locale=es&depth=0`,
        {
          credentials: "include",
        },
      );
      return ((await respuesta.json()) as { hero: { heading: string } }).hero
        .heading;
    }, CMS);
    await titulo.fill(NUEVO);
    await captura(page, id, "03-cabecera", {
      marcas: [campo(page, "hero.heading")],
      recorte: [campo(page, "hero.eyebrow"), campo(page, "hero.subheading")],
    });

    await page.mouse.wheel(0, -3000);
    // Autosave has to store the draft before the preview can show it.
    await esperarAutoguardado(page);
    await captura(page, id, "04-vista-previa", {
      marcas: [page.locator("#preview-button")],
      recorte: botonesBarra(page),
      margen: 40,
    });
    const vista = await abrirVistaPrevia(page);
    await vista.getByText(NUEVO).first().waitFor();
    await captura(vista, id, "05-en-la-web", {
      marcas: [vista.getByText(NUEVO).first()],
    });
    await vista.close();

    await captura(page, id, "06-publicar", {
      marcas: [page.locator("#action-save")],
      recorte: botonesBarra(page),
      margen: 40,
    });

    // Put the seeded heading back so the next run starts from the same page.
    await titulo.fill(original);
    await esperarAutoguardado(page);
    await page.locator("#action-save").click();
    await barra(page).getByText("Publicado").waitFor();

    await ir(page, "/admin/globals/site-settings");
    await captura(page, id, "07-ajustes", {
      marcas: [page.locator("#action-save")],
      recorte: [
        page.locator(".doc-header"),
        barra(page),
        page.locator(".tabs-field__tabs").first(),
      ],
    });
    await page.context().close();
  },
};
