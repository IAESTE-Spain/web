import type { Locale } from "@iaeste/validators/locale";

/**
 * The brand guide's downloads, as the CMS collection `brand-files` holds
 * them. The files are in the web app's `public/brand/files`, with a 720 px
 * preview of each in `previews/<name>.webp`; the size and pixel dimensions
 * are stated here so the fixtures can show them, and a test checks them
 * against the files.
 */
export interface BrandFileSeed {
  filename: string;
  section: "photos" | "social" | "documents";
  bytes: number;
  width: number;
  height: number;
  title: Record<Locale, string>;
  description: Record<Locale, string>;
  english?: boolean;
}

export const brandFiles: BrandFileSeed[] = [
  {
    filename: "iaeste-photo-navy.jpg",
    section: "photos",
    bytes: 147228,
    width: 2120,
    height: 1414,
    title: {
      es: "Foto de IAESTE en azul marino",
      en: "IAESTE photo in navy",
      ca: "Foto d'IAESTE en blau marí",
    },
    description: {
      es: "Con los colores de la web. Funciona de fondo con texto blanco encima.",
      en: "In the site's colours. Works as a background for white text.",
      ca: "Amb els colors del web. Funciona de fons amb text blanc a sobre.",
    },
  },
  {
    filename: "iaeste-photo.jpg",
    section: "photos",
    bytes: 1232749,
    width: 2120,
    height: 1414,
    title: {
      es: "Foto de IAESTE en color",
      en: "IAESTE photo in colour",
      ca: "Foto d'IAESTE en color",
    },
    description: {
      es: "La misma foto sin filtro, para cuando el azul no encaja.",
      en: "The same photo without the filter, for when the blue doesn't fit.",
      ca: "La mateixa foto sense filtre, per quan el blau no hi encaixa.",
    },
  },
  {
    filename: "cover-linkedin.jpg",
    section: "social",
    bytes: 38576,
    width: 1584,
    height: 396,
    title: {
      es: "Portada de LinkedIn",
      en: "LinkedIn cover",
      ca: "Portada de LinkedIn",
    },
    description: {
      es: "Para la página del comité en LinkedIn. El logo y el texto quedan dentro de lo que LinkedIn enseña en el móvil.",
      en: "For the committee's LinkedIn page. Logo and text stay inside what LinkedIn shows on a phone.",
      ca: "Per a la pàgina del comitè a LinkedIn. El logo i el text queden dins del que LinkedIn mostra al mòbil.",
    },
  },
  {
    filename: "cover-facebook.jpg",
    section: "social",
    bytes: 61867,
    width: 1640,
    height: 624,
    title: {
      es: "Portada de Facebook",
      en: "Facebook cover",
      ca: "Portada de Facebook",
    },
    description: {
      es: "Para la página del comité en Facebook.",
      en: "For the committee's Facebook page.",
      ca: "Per a la pàgina del comitè a Facebook.",
    },
  },
  {
    filename: "cover-youtube.jpg",
    section: "social",
    bytes: 91855,
    width: 2048,
    height: 1152,
    title: {
      es: "Portada de YouTube",
      en: "YouTube banner",
      ca: "Portada de YouTube",
    },
    description: {
      es: "Para el canal del comité en YouTube. El texto queda en la franja central que se ve en todos los dispositivos.",
      en: "For the committee's YouTube channel. The text sits in the middle strip every device shows.",
      ca: "Per al canal del comitè a YouTube. El text queda a la franja central que es veu a tots els dispositius.",
    },
  },
];
