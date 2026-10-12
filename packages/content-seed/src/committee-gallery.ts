/**
 * The photo carousel and the supporter logos on Lleida's about page. Rows
 * name their images in every language because the image field is required.
 */

import type { SectionCopy } from "./committee-copy";

type Carousel = Extract<SectionCopy, { blockType: "carousel" }>;
type Logos = Extract<SectionCopy, { blockType: "logos" }>;

const photos = [
  "lleidaAuctionZaragoza",
  "lleidaAuctionDinner",
  "lleidaAssemblyDinner",
] as const;

const carousel = (heading: string, captions: [string, string, string]) =>
  ({
    blockType: "carousel",
    heading,
    images: photos.map((image, i) => ({ image, caption: captions[i] ?? "" })),
  }) satisfies Carousel;

export const lleidaCarousel = {
  es: carousel("El comité, en fotos", [
    "La subasta nacional en Zaragoza",
    "Cena de la subasta nacional",
    "Cena después de la asamblea de 2024",
  ]),
  en: carousel("The committee in pictures", [
    "The national auction in Zaragoza",
    "Dinner at the national auction",
    "Dinner after the 2024 assembly",
  ]),
  ca: carousel("El comitè, en fotos", [
    "La subhasta nacional a Saragossa",
    "Sopar de la subhasta nacional",
    "Sopar després de l'assemblea del 2024",
  ]),
};

const supporters = [
  ["logoUdl", "Universitat de Lleida", "https://www.udl.cat/"],
  ["logoAlumniUdl", "Alumni UdL", "https://alumni.udl.cat/"],
  ["logoDiputacio", "Diputació de Lleida", "https://www.diputaciolleida.cat/"],
  ["logoPaeria", "Ajuntament de Lleida", "https://www.paeria.cat/"],
] as const;

const logos = (heading: string) =>
  ({
    blockType: "logos",
    heading,
    logos: supporters.map(([image, name, url]) => ({ image, name, url })),
  }) satisfies Logos;

export const lleidaLogos = {
  es: logos("Con el apoyo de"),
  en: logos("With the support of"),
  ca: logos("Amb el suport de"),
};
