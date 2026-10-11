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
} from "../marcar";

const id = "11-pagina-comite";
const TITULO = "Colabora con nosotros";

export const paginaComite: Guia = {
  id,
  async capturar(browser) {
    const admin = await abrirPanel(browser, "admin");
    await borrarSiExiste(admin, "committee-pages", "title", TITULO);
    await borrarSiExiste(admin, "committee-pages", "title", "Blog");
    await borrarBorradoresVacios(admin, "committee-pages");
    await admin.context().close();

    const page = await abrirPanel(browser, "lleida");
    await capturaMenu(page, id, "Páginas de comités");

    await ir(page, "/admin/collections/committee-pages");
    await captura(page, id, "02-lista", {
      marcas: [botonCrear(page)],
      recorte: [page.locator(".list-header"), page.locator(".table")],
    });

    await botonCrear(page).click();
    await page.waitForURL(/committee-pages\/\d+/);
    await escribir(page, "title", TITULO);
    await captura(page, id, "03-titulo", {
      marcas: [campo(page, "title"), campo(page, "slug")],
      recorte: [campo(page, "title"), campo(page, "slug")],
    });

    await escribir(page, "hero.heading", "Colabora con IAESTE Lleida");
    await escribir(
      page,
      "hero.subheading",
      "Empresas e instituciones de Lleida que quieren acoger estudiantes de otros países.",
    );
    const secciones = campo(page, "sections");
    await captura(page, id, "04-contenido", {
      marcas: [campo(page, "hero.heading"), secciones],
      recorte: [campo(page, "hero"), secciones],
    });

    await page.mouse.wheel(0, -3000);
    await page.locator("#action-save").click();
    await barra(page).getByText("Publicado").waitFor();
    await captura(page, id, "05-publicado", {
      marcas: [barra(page).getByText("Estado:").locator("..")],
      recorte: [page.locator(".doc-header"), barra(page)],
    });

    await ir(page, "/admin/collections/committee-sites");
    await page.locator("tbody tr").first().getByRole("link").first().click();
    await page.waitForURL(/committee-sites\/\d+/);
    await captura(page, id, "06-menu", {
      marcas: [campo(page, "menu")],
      recorte: [campo(page, "enabled"), campo(page, "menu")],
    });

    // A title whose address the site already uses is refused.
    await ir(page, "/admin/collections/committee-pages");
    await botonCrear(page).click();
    await page.waitForURL(/committee-pages\/\d+/);
    await escribir(page, "title", "Blog");
    await escribir(page, "hero.heading", "Blog");
    await page.locator("#action-save").click();
    await esperarAviso(page);
    const mensaje = campo(page, "slug")
      .locator("[class*=error]")
      .filter({ hasText: "La web ya usa" })
      .first();
    await captura(page, id, "07-direccion-usada", {
      marcas: [mensaje],
      recorte: [mensaje, campo(page, "slug")],
      margen: 40,
    });
    await page.context().close();
  },
};
