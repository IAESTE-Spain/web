import { h, p, richText, ul } from "./rich-text";

const REVIEW_NOTE =
  "Pendiente de revisión legal. Una persona cualificada debe revisar este texto, completar los puntos marcados con [CONFIRMAR: …] y aprobarlo antes de publicarlo. Al aprobarlo, borra este párrafo.";

export const legalEs = {
  privacy: {
    title: "Política de privacidad",
    body: richText(
      p(REVIEW_NOTE),
      p(
        "Esta política explica qué datos personales trata IAESTE España en esta web, para qué los usa y qué derechos tienes. Se aplican el Reglamento (UE) 2016/679 del Parlamento Europeo y del Consejo, de 27 de abril de 2016, conocido como Reglamento general de protección de datos o RGPD, y la Ley Orgánica 3/2018, de 5 de diciembre, de Protección de Datos Personales y garantía de los derechos digitales, conocida como LOPDGDD.",
      ),
      h("h2", "Quién es el responsable"),
      p(
        "El responsable del tratamiento de tus datos es IAESTE España, con CIF V78838323.",
      ),
      ul([
        "Dirección: Universitat Politècnica de València, Edificio 8K, planta baja, ala oeste, despachos 11-13, 46022 Valencia",
        "Correo electrónico: office@iaeste.es",
        "Teléfono: 963 699 480",
        "Delegado de protección de datos: [CONFIRMAR: delegado de protección de datos, si existe]",
      ]),
      h("h2", "Qué datos tratamos y para qué"),
      h("h3", "Formulario de interés"),
      p("Cuando envías el formulario de interés, guardamos estos datos:"),
      ul([
        "Tu nombre, tu correo electrónico y tu universidad.",
        "Lo que te interesa: irte de prácticas al extranjero, unirte a un comité o fundar uno, o acoger a un estudiante en tu empresa.",
        "Qué estudias y en qué curso estás, si lo indicas.",
        "El idioma de la página desde la que envías el formulario.",
        "Las etiquetas de campaña utm_source, utm_medium y utm_campaign, cuando llegas desde un enlace de campaña. Son las de la primera página que visitas si aceptas las cookies, y las de la página del formulario si no.",
        "La fecha, la hora y la dirección IP desde la que das tu consentimiento.",
      ]),
      p(
        "Usamos estos datos para responder a tu solicitud. La enviamos al comité local de IAESTE de la universidad que eliges. Si ningún comité cubre esa universidad, la enviamos a la oficina nacional de IAESTE España. Las etiquetas de campaña nos dicen desde qué campaña llegó la solicitud. La fecha, la hora y la dirección IP nos permiten demostrar cuándo y desde dónde diste tu consentimiento.",
      ),
      h("h3", "Newsletter"),
      p(
        "Si no marcas la casilla para no recibir la newsletter, te enviamos un correo con un enlace para confirmar tu dirección. El enlace caduca a los 7 días. Solo te apuntamos a la newsletter si pulsas ese enlace. Cada correo de la newsletter lleva un enlace para darte de baja y una cabecera que permite a tu programa de correo darte de baja con un clic. La baja es gratuita y se aplica en el momento.",
      ),
      h("h3", "Estadísticas de uso"),
      p(
        "También contamos las visitas a la web para saber cómo se usa. El apartado Estadísticas de uso, más abajo, explica qué se registra.",
      ),
      h("h2", "Base legal"),
      ul([
        "Responder al formulario de interés: atender la solicitud que tú nos haces, como medida precontractual aplicada a petición tuya, según el artículo 6.1.b del RGPD, y el interés legítimo de IAESTE España en responder a quien se interesa por sus programas, según el artículo 6.1.f del RGPD.",
        "Enviarte la newsletter: tu consentimiento, según el artículo 6.1.a del RGPD, que das al confirmar tu correo. Puedes retirarlo en cualquier momento dándote de baja.",
        "Estadísticas de uso: el interés legítimo de IAESTE España en saber cómo se usa la web y mejorarla, según el artículo 6.1.f del RGPD.",
      ]),
      h("h2", "Quién recibe tus datos"),
      p(
        "Tu solicitud la recibe el comité local de IAESTE de la universidad que eliges. Si ningún comité cubre esa universidad, la recibe la oficina nacional de IAESTE España.",
      ),
      p(
        "Estos proveedores tratan datos por cuenta de IAESTE España, como encargados del tratamiento:",
      ),
      ul([
        "Resend, que envía los correos electrónicos.",
        "Hetzner Online GmbH, que aloja la web, la base de datos y el servidor de estadísticas, en un centro de datos de Falkenstein (Alemania).",
        "Joel Taylor, que gestiona por cuenta de IAESTE España el servidor de estadísticas Umami en analytics.joeltaylor.business.",
      ]),
      h("h3", "Transferencias internacionales"),
      p(
        "Resend guarda los datos en Estados Unidos: el contenido de los correos, sus registros de envío y las direcciones de destino, durante 30 días. La transferencia se hace con las cláusulas contractuales tipo de la Comisión Europea, incluidas en el contrato de encargado del tratamiento de Resend, y Resend está adherida al Marco de Privacidad de Datos UE-EE. UU. Los demás proveedores tratan los datos dentro del Espacio Económico Europeo.",
      ),
      h("h2", "Cuánto tiempo guardamos tus datos"),
      ul([
        "Contactos del formulario y de la newsletter: hasta que te des de baja o pidas que los borremos. Revisamos los contactos cada dos años y borramos los que ya no hacen falta.",
        "Contactos que no confirman su correo: los borramos a los 30 días de caducar el enlace de confirmación.",
        "Estadísticas de uso: 25 meses.",
      ]),
      h("h2", "Tus derechos"),
      p("Puedes ejercer estos derechos sobre tus datos:"),
      ul([
        "Acceso: saber qué datos tuyos tratamos y recibir una copia.",
        "Rectificación: corregir datos inexactos o incompletos.",
        "Supresión: pedir que borremos tus datos.",
        "Limitación: pedir que dejemos de usar tus datos y solo los conservemos, en los casos que prevé el RGPD.",
        "Oposición: oponerte a que tratemos tus datos por interés legítimo, como en las estadísticas de uso.",
        "Portabilidad: recibir los datos que nos diste en un formato estructurado y de uso común, o pedir que los enviemos a otra organización.",
      ]),
      p(
        "Para ejercerlos, escribe a office@iaeste.es y di qué derecho quieres ejercer. Para darte de baja de la newsletter no hace falta escribirnos. Basta con pulsar el enlace de baja de cualquier correo.",
      ),
      p(
        "Si crees que el tratamiento de tus datos no cumple la normativa, puedes presentar una reclamación ante la Agencia Española de Protección de Datos, en www.aepd.es.",
      ),
      p(
        "IAESTE España no toma decisiones sobre ti basadas solo en un tratamiento automatizado de tus datos.",
      ),
      h("h2", "Estadísticas de uso"),
      p(
        "Para saber cómo se usa la web y mejorarla, usamos Umami, una herramienta de analítica instalada en un servidor que se gestiona por cuenta de IAESTE España.",
      ),
      p(
        "Umami no usa cookies ni guarda nada en tu dispositivo. Usa tu dirección IP solo para saber desde qué país visitas la web, y no la guarda.",
      ),
      p(
        "Para distinguir tus visitas de las de otras personas, Umami calcula un valor a partir de tu dirección IP y del tipo de navegador, con una clave que cambia cada cierto tiempo. Mientras la clave no cambia, ese valor permite relacionar tus visitas entre sí. Por eso son datos seudonimizados, y el RGPD los sigue considerando datos personales.",
      ),
      p("Umami registra:"),
      ul([
        "La página que visitas y la web desde la que llegas.",
        "El tipo de dispositivo y el idioma del navegador.",
        "El país.",
        "Datos de rendimiento de la página, como lo que tarda en cargar.",
        "Algunas acciones: pulsar un botón o un enlace, abrir una pregunta, usar el buscador de comités o el selector de idioma y enviar el formulario.",
      ]),
      p(
        "No registra lo que escribes en el formulario ni lo que buscas en el buscador de comités. IAESTE España no cede estos datos a terceros, no los usa para publicidad y no los combina con los datos del formulario.",
      ),
      h("h2", "Cookies y tecnologías similares"),
      p(
        "Esta web no usa cookies de publicidad, y Umami, la herramienta de estadísticas, no usa cookies. La web usa estas:",
      ),
      ul([
        "iaeste_consent guarda si has aceptado o rechazado las cookies, para no volver a preguntarte. Dura un año. Es necesaria para recordar tu decisión y no requiere consentimiento.",
        "NEXT_LOCALE guarda el idioma que eliges cuando no coincide con el de tu navegador. Se borra al cerrar el navegador. Es una preferencia que eliges tú y no requiere consentimiento.",
        "iaeste_utm guarda las etiquetas de campaña (utm_source, utm_medium y utm_campaign) de la primera página que visitas, para saber desde qué campaña llegó tu solicitud si nos envías el formulario. Se borra al cerrar el navegador. Solo la guardamos si la aceptas.",
      ]),
      p(
        "Puedes cambiar tu decisión cuando quieras desde el enlace «Configurar cookies» del pie de página. Si rechazas las cookies, la web funciona igual.",
      ),
      p(
        "Las personas que editan la web en el gestor de contenidos reciben una cookie al iniciar sesión. Es estrictamente necesaria para que puedan entrar.",
      ),
      p("Si añadimos otras cookies, antes actualizaremos esta política."),
    ),
  },
  legalNotice: {
    title: "Aviso legal",
    body: richText(
      p(REVIEW_NOTE),
      p(
        "En cumplimiento de la Ley 34/2002, de 11 de julio, de Servicios de la Sociedad de la Información y de Comercio Electrónico (LSSI), se informa:",
      ),
      ul([
        "Denominación social: IAESTE España",
        "CIF/NIF: V78838323",
        "Actividad: asociación sin ánimo de lucro de prácticas en el extranjero para estudiantes",
        "Dirección: Universitat Politècnica de València, Edificio 8K, planta baja, ala oeste, despachos 11-13, 46022 Valencia",
        "Teléfono: 963 699 480",
        "Correo electrónico: office@iaeste.es",
        "Web: www.iaeste.es",
      ]),
      p(
        "Queda prohibida la reproducción, distribución, comunicación pública o transformación total o parcial de los contenidos de esta web sin el consentimiento expreso de IAESTE España.",
      ),
    ),
  },
};
