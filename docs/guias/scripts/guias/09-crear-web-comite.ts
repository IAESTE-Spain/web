import type { Page } from "playwright-core";

import type { Guia } from "./index";
import {
  abrirPanel,
  abrirSelect,
  abrirVistaPrevia,
  barra,
  botonCrear,
  campo,
  captura,
  capturaMenu,
  CMS,
  escribir,
  esperarAutoguardado,
  ir,
  pestana,
} from "../marcar";

const id = "09-crear-web-comite";

/**
 * Deletes every site but Lleida's. Drafts keep their committee only in the
 * version history, so they are matched by reading them, not by a filter.
 */
async function borrarWebsDeEjemplo(page: Page): Promise<void> {
  await page.evaluate(async (cms) => {
    const respuesta = await fetch(
      `${cms}/api/committee-sites?draft=true&trash=true&depth=1&limit=100`,
      {
        credentials: "include",
      },
    );
    const { docs } = (await respuesta.json()) as {
      docs: { id: number; committee?: { slug?: string } }[];
    };
    for (const web of docs) {
      if (web.committee?.slug === "lleida") continue;
      await fetch(`${cms}/api/committee-sites/${web.id}?trash=true`, {
        method: "DELETE",
        credentials: "include",
      });
    }
  }, CMS);
}

export const crearWebComite: Guia = {
  id,
  async capturar(browser) {
    const page = await abrirPanel(browser, "admin");
    await borrarWebsDeEjemplo(page);
    await capturaMenu(page, id, "Webs de comités");

    await ir(page, "/admin/collections/committee-sites");
    await captura(page, id, "02-lista", {
      marcas: [botonCrear(page)],
      recorte: [page.locator(".list-header"), page.locator(".table")],
    });

    await botonCrear(page).click();
    await page.waitForURL(/committee-sites\/(\d+|create)/);
    const comites = await abrirSelect(page, "committee");
    await captura(page, id, "03-comite", {
      marcas: [comites],
      recorte: [campo(page, "committee"), comites],
    });
    await comites
      .locator(".rs__option")
      .filter({ hasText: "Madrid" })
      .first()
      .click();
    // «Nombre» and the page title are filled from the committee on save.
    await esperarAutoguardado(page);
    await page.reload();
    await barra(page).waitFor();

    await captura(page, id, "04-pestanas", {
      marcas: [page.locator(".tabs-field__tabs").first()],
      recorte: [
        page.locator(".doc-header"),
        page.locator(".tabs-field__tabs").first(),
        campo(page, "home.hero.eyebrow"),
      ],
    });

    await escribir(
      page,
      "home.hero.heading",
      "Prácticas en el extranjero desde Madrid",
    );
    await escribir(
      page,
      "home.hero.subheading",
      "Somos estudiantes de la Politécnica de Madrid. Te ayudamos a conseguir unas prácticas pagadas en otro país.",
    );
    await captura(page, id, "05-cabecera", {
      marcas: [
        campo(page, "home.hero.heading"),
        campo(page, "home.hero.subheading"),
      ],
      recorte: campo(page, "home.hero"),
    });

    const secciones = campo(page, "home.sections");
    await secciones.scrollIntoViewIfNeeded();
    await captura(page, id, "06-secciones", {
      marcas: [secciones],
      recorte: secciones,
    });

    await pestana(page, "Quiénes somos");
    await escribir(page, "about.hero.heading", "Quiénes somos");
    await pestana(page, "Únete");
    await escribir(page, "join.hero.heading", "Únete a IAESTE Madrid");
    await pestana(page, "Inicio");

    await page.mouse.wheel(0, -3000);
    await campo(page, "enabled").locator("input").check();
    await captura(page, id, "07-activar", {
      marcas: [campo(page, "enabled")],
      recorte: [campo(page, "committee"), campo(page, "menu")],
    });

    // Previews open on the committee's host once «Web activada» is saved; the link is rebuilt on reload.
    await esperarAutoguardado(page);
    await page.reload();
    await barra(page).waitFor();
    const vista = await abrirVistaPrevia(page);
    await vista
      .getByText("Prácticas en el extranjero desde Madrid")
      .first()
      .waitFor();
    await captura(vista, id, "08-vista-previa");
    await vista.close();

    await page.locator("#action-save").click();
    await barra(page).getByText("Publicado").waitFor();
    await captura(page, id, "09-publicado", {
      marcas: [barra(page).getByText("Estado:").locator("..")],
      recorte: [page.locator(".doc-header"), barra(page)],
    });
    await page.context().close();
  },
};
