import { h, p, richText, ul } from "./rich-text";

/**
 * Legal texts from the old iaeste.es "Política de protección de datos" page
 * (https://iaeste.es/politica-de-proteccion-de-datos/, checked 2026-09-25),
 * which held both the data protection policy and the legal notice. The old
 * site had them in Spanish only.
 *
 * Needs legal review. The seed saves them as a draft, never published, and
 * each text opens with a visible review note. The old policy is an internal
 * statement of principles: it does not yet say what the interest form
 * collects, why, on what legal basis, for how long, who receives it, or how
 * to exercise data protection rights. Someone qualified must complete and
 * approve both texts before the form goes live.
 */

export const LEGAL_REVIEW_NOTE =
  "Pendiente de revisión legal: texto copiado de la web anterior. Debe revisarlo y aprobarlo una persona cualificada antes de publicarlo; borra este párrafo al hacerlo.";

export const legalEs = {
  privacy: {
    title: "Política de privacidad",
    body: richText(
      p(LEGAL_REVIEW_NOTE),
      p(
        "La Dirección / Órgano de Gobierno de IAESTE España (en adelante, el responsable del tratamiento) asume la máxima responsabilidad y compromiso con el establecimiento, implementación y mantenimiento de la presente Política de Protección de Datos, con el objetivo de cumplir el Reglamento (UE) 2016/679 del Parlamento Europeo y del Consejo, de 27 de abril de 2016 (Reglamento general de protección de datos), y la normativa española de protección de datos personales.",
      ),
      p(
        "Esta política descansa en el principio de responsabilidad proactiva: el responsable del tratamiento es responsable del cumplimiento del marco normativo y es capaz de demostrarlo ante las autoridades de control competentes.",
      ),
      h("h2", "Principios"),
      ul([
        "Protección de datos desde el diseño: se aplican medidas técnicas y organizativas apropiadas, como la seudonimización, para aplicar de forma efectiva principios como la minimización de datos.",
        "Protección de datos por defecto: solo se tratan los datos personales necesarios para cada fin específico.",
        "Protección durante todo el ciclo de vida de la información.",
        "Licitud, lealtad y transparencia en relación con la persona interesada.",
        "Limitación de la finalidad: los datos se recogen con fines determinados, explícitos y legítimos, y no se tratan de forma incompatible con ellos.",
        "Minimización: los datos son adecuados, pertinentes y limitados a lo necesario.",
        "Exactitud: los datos se mantienen exactos y actualizados, y se suprimen o rectifican sin dilación cuando no lo son.",
        "Limitación del plazo de conservación: los datos no se conservan más tiempo del necesario.",
        "Integridad y confidencialidad: se protegen contra el tratamiento no autorizado o ilícito y contra su pérdida, destrucción o daño accidental.",
        "Información y formación de todo el personal con acceso a los datos.",
      ]),
      h("h2", "Estadísticas de uso"),
      p(
        "Para saber qué páginas se visitan y mejorar la web, contamos las visitas con Umami, una herramienta de analítica de código abierto. Umami no usa cookies, no guarda la dirección IP y no permite identificar a nadie. Registra la página visitada, la web de procedencia, el tipo de dispositivo, el idioma del navegador, el país y algunas acciones, como pulsar un botón o enviar el formulario, sin lo que se escribe en él. Estos datos no se ceden a terceros.",
      ),
      p(
        "Esta política se comunica a todo el personal del responsable del tratamiento, que debe conocerla y aplicarla, y la revisa la Dirección / Órgano de Gobierno de IAESTE España tantas veces como sea necesario para adecuarla a la normativa vigente.",
      ),
    ),
  },
  legalNotice: {
    title: "Aviso legal",
    body: richText(
      p(LEGAL_REVIEW_NOTE),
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
