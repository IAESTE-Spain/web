import type { ImageSpec, LocalizedText } from "./images";

/** A photo from Pexels (free to use under the Pexels licence), credited to its photographer. */
export const stock = (
  filename: string,
  width: number,
  height: number,
  photographer: string,
  alt: LocalizedText,
) =>
  ({
    filename,
    alt,
    width,
    height,
    credit: `${photographer} / Pexels`,
  }) satisfies ImageSpec;

/**
 * Photos the starting content does not use. The CMS seed uploads them with the
 * rest, so editors have photos to pick for new pages and posts.
 */
export const IMAGE_LIBRARY = {
  libraryLibraryTrio: stock(
    "stock-library-trio.jpg",
    2000,
    1333,
    "Yan Krukau",
    {
      es: "Tres estudiantes sonríen apoyadas en una mesa llena de libros en una biblioteca",
      en: "Three students smiling, leaning on a table piled with books in a library",
      ca: "Tres estudiants somriuen recolzades en una taula plena de llibres en una biblioteca",
    },
  ),
  libraryParkChat: stock("stock-students-park.jpg", 2000, 1333, "Zen Chung", {
    es: "Dos estudiantes con carpetas charlan en un parque",
    en: "Two students with folders chatting in a park",
    ca: "Dues estudiants amb carpetes xerren en un parc",
  }),
  libraryMicroscopes: stock(
    "stock-lab-microscopes.jpg",
    2000,
    1333,
    "Rakib hosan",
    {
      es: "Estudiantes con bata trabajan con microscopios en un laboratorio",
      en: "Students in lab coats working at microscopes in a lab",
      ca: "Estudiants amb bata treballen amb microscopis en un laboratori",
    },
  ),
  libraryChemistryLab: stock(
    "stock-chemistry-lab.jpg",
    2000,
    1333,
    "Mehmet BALCI",
    {
      es: "Dos investigadoras con bata trabajan en un laboratorio de química",
      en: "Two researchers in lab coats working in a chemistry lab",
      ca: "Dues investigadores amb bata treballen en un laboratori de química",
    },
  ),
  libraryWorkshopTeam: stock(
    "stock-workshop-team.jpg",
    2000,
    1333,
    "Mikhail Nilov",
    {
      es: "Tres estudiantes ajustan las piezas de una máquina en un taller",
      en: "Three students adjusting the parts of a machine in a workshop",
      ca: "Tres estudiants ajusten les peces d'una màquina en un taller",
    },
  ),
  librarySoldering: stock(
    "stock-soldering-mentor.jpg",
    2000,
    1500,
    "khezez | خزاز",
    {
      es: "Un estudiante suelda una placa mientras un compañero le explica el circuito",
      en: "A student soldering a circuit board while a colleague explains the circuit",
      ca: "Un estudiant solda una placa mentre un company li explica el circuit",
    },
  ),
  libraryCampusLedge: stock(
    "stock-campus-ledge.jpg",
    2000,
    1333,
    "George Pak",
    {
      es: "Tres estudiantes repasan apuntes sentados en un murete del campus",
      en: "Three students going over notes sitting on a low wall on campus",
      ca: "Tres estudiants repassen apunts asseguts en un muret del campus",
    },
  ),
  libraryCampusWalk: stock(
    "stock-campus-walk.jpg",
    2000,
    1333,
    "RDNE Stock project",
    {
      es: "Tres estudiantes caminan por el césped de un campus",
      en: "Three students walking across a campus lawn",
      ca: "Tres estudiants caminen per la gespa d'un campus",
    },
  ),
  librarySolderingClose: stock(
    "stock-soldering.jpg",
    2000,
    1333,
    "Mikhail Nilov",
    {
      es: "Una estudiante con gafas de protección trabaja en una placa electrónica",
      en: "A student in safety glasses working on a circuit board",
      ca: "Una estudiant amb ulleres de protecció treballa en una placa electrònica",
    },
  ),
  libraryStairs: stock("stock-students-stairs.jpg", 2000, 1333, "Yan Krukau", {
    es: "Un grupo de estudiantes se ríe sentado en unas escaleras",
    en: "A group of students laughing while sitting on some stairs",
    ca: "Un grup d'estudiants riu assegut en unes escales",
  }),
  libraryGlassRoof: stock(
    "stock-students-glass-roof.jpg",
    2000,
    1333,
    "Zen Chung",
    {
      es: "Dos estudiantes con libretas charlan bajo una cubierta de cristal",
      en: "Two students with notebooks chatting under a glass roof",
      ca: "Dues estudiants amb llibretes xerren sota una coberta de vidre",
    },
  ),
  libraryArchive: stock(
    "stock-students-archive.jpg",
    2000,
    1333,
    "Antoni Shkraba",
    {
      es: "Dos estudiantes trabajan juntos en un plano en una sala de archivo",
      en: "Two students working on a drawing together in an archive room",
      ca: "Dos estudiants treballen junts en un plànol en una sala d'arxiu",
    },
  ),
  libraryLabColleagues: stock(
    "stock-lab-colleagues.jpg",
    2000,
    1333,
    "Yusuf Çelik",
    {
      es: "Una joven con bata sonríe junto a un compañero en un edificio universitario",
      en: "A young woman in a lab coat smiling next to a colleague in a university building",
      ca: "Una jove amb bata somriu al costat d'un company en un edifici universitari",
    },
  ),
  libraryArchitectureModel: stock(
    "stock-architecture-model.jpg",
    2000,
    1333,
    "Yusuf Çelik",
    {
      es: "Tres estudiantes de arquitectura trabajan en una maqueta",
      en: "Three architecture students working on a scale model",
      ca: "Tres estudiants d'arquitectura treballen en una maqueta",
    },
  ),
  libraryModelMaking: stock(
    "stock-model-making.jpg",
    2000,
    1333,
    "Roxanne Minnish",
    {
      es: "Una mano dibuja sobre piezas de cartón para una maqueta",
      en: "A hand drawing on cardboard pieces for a scale model",
      ca: "Una mà dibuixa sobre peces de cartró per a una maqueta",
    },
  ),
  librarySteps: stock("stock-students-steps.jpg", 2000, 1333, "Keira Burton", {
    es: "Tres estudiantes con portátil y libreta sonríen sentados en unas gradas",
    en: "Three students with a laptop and notebook smiling on outdoor steps",
    ca: "Tres estudiants amb portàtil i llibreta somriuen asseguts en unes grades",
  }),
  libraryStreet: stock(
    "stock-students-street.jpg",
    2000,
    1333,
    "Keira Burton",
    {
      es: "Tres estudiantes con mochila charlan en la calle",
      en: "Three students with backpacks chatting in the street",
      ca: "Tres estudiants amb motxilla xerren al carrer",
    },
  ),
  libraryReading: stock(
    "stock-students-reading.jpg",
    2000,
    1333,
    "Yan Krukau",
    {
      es: "Dos estudiantes leen juntos un libro en una biblioteca",
      en: "Two students reading a book together in a library",
      ca: "Dos estudiants llegeixen junts un llibre en una biblioteca",
    },
  ),
  libraryStudyTable: stock(
    "stock-study-table.jpg",
    2000,
    1333,
    "Andy Barbour",
    {
      es: "Un grupo de estudiantes estudia con libros y portátiles en una mesa larga",
      en: "A group of students studying with books and laptops at a long table",
      ca: "Un grup d'estudiants estudia amb llibres i portàtils en una taula llarga",
    },
  ),
} satisfies Record<string, ImageSpec>;
