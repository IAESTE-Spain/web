/**
 * The «Components» section of the brand guide: the site's UI pieces, each
 * shown live by the web app under one of these keys, with a title and a short
 * note on what it is and when to use it.
 */
import type { Locale } from "@iaeste/validators/locale";

export const componentDemoKeys = [
  "surfaces",
  "headings",
  "buttons",
  "links",
  "badges",
  "cards",
  "fields",
  "icons",
  "corners",
] as const;
export type ComponentDemoKey = (typeof componentDemoKeys)[number];

export interface ComponentsCopy {
  heading: string;
  lead: string;
  items: { key: ComponentDemoKey; title: string; body: string }[];
}

export const componentsCopy: Record<Locale, ComponentsCopy> = {
  es: {
    heading: "Componentes",
    lead: "Las piezas de la web, aquí en vivo y con el mismo código. Te sirven para saber cómo saldrá lo que editas en el panel y para que lo que diseñes fuera se parezca a la web.",
    items: [
      {
        key: "surfaces",
        title: "Fondos",
        body: "La web alterna secciones claras con bandas oscuras. Si la banda lleva foto, la cubre un degradado azul IAESTE que sale del lado del texto, como en las plantillas de Instagram de IAESTE; si no, es azul noche. En una banda oscura, títulos, botones y etiquetas cambian de color solos: blanco y celeste en lugar de azul marino y azul.",
      },
      {
        key: "headings",
        title: "Encabezado de sección",
        body: "Cada sección abre con un antetítulo corto en azul, un título en negrita y una entradilla de una o dos frases. El antetítulo es opcional y nunca repite el título.",
      },
      {
        key: "buttons",
        title: "Botones",
        body: "Siempre en forma de píldora y con un verbo que dice qué pasa al pulsar. Uno principal por bloque, con flecha si lleva a otra página; los demás van con contorno o sin borde.",
      },
      {
        key: "links",
        title: "Enlaces en el texto",
        body: "En azul, en seminegrita y subrayados, para que se vean sin pasar el ratón. El texto del enlace dice adónde lleva: «cómo funciona el intercambio», no «aquí».",
      },
      {
        key: "badges",
        title: "Etiquetas",
        body: "Píldoras pequeñas en artículos y eventos. La rellena en azul marino nombra el comité que lo publica y las de contorno son los temas, de una o dos palabras cada una.",
      },
      {
        key: "cards",
        title: "Tarjetas",
        body: "Una superficie blanca con sombra suave que agrupa un bloque: un público, un contacto, un dato. Si la tarjeta entera es un enlace, se eleva al pasar por encima; la azul marino destaca la principal de un grupo.",
      },
      {
        key: "fields",
        title: "Campos de formulario",
        body: "La etiqueta va siempre encima y la ayuda debajo, en gris. Si algo falla, el borde se pone rojo y el mensaje dice cómo arreglarlo, no solo que está mal.",
      },
      {
        key: "icons",
        title: "Iconos",
        body: "Son de Lucide, de trazo fino y de 16 px junto al texto. Acompañan a una palabra, no la sustituyen: la flecha recta va en botones y la diagonal en tarjetas que son un enlace y en enlaces a otras webs.",
      },
      {
        key: "corners",
        title: "Esquinas y sombras",
        body: "Todo lo que se apoya sobre el fondo tiene las esquinas redondeadas: más pequeñas en los campos, más grandes en las tarjetas y en píldora en botones y etiquetas. La sombra es suave, tintada de azul, y crece en lo que se puede pulsar.",
      },
    ],
  },
  en: {
    heading: "Components",
    lead: "The pieces the site is built from, shown live with the same code. Use them to know how what you edit in the CMS will look, and to make what you design elsewhere look like the site.",
    items: [
      {
        key: "surfaces",
        title: "Backgrounds",
        body: "The site alternates light sections with dark bands. A band with a photo gets an IAESTE blue gradient over it, coming from the side the text sits on, as in IAESTE's Instagram templates; one without is night blue. On a dark band, headings, buttons and tags change colour by themselves: white and light blue instead of navy and blue.",
      },
      {
        key: "headings",
        title: "Section heading",
        body: "Every section opens with a short eyebrow in blue, a bold heading and a lead of one or two sentences. The eyebrow is optional and never repeats the heading.",
      },
      {
        key: "buttons",
        title: "Buttons",
        body: "Always pill-shaped, with a verb that says what happens when you press it. One primary button per block, with an arrow if it goes to another page; the rest are outlined or borderless.",
      },
      {
        key: "links",
        title: "Links in text",
        body: "Blue, semibold and underlined, so they show without hovering. The link text says where it goes: “how the exchange works”, not “here”.",
      },
      {
        key: "badges",
        title: "Tags",
        body: "Small pills on posts and events. The filled navy one names the committee that published it and the outlined ones are topics, one or two words each.",
      },
      {
        key: "cards",
        title: "Cards",
        body: "A white surface with a soft shadow that groups one block: an audience, a contact, a fact. When the whole card is a link it lifts on hover, and the navy one marks the main card in a group.",
      },
      {
        key: "fields",
        title: "Form fields",
        body: "The label always sits above and the hint below, in grey. When something is wrong the border turns red and the message says how to fix it, not just that it is wrong.",
      },
      {
        key: "icons",
        title: "Icons",
        body: "They come from Lucide, with a thin stroke, at 16 px next to text. They go with a word and never replace it: the straight arrow goes on buttons, the diagonal one on cards that are links and on links to other sites.",
      },
      {
        key: "corners",
        title: "Corners and shadows",
        body: "Everything that sits on the background has rounded corners: smaller on fields, larger on cards, and pill-shaped on buttons and tags. The shadow is soft, tinted blue, and grows on things you can press.",
      },
    ],
  },
  ca: {
    heading: "Components",
    lead: "Les peces del web, aquí en viu i amb el mateix codi. Et serveixen per saber com sortirà el que edites al panell i perquè el que dissenyis fora s'assembli al web.",
    items: [
      {
        key: "surfaces",
        title: "Fons",
        body: "El web alterna seccions clares amb franges fosques. Si la franja porta foto, la cobreix un degradat blau IAESTE que surt del costat del text, com a les plantilles d'Instagram d'IAESTE; si no, és blau nit. En una franja fosca, títols, botons i etiquetes canvien de color sols: blanc i blau cel en lloc de blau marí i blau.",
      },
      {
        key: "headings",
        title: "Encapçalament de secció",
        body: "Cada secció obre amb un avanttítol curt en blau, un títol en negreta i una entradeta d'una o dues frases. L'avanttítol és opcional i mai repeteix el títol.",
      },
      {
        key: "buttons",
        title: "Botons",
        body: "Sempre en forma de píndola i amb un verb que diu què passa en prémer. Un de principal per bloc, amb fletxa si porta a una altra pàgina; els altres van amb contorn o sense vora.",
      },
      {
        key: "links",
        title: "Enllaços al text",
        body: "En blau, en seminegreta i subratllats, perquè es vegin sense passar-hi el ratolí. El text de l'enllaç diu on porta: «com funciona l'intercanvi», no «aquí».",
      },
      {
        key: "badges",
        title: "Etiquetes",
        body: "Píndoles petites en articles i esdeveniments. La plena en blau marí anomena el comitè que ho publica i les de contorn són els temes, d'una o dues paraules cadascuna.",
      },
      {
        key: "cards",
        title: "Targetes",
        body: "Una superfície blanca amb ombra suau que agrupa un bloc: un públic, un contacte, una dada. Si tota la targeta és un enllaç, s'eleva en passar-hi per sobre; la blau marí destaca la principal d'un grup.",
      },
      {
        key: "fields",
        title: "Camps de formulari",
        body: "L'etiqueta va sempre a sobre i l'ajuda a sota, en gris. Si alguna cosa falla, la vora es posa vermella i el missatge diu com arreglar-ho, no només que està malament.",
      },
      {
        key: "icons",
        title: "Icones",
        body: "Són de Lucide, de traç fi i de 16 px al costat del text. Acompanyen una paraula, no la substitueixen: la fletxa recta va als botons i la diagonal a les targetes que són un enllaç i als enllaços a altres webs.",
      },
      {
        key: "corners",
        title: "Cantonades i ombres",
        body: "Tot el que es recolza sobre el fons té les cantonades arrodonides: més petites als camps, més grans a les targetes i en píndola als botons i les etiquetes. L'ombra és suau, tenyida de blau, i creix en el que es pot prémer.",
      },
    ],
  },
};
