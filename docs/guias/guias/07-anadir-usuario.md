---
marp: true
theme: iaeste
class: paso
paginate: true
footer: Guías del panel · Añadir una persona al panel
---

<!-- _class: portada -->
<!-- _paginate: false -->

![h:150](../../../apps/web/public/brand/lockup-white.svg)

# Añadir una persona al panel

**Para:** administradores · **Tiempo:** unos 5 minutos

Solo un administrador puede crear, cambiar o quitar cuentas.

---

<!-- _header: Paso 1 -->

## Abre los usuarios

En el menú, en **Ajustes**, pulsa **Usuarios**.

![](../capturas/07-anadir-usuario/01-menu.png)

---

<!-- _class: ancho -->
<!-- _header: Paso 2 -->

## Crea la cuenta

Pulsa **Crear**, junto al título **Usuarios**.

![](../capturas/07-anadir-usuario/02-lista.png)

---

<!-- _class: ancho -->
<!-- _header: Paso 3 -->

## Escribe el correo

Escribe el **Correo electrónico** de la persona. Con él entra en el panel: no hay contraseña.

![](../capturas/07-anadir-usuario/03-correo.png)

---

<!-- _class: ancho -->
<!-- _header: Paso 4 -->

## Escribe el nombre y elige el rol

Escribe el **Nombre**. En **Rol**, elige:

- **Editor:** gestiona el contenido.
- **Administrador:** además crea y quita cuentas y borra contactos.

![](../capturas/07-anadir-usuario/04-rol.png)

---

<!-- _class: ancho -->
<!-- _header: Paso 5 -->

## Elige el comité

Si la cuenta es de un comité, elígelo en **Comité local**. Déjalo vacío para la oficina nacional.

> **Comité local** solo sale con el rol **Editor**. Con un comité, la persona solo ve y edita el contenido de ese comité.

![](../capturas/07-anadir-usuario/05-comite.png)

---

<!-- _class: ancho -->
<!-- _header: Paso 6 -->

## Guarda

Pulsa **Guardar**, arriba a la derecha.

![](../capturas/07-anadir-usuario/06-guardar.png)

---

<!-- _class: ancho -->
<!-- _header: Paso 7 -->

## Comprueba que se ha creado

Sale el aviso **Usuario se creó correctamente**, abajo a la derecha.

![](../capturas/07-anadir-usuario/07-guardado.png)

---

<!-- _class: ancho -->
<!-- _header: Paso 8 -->

## La persona recibe un correo

La cuenta sale en **Usuarios**. A la persona le llega un correo que le dice cómo entrar: con **Entrar con Google** si su correo es de Google, o con **Enviarme un enlace** en la pantalla de acceso.

> Si no le llega, dile que entre en **cms.iaeste.es/admin** y pida el enlace ella misma.

![](../capturas/07-anadir-usuario/08-lista.png)

---

<!-- _header: Quitar el acceso -->

## Quita una cuenta

Abre la cuenta. Pulsa los tres puntos junto a **Guardar** y elige **Eliminar**.

> Para cambiar el rol o el comité, abre la cuenta, cambia el campo y pulsa **Guardar**.

![](../capturas/07-anadir-usuario/09-borrar.png)

---

<!-- _class: aparte -->
<!-- _header: Agente de IA -->

## Una cuenta para un agente de IA

Un agente de IA, como Claude, puede editar el contenido del panel con una clave API, sin entrar con un correo. Puede hacer lo mismo que la cuenta de la clave, y nada más.

Dale siempre una cuenta propia con el rol **Editor**. No le des la clave de tu cuenta ni la de otro administrador.

---

<!-- _class: ancho -->
<!-- _header: Agente · Paso 1 -->

## Crea la cuenta del agente

Crea una cuenta como en los pasos 2 a 6. En **Nombre**, escribe **Agente IA**. En **Rol**, elige **Editor**. En **Correo electrónico**, escribe un correo que lea el equipo: le llega la invitación, que no hace falta aceptar.

> Deja **Comité local** vacío para que edite toda la web, o elige un comité para que solo toque el contenido de ese comité.

![](../capturas/07-anadir-usuario/10-agente.png)

---

<!-- _class: ancho -->
<!-- _header: Agente · Paso 2 -->

## Genera la clave

En la cuenta guardada, pulsa **Generar Nueva Clave API**, debajo de **Clave API**.

![](../capturas/07-anadir-usuario/11-generar.png)

---

<!-- _class: ancho -->
<!-- _header: Agente · Paso 3 -->

## Confirma

Pulsa **Generar**. La clave se guarda en ese momento: no hace falta pulsar **Guardar**.

![](../capturas/07-anadir-usuario/12-confirmar.png)

---

<!-- _class: ancho -->
<!-- _header: Agente · Paso 4 -->

## Copia la clave

Pulsa el icono de copiar, junto a **Clave API**. Guarda la clave en un gestor de contraseñas y dásela a quien vaya a conectar el agente.

> La clave solo se ve ahora. Sirve como una contraseña: no la mandes por correo ni por chat.

![](../capturas/07-anadir-usuario/13-copiar.png)

---

<!-- _class: ancho -->
<!-- _header: Agente · Cambiar o quitar la clave -->

## Cambia o quita la clave

1. Las flechas en círculo crean una clave nueva. La anterior deja de funcionar en ese momento.
2. **Revoke API key** quita la clave. El agente ya no puede entrar.

> Haz una de las dos si crees que otra persona tiene la clave.

![](../capturas/07-anadir-usuario/14-cambiar.png)

---

<!-- _class: aparte -->

## Listo

La persona ya puede entrar en **cms.iaeste.es/admin**.

Siguiente guía: **08 · Dar de alta un comité local**.
