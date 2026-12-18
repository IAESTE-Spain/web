# Guía del panel de contenidos

Esta guía es para el equipo de marketing de IAESTE Spain. Explica cómo editar la web desde el panel, sin necesitar código ni ayuda técnica para el día a día. Si algo de aquí no cuadra con lo que ves en pantalla, consulta el apartado final antes de tocar nada que no entiendas.

Para las tareas más habituales hay guías paso a paso con capturas, en PDF, en [`docs/guias`](guias/README.md).

## Índice

1. [Entrar en el panel](#1-entrar-en-el-panel)
2. [Roles: editor y administrador](#2-roles-editor-y-administrador)
3. [Cómo está organizado el panel](#3-cómo-está-organizado-el-panel)
4. [Editar las páginas fijas](#4-editar-las-páginas-fijas)
   - [Inicio](#inicio)
   - [Quiénes somos](#quiénes-somos)
   - [Estudiantes, empresas y universidades](#estudiantes-empresas-y-universidades)
   - [Participa](#participa)
   - [CoCon](#cocon)
   - [Contacto](#contacto)
   - [Textos legales](#textos-legales)
   - [Ajustes del sitio](#ajustes-del-sitio)
5. [Crear contenido](#5-crear-contenido)
   - [Noticias (blog)](#noticias-blog)
   - [Eventos](#eventos)
   - [Experiencias](#experiencias)
   - [Comités locales](#comités-locales)
   - [Preguntas frecuentes](#preguntas-frecuentes)
   - [Equipo](#equipo)
6. [Imágenes](#6-imágenes)
7. [Traducciones: español, inglés y catalán](#7-traducciones-español-inglés-y-catalán)
8. [Borradores, publicación programada, vista previa y papelera](#8-borradores-publicación-programada-vista-previa-y-papelera)
9. [Cómo llegan los cambios a la web](#9-cómo-llegan-los-cambios-a-la-web)
10. [Contactos](#10-contactos)
11. [Envíos](#11-envíos)
12. [SEO y la imagen al compartir](#12-seo-y-la-imagen-al-compartir)
13. [Dudas frecuentes y a quién escribir](#13-dudas-frecuentes-y-a-quién-escribir)
14. [Webs de los comités locales](#14-webs-de-los-comités-locales)
15. [Guía de marca](#15-guía-de-marca)

---

## 1. Entrar en el panel

El panel está en **cms.iaeste.es/admin**. No hay contraseña: si el correo de tu cuenta es de Google, pulsa **Entrar con Google**; si no, escribe tu correo, pulsa **Enviarme un enlace** y abre el enlace que te llega. El enlace caduca en 15 minutos y sirve una vez; ábrelo en el mismo navegador y entras directamente. La sesión dura 30 días. Si no tienes cuenta todavía, pídesela a un administrador: solo un administrador puede crear cuentas nuevas, desde **Ajustes → Usuarios**. Al crear tu cuenta te llega un correo que te dice cómo entrar.

## 2. Roles: editor y administrador

Cada cuenta tiene uno de estos dos roles. Un editor puede estar además ligado a un comité local:

| Rol                     | Puede                                                                                                                                                                                                |
| ----------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Editor**              | Crear y editar todo el contenido (páginas, noticias, eventos, experiencias, comités, FAQ, equipo, imágenes), preparar y enviar correos a los contactos, y ver la lista de contactos y exportarla.    |
| **Editor de un comité** | Editar la web de su comité y crear noticias, eventos, experiencias, miembros del equipo e imágenes de su comité, y ver y exportar los contactos de su comité. No ve el resto del panel (sección 14). |
| **Administrador**       | Todo lo que puede un editor, y además gestionar cuentas de usuario y borrar contactos por una solicitud de protección de datos.                                                                      |

Nadie fuera de estos dos roles puede entrar al panel. Si necesitas borrar los datos de una persona (por ejemplo, porque lo pide ella misma) y no eres administrador, pide a uno que lo haga.

Un agente de IA, como Claude, también puede editar el contenido, con una clave API en una cuenta propia de **Editor**. Hace lo mismo que esa cuenta y nada más: un agente con un comité solo toca el contenido de ese comité. Solo un administrador puede crear la clave (guía 07 de `docs/guias`).

## 3. Cómo está organizado el panel

El menú de la izquierda agrupa las secciones:

- **Páginas.** Las páginas fijas de la web (Inicio, Quiénes somos, Estudiantes, Empresas, Universidades, Participa, CoCon, Contacto, Textos legales). Cada una es un documento único: no se crean páginas nuevas de este tipo, se edita la que ya existe.
- **Contenido.** Lo que sí se crea y se borra libremente: noticias del blog, eventos, experiencias, preguntas frecuentes, equipo, etiquetas del blog e imágenes.
- **Red de comités.** Los comités locales, sus webs y sus páginas (sección 14).
- **Contactos** y **Envíos.** Dos vistas especiales, no son colecciones normales; se explican en las secciones 10 y 11.
- **Ajustes.** Ajustes del sitio (correos, redes sociales, pie de página, SEO por defecto) y usuarios.
- **Marca.** Los textos de la guía de marca de la web y los archivos que se descargan desde ella (sección 15).

Todo el panel está en español, independientemente del idioma en el que escribas el contenido.

## 4. Editar las páginas fijas

Cada página fija de la web corresponde a un documento en **Páginas**. La tabla dice qué documento editar para cada página y en qué dirección se ve en la web (en español; las versiones inglesa y catalana añaden `/en/` o `/ca/`, con la ruta traducida).

| Documento en el panel | Página en la web                                                                  |
| --------------------- | --------------------------------------------------------------------------------- |
| Inicio                | `iaeste.es`                                                                       |
| Quiénes somos         | `iaeste.es/sobre-nosotros`                                                        |
| Estudiantes           | `iaeste.es/estudiantes`                                                           |
| Empresas              | `iaeste.es/empresas`                                                              |
| Universidades         | `iaeste.es/universidades`                                                         |
| Participa             | `iaeste.es/estudiantes` (la vida en un comité y qué hacer si no hay uno)          |
| CoCon                 | `cocon.iaeste.es`                                                                 |
| Contacto              | `iaeste.es/contacto`                                                              |
| Textos legales        | `iaeste.es/privacidad`, `iaeste.es/cookies` y `iaeste.es/aviso-legal`             |
| Ajustes del sitio     | No es una página; alimenta datos que aparecen en varias páginas (ver más abajo).  |

Cada página fija está organizada en pestañas: una por sección de la página, en el mismo orden en que aparecen al desplazarte hacia abajo, más una pestaña final de **SEO** (ver la sección 12). Dentro de cada pestaña encontrarás bloques repetidos en varias páginas:

- **Cabecera**: antetítulo (opcional, un texto corto encima del título), título, subtítulo, la imagen de fondo (real, en horizontal, de al menos 2000 px de ancho) y uno o dos botones.
- **Secciones con título e introducción**: un título de sección y un párrafo introductorio, seguidos de sus propios campos (tarjetas, pasos, elementos…).
- **Cifras**: hasta 4 cifras grandes por página (por ejemplo «100+ países»). Cada cifra pide un valor y qué mide. El valor es el mismo en los dos idiomas; solo se traduce la etiqueta.
- **Llamada a la acción**: un bloque final con título, texto, un botón y opcionalmente una imagen de fondo.

### Inicio

Cabecera con dos botones y el próximo evento (solo aparece si hay eventos publicados con fecha futura), las cifras, un carrusel de experiencias destacadas (marca cada experiencia como destacada desde **Contenido → Experiencias**, no aquí), la sección «Qué es IAESTE», la vida en un comité (el texto está en **Participa**; las noticias son las dos últimas de los comités marcadas para salir también en iaeste.es), el mapa de la red de comités, el formulario para estudiantes (su título y su texto son los de la llamada a la acción) y una línea con enlaces para empresas y universidades (pestaña «para quién»).

### Quiénes somos

Cabecera sin botón principal, «Quiénes somos» (título, texto e imagen), la historia en hitos (año y qué pasó, ordenados del más antiguo al más reciente), las cifras, misión y visión, los valores, y la sección de equipo (las personas se gestionan en **Contenido → Equipo**, no aquí).

### Estudiantes, empresas y universidades

La página de Estudiantes muestra además las dos secciones de **Participa** y el formulario. Las tres páginas de audiencia comparten la misma estructura: cabecera con dos botones, ventajas, cómo funciona (pasos numerados), una sección de detalle (requisitos y condiciones, o condiciones de la empresa, o centros miembros, según la página), las cifras, preguntas frecuentes (se gestionan en **Contenido → Preguntas frecuentes**, filtradas por sección) y la llamada a la acción final. La página de Empresas añade además los logotipos de entidades patrocinadoras: sube solo los que hayan aceptado aparecer.

### Participa

No es una página propia. «Hazte voluntario» (la vida en un comité y hasta 6 tareas) sale en la página de Estudiantes, y su título y su introducción también en la portada. «Sin comité» (qué hacer si en tu universidad no hay uno) sale en la página de Estudiantes. La cabecera, el mapa y la llamada a la acción no se ven en la web.

### CoCon

Cabecera con imagen, información general, cómo llegar, programa por días y franjas horarias, talleres, equipo organizador, bienestar y normas, y cuotas.

### Contacto

Cabecera sin imagen ni botón principal, los canales de contacto (un correo por tipo de consulta: estudiantes, empresas, prensa…), el texto sobre el formulario, y los datos de la oficina nacional (dirección y coordenadas del mapa).

### Textos legales

Tres pestañas: política de privacidad, política de cookies y aviso legal, cada una con título, fecha de última actualización y el texto. Cada una es una página. Los formularios piden aceptar la política de privacidad, así que debe estar publicada antes de que ese formulario funcione en producción.

### Ajustes del sitio

No es una página, pero alimenta el pie de página y otros sitios de toda la web: los correos por tema (general, empresas, estudiantes, universidades), las redes sociales, el enlace al portal externo donde los estudiantes presentan su solicitud, el texto breve del pie de página, el nombre legal (para el aviso de copyright) y la descripción e imagen por defecto para buscadores (ver sección 12). A diferencia de las páginas, aquí **no hay borrador**: lo que guardas se publica al instante.

## 5. Crear contenido

Todo lo de esta sección está en el menú **Contenido**.

### Noticias (blog)

Título, resumen (hasta 280 caracteres, aparece en el listado y al compartir), imagen de portada, texto, etiquetas y autoría (por defecto «IAESTE Spain»). Tiene borrador, vista previa y publicación programada (sección 8).

### Eventos

Título, resumen, fecha y hora de inicio y de fin, lugar (marca «es en línea» si no hay dirección física), enlace de inscripción, qué comité lo organiza (déjalo vacío si es de la oficina nacional), imagen y texto. Los próximos eventos publicados aparecen en Inicio automáticamente. Un evento de un comité sale en la web del comité, y en iaeste.es solo si marcas **Mostrar también en iaeste.es** (sección 14).

### Experiencias

Historias en primera persona de quien ha hecho las prácticas o ha sido voluntario. El campo **Tipo**, en la barra lateral, decide dónde sale cada una: las de **Prácticas**, en la página Experiencias; las de **Voluntariado**, en la sección «Nuestros voluntarios» de la página de Estudiantes y, si son de un comité con web, en su página para unirse. Antes de publicar una, revisa la casilla **«Tenemos su permiso por escrito»**: el sistema no deja publicar una experiencia sin marcarla. Es obligatoria porque se publican el nombre, la foto y el texto de una persona real, y necesitamos su consentimiento explícito antes de que salga en la web.

Además de esa casilla, cada experiencia tiene: nombre, estudios, universidad de origen, comité local, país y ciudad de destino, empresa o institución, fechas de inicio y fin, una cita destacada (aparece en el carrusel y en las tarjetas), una foto principal, una galería opcional y el texto completo. Marca **«Destacar en la página de inicio»** si quieres que salga en el carrusel de Inicio (solo las de prácticas). Si eliges un comité local, la experiencia sale en la web de ese comité, y en iaeste.es solo si marcas **Mostrar también en iaeste.es** (sección 14).

El país de destino coloca la experiencia en el mapa del mundo de la página Experiencias. Cada país con alguna historia sale coloreado. El mapa se puede acercar y mover, y la lista de debajo muestra solo las historias de los países que quedan a la vista. Cuantas más historias de prácticas fuera de Europa, más países se encienden, así que vale la pena pedírselas a quien vuelve de América, Asia o África.

### Comités locales

Cada comité tiene nombre, ciudad, comunidad autónoma, año de fundación (opcional), sus universidades, un correo y web de contacto, redes sociales, una presentación breve (opcional) y las coordenadas de su campus principal para el mapa. Las universidades salen en el formulario de interés, y los contactos de esas universidades llegan al correo del comité (sección 10). Por eso cada universidad solo puede estar en un comité: si añades una que ya está en otro, por nombre o por siglas, el panel no te deja guardar y te dice en cuál está. Para sacar las coordenadas en Google Maps: clic derecho sobre el punto en el mapa y pulsa las coordenadas que aparecen arriba para copiarlas; la primera cifra es la latitud.

La casilla **«Activo»** decide si el comité aparece en el mapa y en el formulario de interés. Desmárcala para ocultarlo temporalmente sin borrarlo, por ejemplo si un comité deja de estar operativo una temporada.

El logo de cada comité se hace en el generador de logos (`/marca/generador-de-logos`), escribiendo su nombre. El certificado de reconocimiento lleva además el logo del comité en el formato oficial, que no sale del panel (sección 15): si das de alta un comité o le cambias el nombre, pide a quien mantiene la web que lo dibuje.

### Preguntas frecuentes

Pregunta, sección (estudiantes, empresas, universidades o general) y respuesta. Puedes arrastrar las filas del listado para cambiar el orden en que aparecen en la web dentro de cada sección.

### Equipo

Nombre, cargo, foto y LinkedIn, para la sección de equipo de «Quiénes somos». También se puede arrastrar para reordenar.

## 6. Imágenes

Todas las imágenes se suben desde **Contenido → Imágenes**, o directamente desde el campo de imagen de cualquier documento. Cada imagen pide:

- **Texto alternativo** (obligatorio): describe lo que se ve, para quien no puede ver la imagen. Por ejemplo, «Cinco estudiantes en un laboratorio de Múnich». No lo dejes genérico ni vacío.
- **Pie de foto** (opcional): el texto que puede mostrarse bajo la imagen.
- **Autoría o licencia** (opcional pero recomendado): quién hizo la foto o con qué permiso se usa. Necesario siempre que la foto no sea vuestra.

Usa fotos propias o con permiso de uso explícito. No se deben enlazar fotos de banco de imágenes directamente desde su web.

Tamaños recomendados según el uso: al menos 2000 px de ancho para las imágenes de cabecera de página, y al menos 1200–1600 px de ancho para portadas de noticias, fotos de eventos y de experiencias. El sistema genera automáticamente versiones más pequeñas para las miniaturas, así que no hace falta recortar antes de subir. Sí conviene subir en horizontal cuando la imagen va de fondo de una cabecera.

## 7. Traducciones: español, inglés y catalán

El español es el idioma de referencia. Cada campo de texto marcado como traducible tiene una versión en español, otra en inglés y otra en catalán, campo por campo, no documento por documento. Mientras un campo no tenga su versión en inglés o en catalán, la web en ese idioma muestra automáticamente el texto en español para ese campo concreto, hasta que lo traduzcas.

Para escribir o revisar una traducción: cambia el selector de idioma del panel (normalmente arriba, junto al título del documento) a **English** o **Català**, y edita los mismos campos otra vez, ahora en ese idioma. Los campos que no son de texto (imágenes, fechas, coordenadas, casillas) son los mismos en todos los idiomas; solo el texto se traduce.

Para comprobar qué falta traducir sin tener que repasar todos los campos, mira el panel lateral **«Textos por idioma»** de cada documento: enumera, para cada idioma, qué campos importantes de esa página o entrada siguen vacíos.

Para ver cómo queda una traducción en la web real, añade `/en/` o `/ca/` a la dirección, detrás de `iaeste.es`; la ruta también se traduce, por ejemplo `iaeste.es/en/students` o `iaeste.es/ca/estudiants` en vez de `iaeste.es/estudiantes`. También puedes usar el botón de vista previa (sección 8) y cambiar de idioma desde ahí. El selector de idioma de la cabecera de la web lleva a la misma página en el otro idioma.

## 8. Borradores, publicación programada, vista previa y papelera

No todo el contenido funciona igual: depende de qué se edita.

**Con borrador** (páginas fijas, webs de comités, noticias, eventos, experiencias): al guardar, el cambio queda como borrador hasta que pulsas **publicar**. Mientras tanto la web sigue mostrando la última versión publicada. El panel guarda tu progreso automáticamente cada pocos segundos mientras escribes, así que no se pierde nada si cierras sin publicar.

**Publicación programada** (solo noticias, eventos y experiencias, no en las páginas fijas): en vez de publicar ya, puedes programar la publicación para una fecha y hora futuras. El sistema la publica sola cuando llega el momento, sin que tengas que volver a entrar.

**Sin borrador** (comités, preguntas frecuentes, equipo, imágenes, ajustes del sitio): lo que guardas se publica al instante, no hay paso de revisión previo.

**Vista previa.** En los documentos con borrador hay un botón que abre la página tal como quedará, con los cambios sin publicar, en la web real. Así puedes revisarla antes de que la vea el público. Úsala siempre antes de publicar un cambio grande.

**Papelera.** Comités, noticias, eventos, experiencias, preguntas frecuentes, equipo e imágenes tienen papelera; las páginas fijas y los ajustes no. Cualquier editor puede mover un documento a la papelera en vez de borrarlo directamente, lo que lo retira de la web pero permite recuperarlo. Vaciar la papelera o borrar un documento sin pasar por ella es cosa de un administrador.

## 9. Cómo llegan los cambios a la web

En cuanto publicas un cambio (o lo guardas, si el documento no tiene borrador), la web se actualiza sola en cuestión de segundos. No hace falta avisar a nadie, no hay que «subir» nada aparte, y no hay ningún despliegue que esperar: el panel avisa directamente a la web de qué ha cambiado.

## 10. Contactos

**Contactos** es la lista de todas las personas que han rellenado un formulario de la web (estudiantes, empresas, universidades o cualquier otra consulta). Cada fila muestra su nombre, correo, newsletter (no suscrito, pendiente de confirmar, confirmado o dado de baja), interés, universidad u organización, comité, titulación, WhatsApp y fecha de alta. Si alguien escribió un mensaje, está en su ficha.

**A quién llega cada contacto.** El formulario de estudiantes pregunta la universidad: se elige de la lista de universidades de los comités activos o, con «Otra universidad», se escribe. Si la universidad es de un comité, el aviso del nuevo contacto llega al correo de ese comité y no a la oficina nacional. Si no es de ningún comité, o el comité no tiene correo, llega a la oficina nacional. Los mensajes de empresas y universidades llegan siempre a la oficina nacional. El comité de cada contacto se decide cuando rellena el formulario: si después se añade una universidad a un comité, los contactos anteriores no cambian.

Solo los contactos **confirmados** reciben envíos: han abierto el enlace de confirmación que reciben por correo al rellenar el formulario y han pulsado el botón de la página, es decir, han dado consentimiento explícito. Ese correo solo lo recibe quien marca «Quiero recibir la newsletter de IAESTE». Los demás quedan como «No suscrito», y su comité o la oficina nacional reciben igualmente sus datos. Si alguien que ya estaba en la lista vuelve a rellenar el formulario sin marcarla, su contacto no cambia y el aviso llega con los datos nuevos.

**Filtros.** Puedes filtrar por newsletter, interés, comité (o «Sin comité»), universidad, titulación, curso, idioma, un texto de búsqueda libre (nombre o correo) y un rango de fechas de alta. Los filtros se combinan entre sí.

**Exportar CSV.** Con el botón «Exportar CSV» descargas la lista tal como está filtrada en ese momento, en un archivo que Excel abre sin problemas de acentos (hasta 50.000 filas).

**Quién se une.** Cuando alguien entra en un comité, abre su ficha y pulsa «Se ha unido al comité». Lo puede hacer también el propio comité con sus contactos.

**Contactos por mes.** Debajo de la lista, la oficina nacional ve cuántas personas escriben cada mes: estudiantes con comité, estudiantes sin comité, empresas y cuántas de ellas se han unido.

**Saber de dónde vienen.** En las redes y en los carteles, usa un enlace propio por comité y por sitio, para saber cuál funciona. Por ejemplo, el de la biografía de Instagram de Lleida es `https://iaeste.es/estudiantes?utm_source=instagram&utm_medium=social&utm_campaign=lleida#info` y el del QR de sus carteles `https://iaeste.es/estudiantes?utm_source=cartel&utm_medium=qr&utm_campaign=lleida#info`. Cambia solo `lleida` por tu comité y `instagram` por la red, siempre en minúsculas y sin acentos. Los tres valores aparecen en la ficha de cada contacto y en el CSV, y en el informe UTM de Umami.

**Universidades sin comité.** Al final de la lista hay un panel con las universidades de los contactos que no tenían comité cuando rellenaron el formulario. Sirve para decidir dónde tiene sentido abrir el siguiente comité: cuantas más personas confirmadas tenga una universidad sin cubrir, más urgente es.

**Borrar un contacto por una solicitud de protección de datos.** Dentro de la ficha de cada persona hay un botón para borrar sus datos por completo (el contacto y su historial de envíos). Solo lo puede usar un administrador; un editor lo ve desactivado. Úsalo únicamente cuando alguien pida que borréis sus datos: no tiene deshacer.

## 11. Envíos

**Envíos** es donde se preparan y mandan los correos a los contactos confirmados. Cada envío pasa por estos pasos:

1. **Escribir el mensaje.** Asunto y texto en markdown (`**negrita**`, `*cursiva*`, `[enlace](https://…)`, listas con `-`; un salto de línea se respeta tal cual). Puedes usar `{{name}}` y `{{university}}` para que cada persona reciba el mensaje con su propio nombre y universidad. Cualquier otro `{{...}}` da un error al guardar, así que solo se pueden usar esos dos.
2. **Elegir a quién llega.** Los mismos filtros que en Contactos (interés, comité, universidad, titulación, curso, idioma, búsqueda, fechas), pero siempre limitado a contactos confirmados: no hace falta filtrar por newsletter porque los demás nunca reciben envíos. Sin ningún filtro, llega a todos los confirmados. El panel muestra en todo momento a cuántas personas llegará con los filtros actuales.
3. **Guardar como borrador.** El envío se guarda para retomarlo más tarde; nada se manda todavía.
4. **Vista previa.** Un panel al lado muestra cómo quedará el correo, con datos de ejemplo en los huecos de `{{...}}`. Puedes cambiar el idioma del pie de página entre español, inglés y catalán para revisarlos: cada persona recibe el correo en el suyo propio.
5. **Enviarme una prueba.** Manda una copia a tu propio correo, con «[Prueba]» delante del asunto, para verlo tal cual llega a una bandeja de entrada real antes de mandarlo a nadie más.
6. **Enviar.** Pide una confirmación explícita que muestra el número exacto de personas que lo recibirán en ese momento. Ese número puede haber cambiado desde que abriste el envío, por ejemplo si alguien se dio de baja mientras tanto. El sistema vuelve a comprobarlo justo antes de mandar y avisa si ha cambiado, en vez de mandarlo al número antiguo. Tampoco manda un borrador guardado con un filtro o un `{{...}}` que ya no existe, como la ciudad: te avisa, y basta con revisar los destinatarios y el texto, guardar y volver a enviar.

Una vez enviado, un envío no se puede editar ni deshacer. La página del envío enviado muestra un resumen (cuántos se mandaron, cuántos fallaron, cuántos se omitieron porque la persona se dio de baja justo antes) y el registro fila por fila, con el motivo del error cuando lo hay. Si un envío se detiene a medias por un error, se puede reanudar: solo se manda a quien todavía no lo ha recibido, nunca dos veces a la misma persona.

**Bajas.** Todos los correos incluyen un enlace de baja obligatorio por ley. Una persona dada de baja no recibe más envíos hasta que vuelva a rellenar el formulario por su cuenta, y eso cuenta como un consentimiento nuevo.

**Buenas prácticas:**

- Solo llega a quien ha confirmado su correo voluntariamente; no hay forma de saltarse eso desde el panel, y así debe seguir.
- Cuida la frecuencia: varios envíos seguidos en pocos días cansan a la lista y suben las bajas. Agrupa novedades en vez de mandar una por una.
- No hay botón para reenviar un envío ya mandado, y no conviene crear uno casi idéntico para el mismo público en poco tiempo. Si hace falta corregir algo importante, valora si merece la pena un correo aparte explicando la corrección, en vez de repetir el mismo mensaje.

## 12. SEO y la imagen al compartir

Cada página fija y cada noticia, evento o experiencia tiene una pestaña o sección **SEO** con tres campos opcionales: un título para buscadores (hasta 70 caracteres, aunque solo los primeros 60 se ven siempre completos), una descripción para buscadores (hasta 200 caracteres, lo ideal son 120–160) y una imagen al compartir, que sustituye a la que se genera automáticamente cuando alguien comparte el enlace en WhatsApp, LinkedIn, etc.

Si dejas estos campos vacíos, la web usa automáticamente el título, el resumen y la imagen de la propia página o entrada; y si tampoco hay eso, cae en la descripción e imagen por defecto de **Ajustes del sitio → SEO por defecto**. En la práctica, solo hace falta rellenar el SEO a mano cuando quieres un texto distinto al de la propia página para buscadores, o una imagen concreta al compartir.

## 13. Dudas frecuentes y a quién escribir

**He guardado un cambio y no lo veo en la web.** Comprueba que lo has publicado, no solo guardado como borrador (sección 8). Si es una página con borrador y ya está publicada, espera unos segundos y recarga con fuerza (`Ctrl+Shift+R` o `Cmd+Shift+R`) por si el navegador está mostrando una copia guardada.

**No encuentro dónde editar tal texto.** Repasa la tabla de la sección 4: cada página fija tiene una estructura de pestañas y secciones fija, no se pueden añadir bloques nuevos desde el panel. Si de verdad falta un sitio donde poner algo, es un cambio de diseño, no de contenido: pídelo al equipo técnico.

**No puedo publicar una experiencia.** Revisa que la casilla «Tenemos su permiso por escrito» esté marcada; sin ella el sistema no deja publicar, por diseño.

**No me deja borrar un contacto ni ver el botón activo.** Solo los administradores pueden borrar contactos, por protección de datos. Pide a un administrador que lo haga si te llega una solicitud.

**El número de destinatarios de un envío ha cambiado justo antes de mandarlo.** Es normal: alguien puede haberse dado de baja entre que abriste el envío y que lo confirmaste. El sistema siempre manda al número real en el momento de enviar, nunca a uno desactualizado.

**Algo no encaja con lo que dice esta guía.** El panel puede cambiar con el tiempo; si una pantalla no se parece a lo descrito aquí, o si necesitas algo que el panel no permite hacer (una sección nueva, un tipo de contenido nuevo, cambiar cómo funciona un envío), contacta con el equipo técnico en vez de buscar un atajo dentro del panel.

## 14. Webs de los comités locales

Cada comité local puede tener su propia web, por ejemplo **lleida.iaeste.es**. Tiene su portada, su página de quiénes somos, su página para unirse, las páginas propias que cree el comité y sus propias noticias, eventos, experiencias y equipo. Las páginas de estudiantes, empresas, universidades, contacto y preguntas frecuentes son las de la web nacional.

### Para la oficina nacional

1. En **Red de comités → Webs de comités**, crea una web y elige el comité en la barra lateral. Cada comité tiene una sola web.
2. Pide a un administrador la cuenta del comité en **Ajustes → Usuarios**, con el rol **Editor** y el comité en **Comité local**.
3. Cuando los textos estén listos, marca **Web activada** y publica. Desde ese momento la web se ve en la dirección del comité. Para retirarla sin borrarla, desmarca la casilla y vuelve a publicar.

**Logo del comité.** Lo sube la oficina nacional en **Red de comités → Comités locales**, en la ficha del comité: una versión para fondos oscuros (blanca, la de la cabecera y el pie de su web), otra para fondos claros (azul marino) y el icono cuadrado de la pestaña del navegador, mejor en PNG con fondo transparente.

**Qué sale también en iaeste.es.** Las noticias, eventos y experiencias de un comité salen solo en su web. Para que uno salga también en iaeste.es, ábrelo y marca **Mostrar también en iaeste.es** en la barra lateral, que aparece cuando el documento tiene comité. Si el comité aún no tiene web, lo que no tenga la casilla marcada no sale en ningún sitio. El equipo de un comité sale solo en su web.

### Para los editores de un comité

**Entrar.** El panel es el mismo, **cms.iaeste.es/admin**. Entra con la cuenta que te ha dado la oficina nacional.

**Qué ves.** Solo lo de tu comité. En **Red de comités** están tu web, tus páginas y la ficha de tu comité, donde puedes cambiar la presentación, las universidades, el correo, la web y las redes. En **Contenido** están las noticias, eventos, experiencias, miembros del equipo e imágenes de tu comité. Todo lo que crees queda a nombre de tu comité sin que tengas que elegirlo. En **Comunicación → Contactos** están las personas de las universidades de tu comité que han rellenado el formulario de interés y las empresas que os han escrito desde el formulario para empresas de tu web: puedes ver su ficha y exportarlas a CSV, pero no borrarlas (si alguien pide que borremos sus datos, avisa a la oficina nacional). Las páginas nacionales, los ajustes, las preguntas frecuentes, los contactos de otros comités y los envíos no aparecen.

**Editar tu web.** Abre tu web en **Webs de comités**. Tiene una pestaña por página (**Inicio**, **Quiénes somos** y **Únete**), más la de **SEO** (sección 12). Cada pestaña tiene la cabecera y debajo sus **Secciones**: añade las que quieras, quita las que sobren y ordénalas arrastrándolas. Una web nueva ya trae las secciones habituales de cada página.

- **Las que se rellenan solas:** próximos eventos, últimas noticias, experiencias, equipo, contacto del comité, formulario para estudiantes y formulario para empresas. Muestran lo que hay en **Contenido** y en la ficha de tu comité; si dejas el título vacío, la web pone el suyo. Las personas del equipo se añaden en **Contenido → Equipo**.
- **Las que escribes tú:** cifras (hasta cuatro), cómo funciona el intercambio, tarjetas, texto e imagen, carrusel de fotos (de 2 a 12), logos, cita, preguntas frecuentes (hasta 15) y llamada a la acción.
- **Los formularios.** El de estudiantes es el mismo que el de iaeste.es, con tu universidad ya elegida. El de empresas pide empresa y mensaje, y lo que llega va al correo de tu comité. Los campos no se cambian; el título y la introducción sí. Con un formulario en la página, la cabecera muestra un botón que baja hasta él.
- **Diseño.** En texto e imagen eliges si la imagen va a la izquierda o a la derecha, y en texto e imagen, carrusel y cita, fondo claro o azul marino. Los logos van siempre sobre fondo claro. Los colores, letras y tamaños los pone la web.
- Cada página admite un solo formulario de cada tipo y un solo bloque de cifras.

**Qué páginas hacer.** La web de Lleida es el modelo. Además de inicio, quiénes somos y únete, tiene dos páginas propias en el menú: **Estudiantes** (cómo funciona, requisitos, calendario del comité, preguntas frecuentes y el formulario para estudiantes) y **Empresas** (por qué acoger, condiciones, cómo participar, una cita de una empresa, preguntas frecuentes y el formulario para empresas).

**Páginas propias.** En **Red de comités → Páginas de comités** crea una página con su título, su cabecera y sus secciones, igual que en tu web. La dirección se genera a partir del título en cada idioma; no puede coincidir con la de una página de la web (empresas, blog, contacto…) ni con la de otra página de tu comité, en ningún idioma, aunque esa página esté en la papelera. Para ponerla en el menú, elígela en **Páginas en el menú**, en la barra lateral de tu web: caben dos, en el orden en que las dejes. Todas las páginas publicadas salen en el pie de la web.

**Publicar.** Funciona como en el resto del panel (sección 8). El panel guarda tus cambios como borrador y la web cambia cuando pulsas **Publicar**. Antes de publicar, revisa los cambios con **Vista previa**, que se abre en la dirección de tu comité, igual que la de tus noticias, eventos y experiencias. Lo que publicas sale en la web de tu comité; si algo sale también en iaeste.es lo decide la oficina nacional. Activar la web, desactivarla o moverla a la papelera también es cosa suya.

## 15. Guía de marca

La guía de marca (`iaeste.es/marca`) explica cómo se ve y cómo escribe la web, para que lo que se publica en ella y en redes encaje con el resto. Desde ella se llega a tres herramientas, las publicaciones para redes, el generador de logos (para comités, grupos de trabajo y proyectos) y los certificados, y a la página de logos. Está en el menú **Marca** y solo la ven los editores de la oficina nacional y los administradores.

**Guía de marca** guarda todos los textos, ordenados en pestañas como la página: portada, logo, color y letra, componentes, tono y web, fotos y redes, y la cabecera de cada herramienta. Tiene borrador, vista previa y versiones, como las páginas fijas. Lo que no se cambia aquí son los valores de los colores, los ejemplos en vivo de los componentes y los logos, que están en el código. En **Colores** y **Componentes** se elige de una lista qué color o qué ejemplo acompaña a cada texto.

**Archivos de marca** son las fotos, las portadas de perfil y los documentos que se descargan desde la guía. Cada archivo lleva título, una descripción corta, dónde aparece (fotos, redes sociales o «Más archivos») y la casilla **«El archivo tiene texto en inglés»** cuando corresponda. Para un PDF elige también una imagen de vista previa; las imágenes se previsualizan solas. Arrastra las filas para cambiar el orden. La sección «Más archivos» solo aparece en la guía cuando tiene alguno.

Los logos de IAESTE España y de IAESTE internacional no están en el panel, porque usan la letra del logo, que tiene licencia. El de cada comité se hace en el generador de logos. El certificado lleva el logo del comité en el formato oficial, que se dibuja con un script a partir de los archivos oficiales y de la lista de comités del código. Para un comité nuevo o que cambia de nombre, pide a quien mantiene la web que añada el comité a `packages/content-seed/src/committees.ts` y vuelva a ejecutar `apps/web/scripts/build-committee-logos.ts`.
