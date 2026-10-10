import { readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import type { Payload, PayloadRequest } from "payload";

import type { Locale } from "@iaeste/validators/locale";

import type { Media } from "../payload-types";
import { findCommittee } from "./committees";
import { translations } from "./localize";

const CREDIT = "IAESTE España";

/**
 * The web app's `public/images` holds the same generated and real photos
 * the fixture content links to (see `apps/web/public/images/SOURCES.md`).
 * The seed reuses those files instead of generating its own, so a seeded
 * CMS and the fixture content show the same pictures.
 */
const WEB_IMAGES_DIR = path.resolve(
  path.dirname(fileURLToPath(import.meta.url)),
  "../../../web/public/images",
);

export type LocalizedAlt = Record<Locale, string>;

export interface ImageSpec {
  filename: string;
  /** One text for every language, or one per language. */
  alt: string | LocalizedAlt;
  /** Slug of the committee that owns the file; unset for the national office. */
  committeeSlug?: string;
  /** Defaults to IAESTE España. */
  credit?: string;
  /** Where crops keep the subject, in percent; the fixtures use the same. */
  focal?: { x: number; y: number };
}

const LLEIDA = { committeeSlug: "lleida", credit: "IAESTE LC Lleida" } as const;

/** A supporter's logo, credited to the organisation it belongs to. */
const lleidaLogo = (filename: string, name: string) =>
  ({
    filename,
    alt: { es: name, en: name, ca: name },
    committeeSlug: "lleida",
    credit: name,
  }) satisfies ImageSpec;

export const IMAGES = {
  heroHome: {
    filename: "placeholder-hero-1.jpg",
    alt: "Fondo decorativo azul marino con el emblema de IAESTE",
  },
  heroCta: {
    filename: "placeholder-hero-2.jpg",
    alt: "Fondo decorativo azul marino con el emblema de IAESTE",
  },
  heroAbout: {
    filename: "placeholder-hero-3.jpg",
    alt: "Fondo decorativo azul marino con el emblema de IAESTE",
  },
  heroStudentsOrJoin: {
    filename: "placeholder-hero-4.jpg",
    alt: "Fondo decorativo azul marino con el emblema de IAESTE",
  },
  heroCompaniesOrUniversities: {
    filename: "placeholder-hero-5.jpg",
    alt: "Fondo decorativo azul marino con el emblema de IAESTE",
  },
  cardPost: {
    filename: "placeholder-card-1.jpg",
    alt: "Fondo decorativo azul marino con el emblema de IAESTE",
  },
  cardEvent: {
    filename: "placeholder-card-3.jpg",
    alt: "Fondo decorativo azul marino con el emblema de IAESTE",
  },
  cardExample: {
    filename: "placeholder-card-4.jpg",
    alt: "Fondo decorativo azul marino con el emblema de IAESTE",
  },
  section: {
    filename: "placeholder-section-1.jpg",
    alt: "Ilustración decorativa con el emblema de IAESTE sobre fondo azul",
  },
  lleidaHero: {
    ...LLEIDA,
    filename: "lleida-hero.webp",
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
    alt: {
      es: "Joan Cabós, CEO de Factory Data",
      en: "Joan Cabós, CEO of Factory Data",
      ca: "Joan Cabós, CEO de Factory Data",
    },
  },
  logoUdl: lleidaLogo("logo-udl.png", "Universitat de Lleida"),
  logoAlumniUdl: lleidaLogo("logo-alumni-udl.png", "Alumni UdL"),
  logoDiputacio: lleidaLogo("logo-diputacio-lleida.png", "Diputació de Lleida"),
  logoPaeria: lleidaLogo("logo-paeria.png", "Ajuntament de Lleida"),
} satisfies Record<string, ImageSpec>;

export type ImageKey = keyof typeof IMAGES;

const MIME_TYPES: Record<string, string> = {
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".png": "image/png",
  ".webp": "image/webp",
};

/** Uploads one file from the web app's images unless it is already there. */
export async function uploadImage(
  payload: Payload,
  req: PayloadRequest,
  spec: ImageSpec,
): Promise<Media> {
  const existing = await payload.find({
    collection: "media",
    where: { filename: { equals: spec.filename } },
    limit: 1,
    req,
    locale: "es",
  });
  if (existing.docs[0]) return existing.docs[0];

  const committee = spec.committeeSlug
    ? await findCommittee(payload, req, spec.committeeSlug)
    : undefined;
  if (spec.committeeSlug && !committee) {
    throw new Error(`Seed: no existe el comité «${spec.committeeSlug}»`);
  }
  const alt = typeof spec.alt === "string" ? { es: spec.alt } : spec.alt;

  const data = readFileSync(path.join(WEB_IMAGES_DIR, spec.filename));
  const ext = path.extname(spec.filename).toLowerCase();

  const created = await payload.create({
    collection: "media",
    req,
    locale: "es",
    data: {
      alt: alt.es,
      credit: spec.credit ?? CREDIT,
      committee: committee?.id,
      focalX: spec.focal?.x,
      focalY: spec.focal?.y,
    },
    file: {
      data,
      mimetype: MIME_TYPES[ext] ?? "image/jpeg",
      name: spec.filename,
      size: data.length,
    },
  });
  if (!("en" in alt)) return created;

  let updated = created;
  for (const locale of translations) {
    updated = await payload.update({
      collection: "media",
      id: created.id,
      locale,
      req,
      data: { alt: alt[locale] },
    });
  }
  return updated;
}

/**
 * Uploads every seed image that is missing and returns all of them by key.
 * One at a time: operations that share a `req` share its database
 * connection, and running them in parallel makes Postgres reject the inserts.
 */
export async function seedMedia(
  payload: Payload,
  req: PayloadRequest,
): Promise<Record<ImageKey, Media>> {
  const media: Partial<Record<ImageKey, Media>> = {};
  for (const [key, spec] of Object.entries(IMAGES) as [ImageKey, ImageSpec][]) {
    media[key] = await uploadImage(payload, req, spec);
  }
  return media as Record<ImageKey, Media>;
}
