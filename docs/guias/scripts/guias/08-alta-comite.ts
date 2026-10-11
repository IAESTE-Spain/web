import type { Guia } from "./index";
import {
  abrirPanel,
  borrarSiExiste,
  boton,
  botonCrear,
  campo,
  captura,
  capturaMenu,
  escribir,
  esperarAviso,
  ir,
  rellenar,
} from "../marcar";

const id = "08-alta-comite";
const NOMBRE = "IAESTE LC Salamanca";

export const altaComite: Guia = {
  id,
  async capturar(browser) {
    const page = await abrirPanel(browser, "admin");
    await borrarSiExiste(page, "committees", "name", NOMBRE);
    await capturaMenu(page, id, "Comités locales");

    await ir(page, "/admin/collections/committees");
    await captura(page, id, "02-lista", {
      marcas: [botonCrear(page)],
      recorte: [page.locator(".list-header"), page.locator(".table")],
    });

    await botonCrear(page).click();
    await page.waitForURL("**/committees/create");
    await escribir(page, "name", NOMBRE);
    await escribir(page, "city", "Salamanca");
    await rellenar(page, "region", "Castilla y León");
    await captura(page, id, "03-nombre", {
      marcas: [campo(page, "name"), campo(page, "city"), campo(page, "region")],
      recorte: [campo(page, "name"), campo(page, "region")],
    });

    await escribir(page, "location.latitude", "40.9613");
    await escribir(page, "location.longitude", "-5.6672");
    await captura(page, id, "04-ubicacion", {
      marcas: [
        campo(page, "location.latitude"),
        campo(page, "location.longitude"),
      ],
      recorte: campo(page, "location"),
    });

    const universidades = campo(page, "universities");
    await universidades
      .getByRole("button", { name: /Añadir/ })
      .first()
      .click();
    const fila = universidades
      .locator(".array-field__row, .collapsible")
      .first();
    await fila.locator("input").nth(0).fill("Universidad de Salamanca");
    await fila.locator("input").nth(1).fill("USAL");
    await fila.locator("input").nth(2).fill("https://www.usal.es");
    await captura(page, id, "05-universidades", {
      marcas: [
        fila,
        universidades.getByRole("button", { name: /Añadir/ }).last(),
      ],
      recorte: universidades,
    });

    await escribir(page, "email", "salamanca@iaeste.es");
    await escribir(page, "website", "https://salamanca.iaeste.es");
    await captura(page, id, "06-contacto", {
      marcas: [campo(page, "email"), campo(page, "socials")],
      recorte: [campo(page, "description"), campo(page, "socials")],
    });

    await captura(page, id, "07-logo", {
      marcas: [
        campo(page, "logo.onDark"),
        campo(page, "logo.onLight"),
        campo(page, "logo.icon"),
      ],
      recorte: campo(page, "logo"),
    });

    await page.mouse.wheel(0, -3000);
    await captura(page, id, "08-activo", {
      marcas: [campo(page, "active")],
      recorte: [campo(page, "slug"), campo(page, "foundedYear")],
    });

    await boton(page, "Guardar").click();
    await page.waitForURL(/committees\/\d+/);
    const aviso = await esperarAviso(page);
    await captura(page, id, "09-guardado", {
      marcas: [aviso],
      recorte: aviso,
      margen: 120,
      avisos: true,
    });

    // The same university in two committees is refused on save.
    await universidades
      .getByRole("button", { name: /Añadir/ })
      .last()
      .click();
    const repetida = universidades
      .locator(".array-field__row, .collapsible")
      .nth(1);
    await repetida.locator("input").nth(0).fill("Universidad de Málaga");
    await boton(page, "Guardar").click();
    await esperarAviso(page);
    const mensaje = universidades
      .locator(".field-error, .tooltip--error, [class*=error]")
      .filter({ hasText: "ya está" })
      .first();
    await mensaje.waitFor();
    await captura(page, id, "10-repetida", {
      marcas: [mensaje],
      recorte: [mensaje, universidades],
      margen: 32,
    });
    // Other guides open committee lists; keep them as seeded.
    await borrarSiExiste(page, "committees", "name", NOMBRE);
    await page.context().close();
  },
};
