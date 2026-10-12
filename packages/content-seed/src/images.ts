/**
 * The images the starting content uses. Every file is in
 * `apps/web/public/images` (see `SOURCES.md` there): the CMS seed uploads it
 * from there, and the web fixtures link to it.
 */
import type { Locale } from "@iaeste/validators/locale";

export type LocalizedText = Record<Locale, string>;

export interface ImageSpec {
  filename: string;
  /** One text for every language, or one per language. */
  alt: string | LocalizedText;
  /** Pixel size of the file. The CMS reads it from the upload; the fixtures need it written down. */
  width: number;
  height: number;
  /** Slug of the committee that owns the file; unset for the national office. */
  committeeSlug?: string;
  /** Defaults to IAESTE España. */
  credit?: string;
  /** Where crops keep the subject, in percent. */
  focal?: { x: number; y: number };
}

const PLACEHOLDER_ALT: LocalizedText = {
  es: "Fondo decorativo azul marino con el emblema de IAESTE",
  en: "Decorative navy background with the IAESTE emblem",
  ca: "Fons decoratiu blau marí amb l'emblema d'IAESTE",
};

const placeholder = (filename: string, width: number, height: number) =>
  ({ filename, alt: PLACEHOLDER_ALT, width, height }) satisfies ImageSpec;

const LLEIDA = { committeeSlug: "lleida", credit: "IAESTE LC Lleida" } as const;

/** A supporter's logo, credited to the organisation it belongs to. */
const lleidaLogo = (
  filename: string,
  name: string,
  width: number,
  height: number,
) =>
  ({
    filename,
    alt: { es: name, en: name, ca: name },
    width,
    height,
    committeeSlug: "lleida",
    credit: name,
  }) satisfies ImageSpec;

export const IMAGES = {
  heroHome: placeholder("placeholder-hero-1.jpg", 2400, 1500),
  heroCta: placeholder("placeholder-hero-2.jpg", 2400, 1500),
  heroAbout: placeholder("placeholder-hero-3.jpg", 2400, 1350),
  heroStudentsOrJoin: placeholder("placeholder-hero-4.jpg", 2400, 1350),
  heroCompaniesOrUniversities: placeholder(
    "placeholder-hero-5.jpg",
    2400,
    1350,
  ),
  cardPost: placeholder("placeholder-card-1.jpg", 1200, 750),
  cardOnline: placeholder("placeholder-card-2.jpg", 1200, 750),
  cardEvent: placeholder("placeholder-card-3.jpg", 1200, 750),
  cardExample: placeholder("placeholder-card-4.jpg", 1200, 750),
  section: {
    filename: "placeholder-section-1.jpg",
    width: 1200,
    height: 800,
    alt: {
      es: "Ilustración decorativa con el emblema de IAESTE sobre fondo azul",
      en: "Decorative illustration with the IAESTE emblem on a navy background",
      ca: "Il·lustració decorativa amb l'emblema d'IAESTE sobre fons blau",
    },
  },
  lleidaHero: {
    ...LLEIDA,
    filename: "lleida-hero.webp",
    width: 2048,
    height: 1536,
    focal: { x: 60, y: 62 },
    alt: {
      es: "Una estudiante con la camiseta de IAESTE LC Lleida, de espaldas y con los brazos abiertos, frente a un valle entre montañas",
      en: "A student in an IAESTE LC Lleida T-shirt, seen from behind with her arms open, facing a valley between mountains",
      ca: "Una estudiant amb la samarreta d'IAESTE LC Lleida, d'esquena i amb els braços oberts, davant d'una vall entre muntanyes",
    },
  },
  lleidaAuctionDinner: {
    ...LLEIDA,
    filename: "lleida-auction-dinner.webp",
    width: 1920,
    height: 1440,
    focal: { x: 50, y: 45 },
    alt: {
      es: "Estudiantes de IAESTE de varios comités cenan juntos durante la subasta nacional",
      en: "IAESTE students from several committees having dinner together during the national auction",
      ca: "Estudiants d'IAESTE de diversos comitès sopen junts durant la subhasta nacional",
    },
  },
  lleidaAssemblyDinner: {
    ...LLEIDA,
    filename: "lleida-assembly-dinner-2024.webp",
    width: 1440,
    height: 1920,
    focal: { x: 50, y: 48 },
    alt: {
      es: "Miembros de IAESTE Lleida cenan juntos en una mesa larga después de la asamblea general de 2024",
      en: "IAESTE Lleida members having dinner at a long table after the 2024 general assembly",
      ca: "Membres d'IAESTE Lleida sopen junts en una taula llarga després de l'assemblea general del 2024",
    },
  },
  lleidaAssembly: {
    ...LLEIDA,
    filename: "lleida-assembly-2024.webp",
    width: 1280,
    height: 1706,
    focal: { x: 50, y: 66 },
    alt: {
      es: "Asamblea general ordinaria de IAESTE Lleida de 2024: el equipo presenta junto a la pantalla y los socios escuchan sentados",
      en: "IAESTE Lleida's 2024 ordinary general assembly: the team presents by the screen while members listen",
      ca: "Assemblea general ordinària d'IAESTE Lleida del 2024: l'equip presenta al costat de la pantalla i els socis escolten asseguts",
    },
  },
  lleidaAuctionZaragoza: {
    ...LLEIDA,
    filename: "lleida-auction-zaragoza.webp",
    width: 1440,
    height: 1920,
    focal: { x: 50, y: 56 },
    alt: {
      es: "Foto de grupo de los comités de IAESTE España en la subasta nacional de Zaragoza, con banderas de IAESTE Spain e IAESTE Aragón",
      en: "Group photo of IAESTE Spain's committees at the national auction in Zaragoza, with IAESTE Spain and IAESTE Aragón banners",
      ca: "Foto de grup dels comitès d'IAESTE Espanya a la subhasta nacional de Saragossa, amb banderes d'IAESTE Spain i IAESTE Aragón",
    },
  },
  lleidaJoanCabos: {
    ...LLEIDA,
    filename: "lleida-joan-cabos.jpg",
    width: 800,
    height: 800,
    alt: {
      es: "Joan Cabós, CEO de Factory Data",
      en: "Joan Cabós, CEO of Factory Data",
      ca: "Joan Cabós, CEO de Factory Data",
    },
  },
  logoUdl: lleidaLogo("logo-udl.png", "Universitat de Lleida", 1200, 474),
  logoAlumniUdl: lleidaLogo("logo-alumni-udl.png", "Alumni UdL", 601, 387),
  logoDiputacio: lleidaLogo(
    "logo-diputacio-lleida.png",
    "Diputació de Lleida",
    1024,
    404,
  ),
  logoPaeria: lleidaLogo("logo-paeria.png", "Ajuntament de Lleida", 1135, 568),
} satisfies Record<string, ImageSpec>;

export type ImageKey = keyof typeof IMAGES;
