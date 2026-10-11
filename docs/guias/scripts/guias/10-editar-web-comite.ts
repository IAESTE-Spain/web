import type { Guia } from "./index";
import {
  abrirMenu,
  abrirPanel,
  abrirVistaPrevia,
  botonesBarra,
  campo,
  campoPorEtiqueta,
  captura,
  esperarAutoguardado,
  ir,
  pestana,
} from "../marcar";

const id = "10-editar-web-comite";

export const editarWebComite: Guia = {
  id,
  async capturar(browser) {
    const page = await abrirPanel(browser, "lleida");
    await ir(page, "/admin");
    await abrirMenu(page);
    await captura(page, id, "01-panel");

    await ir(page, "/admin/collections/committee-sites");
    const fila = page.locator("tbody tr").first();
    await captura(page, id, "02-tu-web", {
      marcas: [fila],
      recorte: [page.locator(".list-header"), page.locator(".table")],
    });
    await fila.getByRole("link").first().click();
    await page.waitForURL(/committee-sites\/\d+/);
    // Payload reopens the tab used last time.
    await pestana(page, "Inicio");

    await captura(page, id, "03-cabecera", {
      marcas: [
        page.locator(".tabs-field__tabs").first(),
        campo(page, "home.hero"),
      ],
      recorte: [
        page.locator(".tabs-field__tabs").first(),
        campo(page, "home.hero"),
      ],
    });

    const secciones = campo(page, "home.sections");
    const anadir = secciones.getByRole("button", { name: /Añadir/ }).last();
    await anadir.scrollIntoViewIfNeeded();
    await captura(page, id, "04-secciones", {
      marcas: [
        anadir,
        secciones.locator(".blocks-field__row, .collapsible").first(),
      ],
      recorte: secciones,
    });

    await anadir.click();
    const cajon = page.locator(".drawer--is-open").last();
    const cita = cajon.getByText("Cita", { exact: true });
    await cita.waitFor();
    await captura(page, id, "05-tipos", { marcas: [cita.locator("xpath=..")] });
    // Close without adding, so the site stays as seeded.
    await cajon
      .getByRole("button", { name: /Cerrar|Close/ })
      .first()
      .click();
    await cajon.waitFor({ state: "detached" });

    const ultima = secciones.locator(".blocks-field__row").last();
    await ultima.scrollIntoViewIfNeeded();
    await captura(page, id, "06-ordenar", {
      marcas: [
        ultima.locator(".collapsible__drag"),
        ultima.locator(".popup-button").first(),
      ],
      recorte: [secciones.locator(".blocks-field__row").nth(-3), ultima],
    });

    await pestana(page, "Quiénes somos");
    const seccionesQuienes = campo(page, "about.sections");
    const accion = (texto: string) =>
      seccionesQuienes
        .locator(".blocks-field__header-action")
        .filter({ hasText: texto });
    await accion("Mostrar Todo").click();
    // Six sections open at once; let them finish growing before measuring.
    await page.waitForTimeout(1500);
    const textoImagen = seccionesQuienes.locator(".blocks-field__row").first();
    await textoImagen
      .locator(".collapsible--collapsed")
      .first()
      .waitFor({ state: "detached" })
      .catch(() => undefined);
    const lado = campoPorEtiqueta(textoImagen, /^Lado de la imagen/);
    const fondo = campoPorEtiqueta(textoImagen, /^Fondo/);
    await lado.scrollIntoViewIfNeeded();
    await captura(page, id, "07-diseno", {
      marcas: [lado, fondo],
      recorte: [lado, fondo],
      margen: 64,
    });
    // Payload remembers open sections per account; close them for the next run.
    await accion("Contraer Todo").click();
    await pestana(page, "Inicio");

    await page.mouse.wheel(0, -3000);
    await esperarAutoguardado(page);
    const vista = await abrirVistaPrevia(page);
    await captura(vista, id, "08-vista-previa");
    await vista.close();

    await captura(page, id, "09-publicar", {
      marcas: [page.locator("#action-save")],
      recorte: botonesBarra(page),
      margen: 40,
    });
    await page.context().close();
  },
};
