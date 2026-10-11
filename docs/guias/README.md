# Guías del panel

Guías paso a paso, con capturas, para hacer las tareas habituales en el panel de contenidos (cms.iaeste.es). Cada guía es un PDF de diapositivas: un paso por página.

Los PDF no se guardan en el repositorio. Se generan con `pnpm --filter @iaeste/guias pdf` (ver abajo), quedan en `pdf/` y se reparten aparte. La tabla enlaza el texto de cada guía.

| Guía                                                                         | Para                                         |
| ---------------------------------------------------------------------------- | -------------------------------------------- |
| [01 · Primeros pasos en el panel](guias/01-primeros-pasos.md)                | Todas las personas con cuenta                |
| [02 · Publicar una noticia](guias/02-publicar-noticia.md)                    | Oficina nacional y editores de comité        |
| [03 · Crear un evento](guias/03-crear-evento.md)                             | Oficina nacional y editores de comité        |
| [04 · Publicar una experiencia](guias/04-publicar-experiencia.md)            | Oficina nacional y editores de comité        |
| [05 · Editar una página de iaeste.es](guias/05-editar-pagina.md)             | Oficina nacional                             |
| [06 · Preguntas frecuentes y equipo](guias/06-preguntas-y-equipo.md)         | Oficina nacional; el equipo, también comités |
| [07 · Añadir una persona al panel](guias/07-anadir-usuario.md)               | Administradores                              |
| [08 · Dar de alta un comité local](guias/08-alta-comite.md)                  | Oficina nacional                             |
| [09 · Crear la web de un comité](guias/09-crear-web-comite.md)               | Oficina nacional                             |
| [10 · Editar la web de tu comité](guias/10-editar-web-comite.md)             | Editores de comité                           |
| [11 · Crear una página de tu comité](guias/11-pagina-comite.md)              | Editores de comité                           |
| [12 · Mostrar en iaeste.es lo de un comité](guias/12-comite-en-iaeste-es.md) | Oficina nacional                             |
| [13 · Ver y exportar contactos](guias/13-contactos.md)                       | Oficina nacional y editores de comité        |
| [14 · Enviar un correo a los contactos](guias/14-enviar-correo.md)           | Oficina nacional                             |

La referencia completa del panel, en texto, está en [`guia-marketing.md`](../guia-marketing.md).

## Cómo están hechas

- `guias/NN-nombre.md`: el texto de cada guía, en Markdown de [Marp](https://marp.app). Cada diapositiva va separada por `---`.
- `tema/iaeste.css`: el diseño de las diapositivas (letra Geist, colores de IAESTE).
- `capturas/NN-nombre/`: las capturas de cada guía. Las hace `scripts/capturas.ts` con Playwright: no se editan a mano.
- `scripts/guias/NN-nombre.ts`: el recorrido de cada guía por el panel. Entra con una cuenta, rellena los campos, guarda y hace una captura por paso, con los recuadros azules.
- `pdf/`: los PDF. Se generan a partir de lo anterior y no se suben (`pdf/` está en `.gitignore`).

Hace falta Google Chrome instalado: Playwright y Marp lo usan. El tema carga la letra de Google Fonts, así que generar los PDF necesita conexión.

## Cambiar el texto de una guía

Edita `guias/NN-nombre.md` y genera los PDF:

```sh
pnpm --filter @iaeste/guias pdf
```

Sube solo el `.md`. Una diapositiva de paso tiene esta forma:

```md
---

<!-- _header: Paso 3 -->

## Escribe el título

Escribe el **Título**. Los nombres de botones y campos van en negrita, tal como salen en el panel.

> Una nota corta, si hace falta.

![](../capturas/02-publicar-noticia/03-titulo.png)
```

Otras clases de diapositiva: `<!-- _class: ancho -->` pone la captura a todo el ancho bajo una frase, `<!-- _class: aparte -->` es una diapositiva solo de texto y `<!-- _class: portada -->` es la portada.

Cómo se escriben: una acción por paso, frases cortas que dicen qué pulsar o escribir y dónde, sin rodeos ni figuras.

## Rehacer las capturas

Cuando cambia una pantalla del panel, rehaz las capturas de las guías que la enseñan. El recorrido crea, publica y borra contenido y manda un correo de prueba, así que se hace contra una copia local con bases de datos propias. El script no empieza si:

- el CMS, la API o la web no están en `localhost`;
- alguna de las dos bases de datos no termina en `_guias`;
- `RESEND_API_KEY` tiene valor;
- el CMS o la API que responden en esos puertos usan otra base de datos (por ejemplo, porque otra copia del repositorio ya ocupa los puertos).

1. Usa una copia aparte del repositorio (por ejemplo, un `git worktree`) con su propio `.env`, o cambia temporalmente en tu `.env`:

   ```sh
   DATABASE_URL=postgres://iaeste:iaeste@localhost:5433/iaeste_app_guias
   CMS_DATABASE_URL=postgres://iaeste:iaeste@localhost:5433/iaeste_cms_guias
   CONTENT_SOURCE=cms
   RESEND_API_KEY=
   CMS_SEED_ADMIN_EMAIL=admin@example.com
   CMS_SEED_ADMIN_PASSWORD=una-clave-de-al-menos-12
   ```

   Usa el puerto de Postgres de tu `.env`. Si la copia corre a la vez que otra, cambia también los puertos (ver «Several copies at once» en [`local-development.md`](../local-development.md)).

2. Crea las bases de datos vacías, aplica las migraciones y carga el contenido de ejemplo. No las copies de otra base (`createdb -T`): el control de seguridad compara la cuenta del administrador y no distinguiría la copia del original.

   ```sh
   docker compose exec postgres createdb -U iaeste iaeste_app_guias
   docker compose exec postgres createdb -U iaeste iaeste_cms_guias
   pnpm --filter @iaeste/api db:migrate </dev/null
   pnpm --filter @iaeste/cms migrate </dev/null
   pnpm --filter @iaeste/cms seed
   ```

3. Arranca la API, el CMS y la web: `pnpm dev`.

4. Haz las capturas y genera los PDF:

   ```sh
   pnpm --filter @iaeste/guias capturas        # todas las guías
   pnpm --filter @iaeste/guias capturas 07 10  # solo algunas
   pnpm --filter @iaeste/guias pdf
   ```

Cada recorrido borra primero lo que creó la vez anterior, así que se puede repetir sin volver a cargar el contenido. Antes de las guías, el script rellena la lista de contactos a través del formulario de la web y los confirma.

Revisa los PDF antes de subir las capturas: si una pantalla ha cambiado, puede que el texto de algún paso ya no coincida.

## Añadir una guía

1. Escribe el recorrido en `scripts/guias/NN-nombre.ts`, con las funciones de `scripts/marcar.ts` (`captura`, `campo`, `abrirSelect`…), y añádelo a la lista de `scripts/guias/index.ts`.
2. Escribe `guias/NN-nombre.md` con el mismo nombre.
3. Añade la guía a la tabla de arriba.
