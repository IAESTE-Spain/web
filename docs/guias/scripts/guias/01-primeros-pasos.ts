import type { Guia } from "./index";
import {
  abrirMenu,
  abrirPanel,
  barra,
  campo,
  captura,
  CMS,
  ir,
  nuevaPagina,
} from "../marcar";

const id = "01-primeros-pasos";

export const primerosPasos: Guia = {
  id,
  async capturar(browser) {
    const fuera = await nuevaPagina(browser);
    await fuera.goto(`${CMS}/admin/login`);
    await fuera
      .getByLabel("Correo electrónico")
      .fill("laura.martin@example.com");
    const formulario = fuera.locator("form").first();
    await captura(fuera, id, "01-entrar", {
      marcas: [
        campo(fuera, "email"),
        campo(fuera, "password"),
        fuera.getByRole("button", { name: "Iniciar sesión" }),
      ],
      recorte: [
        fuera.locator(".login__brand, .template-minimal img").first(),
        formulario,
      ],
      margen: 48,
    });
    await fuera.context().close();

    const page = await abrirPanel(browser, "admin");
    await ir(page, "/admin");
    await abrirMenu(page);
    await captura(page, id, "02-panel");

    const grupos = [
      "Contenido",
      "Red de comités",
      "Ajustes",
      "Páginas",
      "Comunicación",
    ];
    await captura(page, id, "03-menu", {
      marcas: grupos.map((g) =>
        page.locator(".nav-group__toggle").filter({ hasText: g }),
      ),
      recorte: page.locator("aside.nav"),
      margen: 0,
    });

    await ir(page, "/admin/collections/posts");
    await page
      .getByRole("link", { name: "Empieza el curso en IAESTE Lleida" })
      .click();
    await page.waitForURL(/posts\/\d+/);
    await captura(page, id, "04-documento", {
      marcas: [
        barra(page).getByText("Estado:").locator(".."),
        page.locator("#preview-button"),
        page.locator("#action-save"),
      ],
      recorte: [
        page.locator(".doc-header"),
        barra(page),
        campo(page, "excerpt"),
      ],
    });

    await page.locator(".localizer button").first().click();
    const idiomas = page
      .locator(".popup__content")
      .filter({ hasText: "English" })
      .last();
    await idiomas.waitFor();
    await captura(page, id, "05-idioma", {
      marcas: [idiomas],
      recorte: [page.locator(".localizer"), idiomas],
      margen: 48,
    });
    await page.keyboard.press("Escape");

    const panel = page.locator(".locale-completeness").first();
    await captura(page, id, "06-textos", { recorte: panel });

    await ir(page, "/admin/account");
    const cambiar = page.getByRole("button", { name: "Cambiar contraseña" });
    await captura(page, id, "07-cuenta", {
      marcas: [cambiar],
      recorte: [page.locator(".doc-header"), page.locator(".auth-fields")],
    });
    await page.context().close();
  },
};
