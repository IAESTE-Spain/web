/**
 * The brand guide at /marca, in the shape of the CMS global `brand`. The
 * guide is about iaeste.es: how the site looks and writes, so that what
 * editors publish on it and around it matches.
 */

export interface BrandNote {
  title: string;
  body: string;
}

export interface BrandTool extends BrandNote {
  cta: string;
}

/** The palette tokens the guide shows; their values live in the site's theme. */
export const brandSwatchTokens = [
  "navy",
  "blue",
  "blueStrong",
  "blueSecondary",
  "sky",
  "paper",
  "line",
  "grey",
  "ink",
] as const;
export type BrandSwatchToken = (typeof brandSwatchTokens)[number];

export interface BrandCopy {
  hero: { eyebrow: string; heading: string; lead: string };
  tools: {
    posts: BrandTool;
    generator: BrandTool;
    certificate: BrandTool;
    covers: BrandTool;
  };
  logo: {
    heading: string;
    lead: string;
    /** The button to the logos page. */
    cta: string;
    horizontal: BrandNote;
    vertical: BrandNote;
    rules: BrandNote[];
    dontsHeading: string;
    donts: { text: string }[];
  };
  colour: {
    heading: string;
    lead: string;
    swatches: { token: BrandSwatchToken; name: string; use: string }[];
    gradientsHeading: string;
    gradientsBody: string;
  };
  type: {
    heading: string;
    lead: string;
    typeface: BrandNote;
    futura: BrandNote;
    sentenceCase: BrandNote;
    sample: string;
  };
  voice: {
    heading: string;
    lead: string;
    rules: { text: string }[];
    before: string;
    after: string;
  };
  web: { heading: string; lead: string; rules: BrandNote[] };
  photos: {
    heading: string;
    lead: string;
    rules: { text: string }[];
    filesHeading: string;
    filesBody: string;
  };
  social: {
    heading: string;
    lead: string;
    feed: BrandNote;
    story: BrandNote;
    tagging: BrandNote;
    alt: BrandNote;
    coversHeading: string;
    coversBody: string;
  };
  documents: { heading: string; lead: string };
  logosPage: { heading: string; lead: string; note: string };
  generatorPage: { heading: string; lead: string };
  postsPage: { heading: string; lead: string; captionTip: string };
  certificatePage: { heading: string; lead: string };
  coversPage: { heading: string; lead: string };
}

export const brandEs: BrandCopy = {
  hero: {
    eyebrow: "Marca",
    heading: "La marca de iaeste.es",
    lead: "Cómo se ve y cómo escribe la web de IAESTE España, para que lo que publicas en ella y en redes encaje con el resto. Es para quien edita la web, en la oficina nacional o en un comité local.",
  },
  tools: {
    posts: {
      title: "Publicaciones para redes",
      body: "Un post o una historia de Instagram a partir de una experiencia, un testimonio, una oferta o un evento de la web, o con tu propia foto y tu texto.",
      cta: "Crear publicación",
    },
    generator: {
      title: "Generador de logos",
      body: "El logo de tu comité, de un grupo de trabajo o de un proyecto. Escribe el nombre y descárgalo en SVG o PNG.",
      cta: "Crear logo",
    },
    certificate: {
      title: "Certificados",
      body: "Un certificado de reconocimiento para voluntarios, ponentes o asistentes, listo para guardar en PDF.",
      cta: "Crear certificado",
    },
    covers: {
      title: "Portadas de perfil",
      body: "La portada de LinkedIn, Facebook, YouTube o X del comité, con vuestra foto, vuestro logo y vuestro texto.",
      cta: "Crear portada",
    },
  },
  logo: {
    heading: "Logo",
    lead: "El logo de la web junta el emblema de IAESTE, la palabra IAESTE y el país o el comité. Es de IAESTE internacional y no se redibuja: usa siempre los archivos de la página de logos o el generador de logos.",
    cta: "Ver logos",
    horizontal: {
      title: "Horizontal",
      body: "El de la cabecera y el pie de la web. Úsalo en todo lo que sea más ancho que alto: portadas, firmas de correo y presentaciones.",
    },
    vertical: {
      title: "Vertical",
      body: "Para formatos cuadrados o altos, como la foto de perfil de una red social, un cartel o un roll-up.",
    },
    rules: [
      {
        title: "Espacio libre",
        body: "Deja alrededor del logo un margen igual a la altura de la I de IAESTE. Ahí no entra ningún texto ni imagen.",
      },
      {
        title: "Tamaño mínimo",
        body: "En pantalla, 120 px de ancho el horizontal y 80 px el vertical. En papel, 30 mm y 20 mm. Más pequeño, el emblema se convierte en una mancha.",
      },
      {
        title: "Fondos",
        body: "Azul marino sobre fondo claro. Blanco sobre azul marino o sobre una foto oscura. Si la foto tiene mucho detalle donde iría el logo, cambia el logo de sitio.",
      },
    ],
    dontsHeading: "Lo que no hacemos",
    donts: [
      { text: "Ponerlo en un color que no sea azul marino, negro o blanco." },
      { text: "Estirarlo, girarlo o recortarlo." },
      { text: "Añadirle sombras, contornos o degradados." },
      {
        text: "Escribir el nombre del comité con otra letra o montar un logo propio. Para el de tu comité, usa el generador de logos.",
      },
      { text: "Ponerlo encima de la parte con más detalle de una foto." },
    ],
  },
  colour: {
    heading: "Color",
    lead: "La web usa la paleta oficial de IAESTE y nada más. El azul marino es la base, el azul es para lo que se pulsa y el celeste para los acentos. Úsalos igual fuera de la web para que se reconozca.",
    swatches: [
      {
        token: "navy",
        name: "Azul marino",
        use: "Logo, titulares, cabeceras y pie de la web.",
      },
      { token: "blue", name: "Azul", use: "Botones y enlaces." },
      {
        token: "blueStrong",
        name: "Azul intenso",
        use: "Botones al pasar el ratón y texto azul sobre blanco.",
      },
      {
        token: "blueSecondary",
        name: "Azul secundario",
        use: "Gráficos e iconos junto al azul.",
      },
      {
        token: "sky",
        name: "Celeste",
        use: "Acentos sobre azul marino, como los antetítulos de las cabeceras.",
      },
      { token: "paper", name: "Papel", use: "Fondo de las secciones claras." },
      { token: "line", name: "Gris claro", use: "Bordes y separadores." },
      { token: "grey", name: "Gris", use: "Texto secundario sobre blanco." },
      { token: "ink", name: "Tinta", use: "Texto principal." },
    ],
    gradientsHeading: "Degradados de las ofertas",
    gradientsBody:
      "IAESTE usa dos degradados para las ofertas de prácticas. En la web y en redes van solo ahí, para que una oferta se reconozca de un vistazo.",
  },
  type: {
    heading: "Letra",
    lead: "La web usa una sola familia, Jost. Futura, la de IAESTE, se queda en el logo.",
    typeface: {
      title: "Jost",
      body: "La letra de toda la web, dibujada a partir de Futura. Úsala también en publicaciones, presentaciones y documentos. La frase de portada en media (500), títulos en seminegrita (600), texto en regular (400) o fina (300) para la entradilla y botones en negrita (700). Es gratuita y se descarga de Google Fonts.",
    },
    futura: {
      title: "Futura",
      body: "Es la letra de IAESTE y la del logo. Es de pago, por eso la web usa Jost. No te hace falta: los nombres de los comités ya van dibujados en los archivos de logos.",
    },
    sentenceCase: {
      title: "Mayúscula solo al principio",
      body: "Títulos, botones y etiquetas se escriben como una frase normal, también en el panel. Nunca todo en mayúsculas: en pantalla se lee como un grito y cuesta más de leer.",
    },
    sample: "Prácticas remuneradas en más de 80 países",
  },
  voice: {
    heading: "Tono",
    lead: "La web habla como un estudiante que ya ha hecho las prácticas y se lo cuenta a otro. Directo, concreto y sin vender humo. Escribe igual las noticias, los eventos y las experiencias.",
    rules: [
      {
        text: "De tú a los estudiantes. A las empresas, de vosotros o por su nombre.",
      },
      {
        text: "El dato antes que el adjetivo. «Ocho semanas en un laboratorio de Múnich» dice más que «una experiencia increíble».",
      },
      {
        text: "Palabras de todos los días. Usar, ayudar, muchos. No potenciar, facilitar ni numerosos.",
      },
      {
        text: "Sin superlativos ni emojis en fila. Como mucho, una exclamación por texto.",
      },
      {
        text: "IAESTE España en castellano, IAESTE Espanya en catalán, IAESTE Spain en inglés. Comité local, no delegación.",
      },
      {
        text: "Primero en castellano. La versión en catalán o en inglés dice lo mismo, no un resumen.",
      },
    ],
    before: "¡¡Vive una experiencia ÚNICA e INOLVIDABLE con IAESTE!! 🌍✈️🔥",
    after:
      "Marta pasó doce semanas diseñando turbinas en Hamburgo. Las ofertas para el verano que viene abren en noviembre.",
  },
  web: {
    heading: "En la web",
    lead: "Lo que rellenas en el panel sale en varios sitios a la vez: el listado, la página, Google y la vista previa al compartir un enlace. Estas pautas hacen que se vea bien en todos.",
    rules: [
      {
        title: "Títulos",
        body: "Di qué pasa en menos de 70 caracteres, sin punto final. Es lo que se lee en Google y en WhatsApp.",
      },
      {
        title: "Resúmenes",
        body: "Una o dos frases que se entiendan sin el título. Salen en el listado y al compartir el enlace.",
      },
      {
        title: "Imágenes de portada",
        body: "En horizontal y de al menos 2000 px de ancho. Marca el punto de interés al subirla para que el recorte no corte caras.",
      },
      {
        title: "Texto alternativo",
        body: "Cada imagen lleva una frase que describe lo que se ve. Lo usan quienes no pueden verla y Google.",
      },
      {
        title: "Enlaces",
        body: "Un enlace dice adónde lleva: «Consulta las ofertas», no «haz clic aquí». En redes, enlaza a la página de la web, no a un PDF.",
      },
      {
        title: "Idiomas",
        body: "Lo que no traduces se ve en castellano en las versiones en inglés y catalán. Mejor eso que una traducción automática sin revisar.",
      },
    ],
  },
  photos: {
    heading: "Fotos",
    lead: "Las mejores fotos de la web son las de nuestros estudiantes y comités. Una foto real con el móvil gana a una de banco de imágenes.",
    rules: [
      {
        text: "Personas haciendo algo: en el laboratorio, en la obra, en una excursión del comité. Mejor que paisajes vacíos.",
      },
      {
        text: "Antes de publicar la cara o la historia de alguien, pide su permiso por escrito. Un mensaje o un correo vale. El panel no deja publicar una experiencia sin marcarlo.",
      },
      {
        text: "Para redes, pide las fotos en vertical y con aire arriba y abajo para el texto. Para la web, en horizontal.",
      },
      {
        text: "Si no hay foto propia, usa Pexels, que es gratis y no pide atribución. Evita las fotos de gente posando en una oficina.",
      },
      {
        text: "Si la foto es de otra persona, pon su nombre en el campo de autoría de la imagen.",
      },
    ],
    filesHeading: "Fotos de IAESTE",
    filesBody:
      "Para cuando no tengas una foto propia. La versión en azul marino aguanta texto blanco encima.",
  },
  social: {
    heading: "Redes sociales",
    lead: "Lo que publicamos en redes lleva a la web, así que se tiene que ver como ella. Instagram es donde nos encuentran los estudiantes, y las plantillas están hechas para Instagram. Sirven igual para LinkedIn y WhatsApp.",
    feed: {
      title: "Post",
      body: "1080 × 1350 px, vertical 4:5. Ocupa más pantalla que un post cuadrado.",
    },
    story: {
      title: "Historia",
      body: "1080 × 1920 px, 9:16. Deja libres los 250 px de arriba y los 340 de abajo, que tapan los botones de Instagram.",
    },
    tagging: {
      title: "A quién etiquetar",
      body: "A @iaeste_spain en todo lo que publique un comité local, y a @iaeste_official cuando la publicación hable del programa en general.",
    },
    alt: {
      title: "Texto alternativo",
      body: "Escribe en una frase qué se ve en la imagen. Lo usan quienes no pueden verla.",
    },
    coversHeading: "Portadas de perfil",
    coversBody:
      "Con la foto y los colores de la web, listas para subir a la página del comité.",
  },
  documents: {
    heading: "Más archivos",
    lead: "Otros archivos de la marca para descargar.",
  },
  logosPage: {
    heading: "Logos",
    lead: "El logo de IAESTE España y los de IAESTE internacional, en SVG y PNG con fondo transparente. El de IAESTE España también está en EPS para imprenta.",
    note: "Si falta un logo o ves uno mal, escribe al equipo web.",
  },
  generatorPage: {
    heading: "Generador de logos",
    lead: "Para un comité, un grupo de trabajo o un proyecto. Escribe el nombre y descarga el logo en SVG o en PNG de 2000 px, con el texto ya convertido en trazos.",
  },
  postsPage: {
    heading: "Publicaciones para redes",
    lead: "Elige una plantilla, rellénala y descarga la imagen para Instagram.",
    captionTip:
      "Cuenta en dos o tres frases qué pasa y qué tiene que hacer quien lo lea, con la fecha o el plazo. Instagram no enlaza desde el texto, así que di que el enlace está en la bio. Etiqueta a @iaeste_spain, y a @iaeste_official si hablas del programa en general.",
  },
  certificatePage: {
    heading: "Certificados de reconocimiento",
    lead: "Para agradecer su trabajo a voluntarios, ponentes y asistentes. Rellena los datos, revisa la vista previa y guarda el certificado como PDF.",
  },
  coversPage: {
    heading: "Portadas de perfil",
    lead: "Elige la red, pon tu foto, tu logo y tu texto, y descarga la portada a la medida exacta. El logo y el texto quedan dentro de lo que se ve en el móvil.",
  },
};
