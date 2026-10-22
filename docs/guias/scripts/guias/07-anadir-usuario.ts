import type { Guia } from "./index";
import {
  abrirMenu,
  abrirPanel,
  abrirSelect,
  borrarSiExiste,
  boton,
  botonCrear,
  botonesBarra,
  campo,
  captura,
  esperarAviso,
  ir,
  menu,
} from "../marcar";

const id = "07-anadir-usuario";

export const anadirUsuario: Guia = {
  id,
  async capturar(browser) {
    const page = await abrirPanel(browser, "admin");
    await borrarSiExiste(page, "users", "email", "laura.martin@example.com");
    await borrarSiExiste(page, "users", "email", "agente@example.com");
    await ir(page, "/admin");
    await abrirMenu(page);
    await captura(page, id, "01-menu", {
      marcas: [menu(page, "Usuarios")],
      recorte: page.locator("aside.nav"),
      margen: 0,
    });

    await ir(page, "/admin/collections/users");
    await captura(page, id, "02-lista", {
      marcas: [botonCrear(page)],
      recorte: [page.locator(".list-header"), page.locator(".table")],
    });

    await botonCrear(page).click();
    await page.waitForURL("**/users/create");
    await campo(page, "email")
      .locator("input")
      .fill("laura.martin@example.com");
    await captura(page, id, "03-correo", {
      marcas: [campo(page, "email")],
      recorte: page.locator(".auth-fields"),
    });

    await campo(page, "name").locator("input").fill("Laura Martín");
    const roles = await abrirSelect(page, "role");
    await captura(page, id, "04-rol", {
      marcas: [roles],
      recorte: [campo(page, "name"), roles],
    });
    await page.keyboard.press("Escape");

    const comites = await abrirSelect(page, "committee");
    await captura(page, id, "05-comite", {
      marcas: [comites],
      recorte: [campo(page, "role"), comites],
    });
    await page
      .locator(".rs__option")
      .filter({ hasText: "Lleida" })
      .first()
      .click();

    await page.mouse.wheel(0, -2000);
    await captura(page, id, "06-guardar", {
      marcas: [boton(page, "Guardar")],
      recorte: [
        page.locator(".doc-header"),
        page.locator(".doc-controls"),
        page.locator(".auth-fields"),
      ],
    });
    await boton(page, "Guardar").click();
    const aviso = await esperarAviso(page);
    await captura(page, id, "07-guardado", {
      marcas: [aviso],
      recorte: aviso,
      margen: 120,
      avisos: true,
    });

    await ir(page, "/admin/collections/users");
    await captura(page, id, "08-lista", {
      marcas: [page.getByRole("row").filter({ hasText: "Laura Martín" })],
      recorte: [page.locator(".list-header"), page.locator(".table")],
    });

    // Removing access: the menu behind the three dots on the account.
    await page.getByRole("link", { name: "Laura Martín" }).click();
    await page.waitForURL(/users\/\d+/);
    await page
      .locator(".doc-controls__popup button, .popup-button")
      .last()
      .click();
    await captura(page, id, "09-borrar", {
      marcas: [boton(page, "Eliminar")],
      recorte: [...botonesBarra(page), page.locator(".popup__content")],
      margen: 40,
    });

    // An account for an AI agent, and its API key.
    await ir(page, "/admin/collections/users/create");
    await campo(page, "email").locator("input").fill("agente@example.com");
    await campo(page, "name").locator("input").fill("Agente IA");
    await abrirSelect(page, "role");
    await page
      .locator(".rs__option")
      .filter({ hasText: "Editor" })
      .first()
      .click();
    await captura(page, id, "10-agente", {
      marcas: [campo(page, "name"), campo(page, "role")],
      recorte: [
        page.locator(".auth-fields"),
        campo(page, "name"),
        campo(page, "role"),
        campo(page, "committee"),
      ],
    });
    await boton(page, "Guardar").click();
    await esperarAviso(page);
    await page.waitForURL(/users\/\d+/);

    const generar = page.getByRole("button", {
      name: "Generar Nueva Clave API",
    });
    await captura(page, id, "11-generar", {
      marcas: [generar],
      recorte: page.locator(".auth-fields"),
    });
    await generar.click();
    const confirmar = page.getByRole("button", {
      name: "Generar",
      exact: true,
    });
    await captura(page, id, "12-confirmar", {
      marcas: [confirmar],
      recorte: page.locator(".confirmation-modal__wrapper"),
      margen: 40,
    });
    await confirmar.click();
    await esperarAviso(page);
    await captura(page, id, "13-copiar", {
      marcas: [page.locator(".copy-to-clipboard")],
      recorte: page.locator(".auth-fields"),
    });

    await page.reload();
    await ir(page, new URL(page.url()).pathname);
    await captura(page, id, "14-cambiar", {
      marcas: [
        page.locator("#regenerate-api-key"),
        page.getByRole("button", { name: "Revoke API key", exact: true }),
      ],
      recorte: page.locator(".auth-fields"),
    });
    await page.context().close();
  },
};
