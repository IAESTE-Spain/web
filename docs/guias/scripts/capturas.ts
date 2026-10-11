import { chromium } from "playwright-core";

import { guias } from "./guias/index";
import { comprobarEntorno, prepararContactos } from "./preparar";

/**
 * Takes every screenshot the guides use. Pass guide numbers to redo only
 * those: `pnpm capturas 07 10`.
 */
const filtro = process.argv.slice(2);
const elegidas = guias.filter(
  (guia) => !filtro.length || filtro.some((f) => guia.id.startsWith(f)),
);
if (!elegidas.length)
  throw new Error(`Ninguna guía empieza por ${filtro.join(", ")}`);

await comprobarEntorno();
await prepararContactos();

const browser = await chromium.launch({ channel: "chrome" });
try {
  for (const guia of elegidas) {
    console.log(guia.id);
    await guia.capturar(browser);
  }
} finally {
  await browser.close();
}
