import type { Page } from "playwright-core";

import type { Guia } from "./index";
import {
  abrirPanel,
  abrirSelect,
  barra,
  borrarBorradoresVacios,
  borrarSiExiste,
  botonCrear,
  botonesBarra,
  campo,
  captura,
  capturaMenu,
  escribir,
  esperarAviso,
  ir,
  webComite,
} from "../marcar";

const id = "03-crear-evento";
const TITULO = "Café con IAESTE: prácticas en el extranjero";

/** Picks a day of next month and a time in an open date picker. */
async function elegirFecha(page: Page, dia: string, hora: string) {
  await page.locator(".react-datepicker__navigation--next").click();
  await page
    .locator(
      ".react-datepicker__day:not(.react-datepicker__day--outside-month)",
    )
    .filter({ hasText: new RegExp(`^${dia}$`) })
    .first()
    .click();
  await page
    .locator(".react-datepicker__time-list-item")
    .filter({ hasText: hora })
    .first()
    .click();
}

export const crearEvento: Guia = {
  id,
  async capturar(browser) {
    const page = await abrirPanel(browser, "admin");
    await borrarSiExiste(page, "events", "title", TITULO);
    await borrarBorradoresVacios(page, "events");
    await capturaMenu(page, id, "Eventos");

    await ir(page, "/admin/collections/events");
    await captura(page, id, "02-lista", {
      marcas: [botonCrear(page)],
      recorte: [page.locator(".list-header"), page.locator(".table")],
    });

    await botonCrear(page).click();
    await page.waitForURL(/events\/\d+/);
    await escribir(page, "title", TITULO);
    await campo(page, "startsAt").locator("input").click();
    const calendario = page.locator(".react-datepicker").first();
    await calendario.waitFor();
    await captura(page, id, "03-fechas", {
      marcas: [campo(page, "startsAt")],
      recorte: [campo(page, "title"), calendario],
    });
    await elegirFecha(page, "12", "18:00");
    await campo(page, "endsAt").locator("input").click();
    await elegirFecha(page, "12", "19:30");
    await page.keyboard.press("Escape");

    await escribir(
      page,
      "excerpt",
      "Una hora para resolver dudas sobre las prácticas de verano con estudiantes que ya las han hecho.",
    );
    await captura(page, id, "04-resumen", {
      marcas: [campo(page, "excerpt")],
      recorte: [campo(page, "startsAt"), campo(page, "excerpt")],
    });

    await escribir(
      page,
      "location.name",
      "Cafetería de la Escuela Politécnica",
    );
    await escribir(page, "location.city", "Lleida");
    await escribir(page, "location.address", "Carrer de Jaume II, 69");
    await captura(page, id, "05-lugar", {
      marcas: [campo(page, "location.online"), campo(page, "location.name")],
      recorte: campo(page, "location"),
    });

    await escribir(page, "registrationUrl", "https://forms.gle/ejemplo");
    const comites = await abrirSelect(page, "committee");
    await captura(page, id, "06-organiza", {
      marcas: [campo(page, "registrationUrl"), comites],
      recorte: [campo(page, "registrationUrl"), comites],
    });
    await comites
      .locator(".rs__option")
      .filter({ hasText: "Lleida" })
      .first()
      .click();

    const imagen = campo(page, "cover");
    await imagen
      .getByRole("button", { name: "Elegir de los existentes" })
      .click();
    const cajon = page.locator(".drawer--is-open").last();
    await cajon.locator(".table").waitFor();
    await captura(page, id, "07-imagen", {
      marcas: [cajon.locator("tbody tr").first()],
    });
    await cajon
      .locator("tbody tr")
      .first()
      .locator("button, a")
      .first()
      .click();
    await cajon.waitFor({ state: "detached" });

    await escribir(
      page,
      "body",
      "Trae tus preguntas. Habrá café para quien se apunte antes del día 10.",
    );
    await page.mouse.wheel(0, -3000);
    await captura(page, id, "08-publicar", {
      marcas: [page.locator("#action-save")],
      recorte: botonesBarra(page),
      margen: 40,
    });
    await page.locator("#action-save").click();
    await esperarAviso(page);
    await barra(page).getByText("Publicado").waitFor();

    const web = await page.context().newPage();
    await web.goto(webComite("lleida"));
    const eventos = web.locator("section").filter({ hasText: TITULO }).first();
    await eventos.scrollIntoViewIfNeeded();
    await captura(web, id, "09-en-la-web", {
      marcas: [web.getByText(TITULO).first()],
      recorte: eventos,
      margen: 0,
    });
    await page.context().close();
  },
};
