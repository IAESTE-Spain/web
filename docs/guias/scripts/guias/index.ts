import type { Browser } from "playwright-core";

import { primerosPasos } from "./01-primeros-pasos";
import { publicarNoticia } from "./02-publicar-noticia";
import { crearEvento } from "./03-crear-evento";
import { publicarExperiencia } from "./04-publicar-experiencia";
import { editarPagina } from "./05-editar-pagina";
import { preguntasYEquipo } from "./06-preguntas-y-equipo";
import { anadirUsuario } from "./07-anadir-usuario";
import { altaComite } from "./08-alta-comite";
import { crearWebComite } from "./09-crear-web-comite";
import { editarWebComite } from "./10-editar-web-comite";
import { paginaComite } from "./11-pagina-comite";
import { comiteEnIaesteEs } from "./12-comite-en-iaeste-es";
import { contactos } from "./13-contactos";
import { enviarCorreo } from "./14-enviar-correo";

export interface Guia {
  /** Same name as the Markdown file and the screenshot folder. */
  id: string;
  capturar: (browser: Browser) => Promise<void>;
}

export const guias: Guia[] = [
  primerosPasos,
  publicarNoticia,
  crearEvento,
  publicarExperiencia,
  editarPagina,
  preguntasYEquipo,
  anadirUsuario,
  altaComite,
  crearWebComite,
  editarWebComite,
  paginaComite,
  comiteEnIaesteEs,
  contactos,
  enviarCorreo,
];
