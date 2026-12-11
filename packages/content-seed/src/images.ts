/**
 * The images the starting content uses. Every file is in
 * `apps/web/public/images` (see `SOURCES.md` there): the CMS seed uploads it
 * from there, and the web fixtures link to it.
 */
import type { Locale } from "@iaeste/validators/locale";

import { IMAGE_LIBRARY, stock } from "./image-library";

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
  heroHome: stock(
    "stock-students-reading-map.jpg",
    2400,
    1350,
    "Vitaly Gariev",
    {
      es: "Cuatro jóvenes con mochila consultan un mapa en una calle de una ciudad",
      en: "Four young people with backpacks reading a map on a city street",
      ca: "Quatre joves amb motxilla consulten un mapa en un carrer d'una ciutat",
    },
  ),
  heroCta: stock(
    "stock-travellers-pointing.jpg",
    2400,
    1600,
    "Ketut Subiyanto",
    {
      es: "Dos jóvenes viajeras con mochila sonríen y señalan algo mientras miran el móvil",
      en: "Two young travellers with backpacks smile and point at something while checking a phone",
      ca: "Dues joves viatgeres amb motxilla somriuen i assenyalen alguna cosa mentre miren el mòbil",
    },
  ),
  heroAbout: {
    ...stock("stock-student-group-outdoors.jpg", 2400, 1600, "Marwen Larafa", {
      es: "Un grupo de estudiantes posa al aire libre delante de un campus",
      en: "A group of students posing outdoors in front of a campus",
      ca: "Un grup d'estudiants posa a l'aire lliure davant d'un campus",
    }),
    focal: { x: 50, y: 30 },
  },
  heroStudents: stock("stock-workshop-robot.jpg", 2400, 1600, "Mikhail Nilov", {
    es: "Tres estudiantes con gafas de protección montan un robot en un taller",
    en: "Three students in safety glasses building a robot in a workshop",
    ca: "Tres estudiants amb ulleres de protecció munten un robot en un taller",
  }),
  heroCompanies: stock(
    "stock-engineer-lab-equipment.jpg",
    2400,
    1601,
    "ThisIsEngineering",
    {
      es: "Una ingeniera sonríe mientras ajusta un equipo de laboratorio",
      en: "An engineer smiling as she adjusts a piece of lab equipment",
      ca: "Una enginyera somriu mentre ajusta un equip de laboratori",
    },
  ),
  heroJoin: stock(
    "stock-campus-laughing.jpg",
    2000,
    1333,
    "RDNE Stock project",
    {
      es: "Cuatro estudiantes se ríen mientras caminan por el campus",
      en: "Four students laughing as they walk across campus",
      ca: "Quatre estudiants riuen mentre caminen pel campus",
    },
  ),
  heroCoCon: {
    filename: "cocon-france.jpg",
    alt: {
      es: "Participantes de IAESTE durante una edición de CoCon",
      en: "IAESTE participants during a CoCon edition",
      ca: "Participants d'IAESTE durant una edició de CoCon",
    },
    width: 2400,
    height: 1600,
    focal: { x: 100, y: 78 },
  },
  coconWorkshops: {
    filename: "cocon-norway-delegations.jpg",
    alt: {
      es: "Las delegaciones de CoCon Noruega 2026 posan con sus banderas junto a un lago",
      en: "The CoCon Norway 2026 delegations pose with their flags beside a lake",
      ca: "Les delegacions de CoCon Noruega 2026 posen amb les seves banderes vora un llac",
    },
    width: 2400,
    height: 1600,
    focal: { x: 50, y: 78 },
  },
  coconWellbeing: {
    filename: "cocon-norway-spain.jpg",
    alt: {
      es: "La delegación española sostiene su bandera junto a un lago en CoCon Noruega 2026",
      en: "The Spanish delegation holds its flag beside a lake at CoCon Norway 2026",
      ca: "La delegació espanyola sosté la seva bandera vora un llac a CoCon Noruega 2026",
    },
    width: 2400,
    height: 1600,
    focal: { x: 50, y: 42 },
  },
  coconLucia: {
    filename: "cocon-lucia-wenhua-torres.jpg",
    alt: "Lucía Wenhua Torres",
    width: 1200,
    height: 1600,
  },
  coconAngel: {
    filename: "cocon-angel-moreno-arcas.jpg",
    alt: "Ángel Moreno Arcas",
    width: 1200,
    height: 1600,
  },
  coconVicente: {
    filename: "cocon-vicente-galdon.jpg",
    alt: "Vicente Galdón",
    width: 768,
    height: 1024,
  },
  coconLaura: {
    filename: "cocon-laura-crespo-reche.jpg",
    alt: "Laura Crespo Reche",
    width: 941,
    height: 941,
  },
  coconAlba: {
    filename: "cocon-alba-casorran.jpg",
    alt: "Alba Casorrán",
    width: 1200,
    height: 1634,
  },
  coconVaea: {
    filename: "cocon-vaea-tesan.jpg",
    alt: "Vaëa Tesan",
    width: 1200,
    height: 1682,
  },
  heroUniversities: stock("stock-library-group.jpg", 2000, 1333, "Yan Krukau", {
    es: "Un grupo de estudiantes trabaja con un profesor en una biblioteca",
    en: "A group of students working with a lecturer in a library",
    ca: "Un grup d'estudiants treballa amb un professor en una biblioteca",
  }),
  heroExperiences: stock(
    "stock-hikers-selfie.jpg",
    2000,
    1125,
    "Vitaly Gariev",
    {
      es: "Cuatro amigos se hacen una foto durante una excursión por el bosque",
      en: "Four friends taking a photo on a hike through the woods",
      ca: "Quatre amics es fan una foto durant una excursió pel bosc",
    },
  ),
  heroCommittees: stock(
    "stock-campus-group.jpg",
    2000,
    1333,
    "RDNE Stock project",
    {
      es: "Seis estudiantes sonríen delante de un edificio de cristal del campus",
      en: "Six students smiling in front of a glass campus building",
      ca: "Sis estudiants somriuen davant d'un edifici de vidre del campus",
    },
  ),
  section: stock(
    "stock-students-on-bridge.jpg",
    1200,
    800,
    "RDNE Stock project",
    {
      es: "Cuatro estudiantes charlan apoyados en la barandilla de un puente",
      en: "Four students chatting while leaning on a bridge railing",
      ca: "Quatre estudiants xerren recolzats a la barana d'un pont",
    },
  ),
  audienceStudents: stock(
    "stock-backpackers-laughing.jpg",
    1200,
    800,
    "Ketut Subiyanto",
    {
      es: "Dos jóvenes con mochila de viaje se ríen en la calle",
      en: "Two young people with travel backpacks laughing in the street",
      ca: "Dues joves amb motxilla de viatge riuen al carrer",
    },
  ),
  audienceCompanies: stock(
    "stock-engineer-3d-printer.jpg",
    1200,
    800,
    "Yusuf Çelik",
    {
      es: "Una joven con bata blanca junto a una impresora 3D en un laboratorio",
      en: "A young woman in a white lab coat next to a 3D printer in a lab",
      ca: "Una jove amb bata blanca al costat d'una impressora 3D en un laboratori",
    },
  ),
  coverExchange: stock(
    "stock-departures-board.jpg",
    1200,
    800,
    "Ketut Subiyanto",
    {
      es: "Dos viajeras con mochila hablan delante de un panel de salidas",
      en: "Two travellers with backpacks talking in front of a departures board",
      ca: "Dues viatgeres amb motxilla parlen davant d'un plafó de sortides",
    },
  ),
  coverCalendar: stock(
    "stock-students-writing.jpg",
    1200,
    800,
    "MART PRODUCTION",
    {
      es: "Dos estudiantes toman notas en una mesa con libros",
      en: "Two students taking notes at a table with books",
      ca: "Dos estudiants prenen notes en una taula amb llibres",
    },
  ),
  coverAuction: stock("stock-lecture-hall.jpg", 1200, 800, "Yan Krukau", {
    es: "Estudiantes con portátiles escuchan a un profesor en un aula",
    en: "Students with laptops listening to a lecturer in a lecture hall",
    ca: "Estudiants amb portàtils escolten un professor en una aula",
  }),
  coverCost: stock(
    "stock-students-tablet.jpg",
    1200,
    800,
    "RDNE Stock project",
    {
      es: "Dos estudiantes miran juntas una tableta en una mesa al aire libre",
      en: "Two students looking at a tablet together at an outdoor table",
      ca: "Dues estudiants miren juntes una tauleta en una taula a l'aire lliure",
    },
  ),
  coverCommittee: stock(
    "stock-students-round-table.jpg",
    1200,
    800,
    "RDNE Stock project",
    {
      es: "Un grupo de estudiantes conversa alrededor de una mesa en un patio",
      en: "A group of students talking around a table in a courtyard",
      ca: "Un grup d'estudiants conversa al voltant d'una taula en un pati",
    },
  ),
  coverHosting: stock("stock-workshop-mentor.jpg", 1200, 800, "Mikhail Nilov", {
    es: "Un técnico supervisa a dos estudiantes que montan una máquina en un taller",
    en: "A technician supervising two students assembling a machine in a workshop",
    ca: "Un tècnic supervisa dos estudiants que munten una màquina en un taller",
  }),
  coverAfterAuction: stock(
    "stock-airport-lounge.jpg",
    1200,
    800,
    "Ketut Subiyanto",
    {
      es: "Dos viajeras esperan con sus mochilas en la sala de un aeropuerto",
      en: "Two travellers waiting with their backpacks in an airport lounge",
      ca: "Dues viatgeres esperen amb les motxilles a la sala d'un aeroport",
    },
  ),
  coverHistory: stock("stock-vintage-lab.jpg", 1200, 829, "Suzy Hazelwood", {
    es: "Fotografía antigua en blanco y negro de estudiantes en un laboratorio",
    en: "An old black-and-white photograph of students in a laboratory",
    ca: "Fotografia antiga en blanc i negre d'estudiants en un laboratori",
  }),
  audienceUniversities: {
    filename: "iaeste-teacher-students.jpg",
    width: 1200,
    height: 800,
    credit: "IAESTE",
    alt: {
      es: "Un profesor revisa un proyecto con estudiantes de diseño industrial",
      en: "A lecturer reviews a project with industrial design students",
      ca: "Un professor revisa un projecte amb estudiants de disseny industrial",
    },
  },
  cardEvent: placeholder("placeholder-card-3.jpg", 1200, 750),
  cardExample: placeholder("placeholder-card-4.jpg", 1200, 750),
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
  ...IMAGE_LIBRARY,
} satisfies Record<string, ImageSpec>;

export type ImageKey = keyof typeof IMAGES;
