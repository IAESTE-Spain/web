import { h, p, richText, ul } from "./rich-text";

const REVIEW_NOTE =
  "Pendiente de revisión legal. Una persona cualificada debe revisar este texto, completar los puntos marcados con [CONFIRMAR: …] y aprobarlo antes de publicarlo. Al aprobarlo, borra este párrafo.";

export const legalEs = {
  privacy: {
    title: "Política de privacidad",
    body: richText(
      p(REVIEW_NOTE),
      h("h2", "Política de protección de datos"),
      p(
        "La Dirección / Órgano de Gobierno de IAESTE España (en adelante, el responsable del tratamiento) asume la máxima responsabilidad y compromiso con el establecimiento, implementación y mantenimiento de la presente Política de Protección de Datos, garantizando la mejora continua del responsable del tratamiento con el objetivo de alcanzar la excelencia en relación con el cumplimiento del Reglamento (UE) 2016/679 del Parlamento Europeo y del Consejo, de 27 de abril de 2016, relativo a la protección de las personas físicas en lo que respecta al tratamiento de datos personales y a la libre circulación de estos datos y por el que se deroga la Directiva 95/46/CE (Reglamento general de protección de datos) (DOUE L 119/1, 04-05-2016), y de la normativa española de protección de datos de carácter personal (Ley Orgánica, legislación sectorial específica y sus normas de desarrollo).",
      ),
      p(
        "La Política de Protección de Datos de IAESTE España descansa en el principio de responsabilidad proactiva, según el cual el responsable del tratamiento es responsable del cumplimiento del marco normativo y jurisprudencial que gobierna dicha Política, y es capaz de demostrarlo ante las autoridades de control competentes.",
      ),
      p(
        "En tal sentido, el responsable del tratamiento se regirá por los siguientes principios que deben servir a todo su personal como guía y marco de referencia en el tratamiento de datos personales:",
      ),
      ul([
        "Protección de datos desde el diseño: el responsable del tratamiento aplicará, tanto en el momento de determinar los medios de tratamiento como en el momento del propio tratamiento, medidas técnicas y organizativas apropiadas, como la seudonimización, concebidas para aplicar de forma efectiva los principios de protección de datos, como la minimización de datos, e integrar las garantías necesarias en el tratamiento.",
        "Protección de datos por defecto: el responsable del tratamiento aplicará las medidas técnicas y organizativas apropiadas con miras a garantizar que, por defecto, solo sean objeto de tratamiento los datos personales que sean necesarios para cada uno de los fines específicos del tratamiento.",
        "Protección de datos en el ciclo de vida de la información: las medidas que garanticen la protección de los datos personales serán aplicables durante el ciclo completo de la vida de la información.",
        "Licitud, lealtad y transparencia: los datos personales serán tratados de manera lícita, leal y transparente en relación con el interesado.",
        "Limitación de la finalidad: los datos personales serán recogidos con fines determinados, explícitos y legítimos, y no serán tratados ulteriormente de manera incompatible con dichos fines.",
        "Minimización de datos: los datos personales serán adecuados, pertinentes y limitados a lo necesario en relación con los fines para los que son tratados.",
        "Exactitud: los datos personales serán exactos y, si fuera necesario, actualizados; se adoptarán todas las medidas razonables para que se supriman o rectifiquen sin dilación los datos personales que sean inexactos con respecto a los fines para los que se tratan.",
        "Limitación del plazo de conservación: los datos personales serán mantenidos de forma que se permita la identificación de los interesados durante no más tiempo del necesario para los fines del tratamiento de los datos personales.",
        "Integridad y confidencialidad: los datos personales serán tratados de tal manera que se garantice una seguridad adecuada de los datos personales, incluida la protección contra el tratamiento no autorizado o ilícito y contra su pérdida, destrucción o daño accidental, mediante la aplicación de medidas técnicas u organizativas apropiadas.",
        "Información y formación: una de las claves para garantizar la protección de los datos personales es la formación e información que se facilite al personal involucrado en el tratamiento de los mismos. Durante el ciclo de vida de la información, todo el personal con acceso a los datos será convenientemente formado e informado acerca de sus obligaciones en relación con el cumplimiento de la normativa de protección de datos.",
      ]),
      p(
        "La Política de Protección de Datos de IAESTE España es comunicada a todo el personal del responsable del tratamiento y puesta a disposición de todas las partes interesadas.",
      ),
      p(
        "En su consecuencia, la presente Política de Protección de Datos involucra a todo el personal del responsable del tratamiento, que debe conocerla y asumirla, considerándola como propia, siendo cada miembro responsable de aplicarla y de verificar las normas de protección de datos aplicables a su actividad, así como identificar y aportar las oportunidades de mejora que considere oportunas con el objetivo de alcanzar la excelencia en relación con su cumplimiento.",
      ),
      p(
        "Esta Política será revisada por la Dirección / Órgano de Gobierno de IAESTE España, tantas veces como se considere necesario, para adecuarse, en todo momento, a las disposiciones vigentes en materia de protección de datos de carácter personal.",
      ),
      h("h2", "Datos personales que trata esta web"),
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
      h("h3", "Formularios"),
      p("Cuando envías un formulario de la web, guardamos estos datos:"),
      ul([
        "Tu nombre, tu correo electrónico y tu mensaje, si escribes uno.",
        "Si eres estudiante, tu universidad y, si los indicas, qué estudias y tu número de WhatsApp.",
        "Si nos escribes por otro motivo, el nombre de tu empresa o universidad.",
        "El idioma de la página desde la que envías el formulario.",
        "Las etiquetas de campaña utm_source, utm_medium y utm_campaign, cuando llegas desde un enlace de campaña. Son las de la primera página que visitas si aceptas las cookies, y las de la página del formulario si no.",
        "Si pides la newsletter, la fecha, la hora y la dirección IP desde la que das tu consentimiento.",
      ]),
      p(
        "Usamos estos datos para responder a tu solicitud. Si eres estudiante, la enviamos al comité local de IAESTE de la universidad que eliges. Si ningún comité cubre esa universidad, o nos escribes por otro motivo, la enviamos a la oficina nacional de IAESTE España. Las etiquetas de campaña nos dicen desde qué campaña llegó la solicitud. La fecha, la hora y la dirección IP nos permiten demostrar cuándo y desde dónde diste tu consentimiento.",
      ),
      h("h3", "Newsletter"),
      p(
        "Si marcas la casilla para recibir la newsletter, te enviamos un correo con un enlace para confirmar tu dirección. El enlace caduca a los 7 días. Solo te apuntamos a la newsletter si pulsas ese enlace. Cada correo de la newsletter lleva un enlace para darte de baja y una cabecera que permite a tu programa de correo darte de baja con un clic. La baja es gratuita y se aplica en el momento.",
      ),
      h("h3", "Estadísticas de uso"),
      p(
        "También contamos las visitas a la web para saber cómo se usa. El apartado Estadísticas de uso, más abajo, explica qué se registra.",
      ),
      h("h2", "Base legal"),
      ul([
        "Responder a los formularios: atender la solicitud que tú nos haces, como medida precontractual aplicada a petición tuya, según el artículo 6.1.b del RGPD, y el interés legítimo de IAESTE España en responder a quien se interesa por sus programas, según el artículo 6.1.f del RGPD.",
        "Enviarte la newsletter: tu consentimiento, según el artículo 6.1.a del RGPD, que das al confirmar tu correo. Puedes retirarlo en cualquier momento dándote de baja.",
        "Estadísticas de uso: el interés legítimo de IAESTE España en saber cómo se usa la web y mejorarla, según el artículo 6.1.f del RGPD.",
      ]),
      h("h2", "Quién recibe tus datos"),
      p(
        "Si eres estudiante, tu solicitud la recibe el comité local de IAESTE de la universidad que eliges. Si ningún comité cubre esa universidad, o nos escribes por otro motivo, la recibe la oficina nacional de IAESTE España.",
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
        "Contactos de los formularios y de la newsletter: hasta que te des de baja o pidas que los borremos. Revisamos los contactos cada dos años y borramos los que ya no hacen falta.",
        "Contactos que piden la newsletter y no confirman su correo: los borramos a los 30 días de caducar el enlace de confirmación.",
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
